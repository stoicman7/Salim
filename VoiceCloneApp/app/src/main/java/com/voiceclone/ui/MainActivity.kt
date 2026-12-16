package com.voiceclone.ui

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.media.AudioFormat
import android.media.AudioRecord
import android.media.AudioTrack
import android.media.MediaRecorder
import android.net.Uri
import android.os.Bundle
import android.provider.Settings
import android.widget.SeekBar
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.LinearLayoutManager
import com.voiceclone.audio.NativeVoiceEngine
import com.voiceclone.audio.VoicePreset
import com.voiceclone.databinding.ActivityMainBinding
import com.voiceclone.virtual.VirtualAppInfo
import com.voiceclone.virtual.VirtualCore
import kotlinx.coroutines.*

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private lateinit var adapter: AppListAdapter
    private val uiScope = CoroutineScope(Dispatchers.Main + SupervisorJob())
    private var micTestJob: Job? = null
    private var isTestingMic = false

    companion object {
        private const val REQ_AUDIO = 101
        private const val REQ_OVERLAY = 102
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupRecyclerView()
        setupVoiceControls()
        requestPermissionsIfNeeded()
        loadApps()
    }

    private fun setupRecyclerView() {
        adapter = AppListAdapter(
            onCloneClick = { app ->
                if (VirtualCore.cloneApp(app.packageName)) {
                    Toast.makeText(this, "Cloned ${app.appName}", Toast.LENGTH_SHORT).show()
                    loadApps()
                }
            },
            onLaunchClick = { app ->
                startOverlayService()
                VirtualCore.launchClonedApp(this, app)
            }
        )
        binding.recyclerApps.layoutManager = LinearLayoutManager(this)
        binding.recyclerApps.adapter = adapter
    }

    private fun setupVoiceControls() {
        binding.chipNormal.setOnClickListener { selectPreset(VoicePreset.NORMAL) }
        binding.chipMale.setOnClickListener { selectPreset(VoicePreset.DEEP_MALE) }
        binding.chipFemale.setOnClickListener { selectPreset(VoicePreset.FEMALE) }
        binding.chipChipmunk.setOnClickListener { selectPreset(VoicePreset.CHIPMUNK) }
        binding.chipRobot.setOnClickListener { selectPreset(VoicePreset.ROBOT) }

        binding.seekPitch.max = 24 // -12 to +12 semitones
        binding.seekPitch.progress = 12
        binding.seekPitch.setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
            override fun onProgressChanged(seekBar: SeekBar?, progress: Int, fromUser: Boolean) {
                if (fromUser) {
                    val semitones = (progress - 12).toFloat()
                    binding.tvPitchValue.text = "Pitch: ${if (semitones >= 0) "+" else ""}${semitones.toInt()} st"
                    NativeVoiceEngine.applyPreset(this@MainActivity, VoicePreset.CUSTOM, semitones)
                }
            }
            override fun onStartTrackingTouch(seekBar: SeekBar?) {}
            override fun onStopTrackingTouch(seekBar: SeekBar?) {}
        })

        binding.btnToggleOverlay.setOnClickListener {
            if (Settings.canDrawOverlays(this)) {
                startOverlayService()
            } else {
                val intent = Intent(
                    Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                    Uri.parse("package:$packageName")
                )
                startActivityForResult(intent, REQ_OVERLAY)
            }
        }

        binding.btnTestMic.setOnClickListener {
            if (isTestingMic) stopMicTest() else startMicTest()
        }
    }

    private fun selectPreset(preset: VoicePreset) {
        NativeVoiceEngine.applyPreset(this, preset)
        val progress = (preset.defaultSemitones + 12).toInt().coerceIn(0, 24)
        binding.seekPitch.progress = progress
        binding.tvPitchValue.text = "Pitch: ${if (preset.defaultSemitones >= 0) "+" else ""}${preset.defaultSemitones.toInt()} st"
    }

    private fun loadApps() {
        uiScope.launch {
            val apps = withContext(Dispatchers.IO) {
                VirtualCore.getInstalledUserApps()
                    .sortedByDescending { it.isCloned }
            }
            adapter.submitList(apps)
        }
    }

    private fun startOverlayService() {
        if (!Settings.canDrawOverlays(this)) return
        val intent = Intent(this, VoiceOverlayService::class.java)
        ContextCompat.startForegroundService(this, intent)
    }

    private fun startMicTest() {
        if (ActivityCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissionsIfNeeded()
            return
        }
        isTestingMic = true
        binding.btnTestMic.text = "Stop Mic Loopback"

        micTestJob = uiScope.launch(Dispatchers.IO) {
            val sampleRate = 44100
            val bufSize = AudioRecord.getMinBufferSize(
                sampleRate,
                AudioFormat.CHANNEL_IN_MONO,
                AudioFormat.ENCODING_PCM_16BIT
            ).coerceAtLeast(2048)

            val recorder = AudioRecord(
                MediaRecorder.AudioSource.MIC,
                sampleRate,
                AudioFormat.CHANNEL_IN_MONO,
                AudioFormat.ENCODING_PCM_16BIT,
                bufSize
            )
            val player = AudioTrack.Builder()
                .setAudioFormat(
                    AudioFormat.Builder()
                        .setSampleRate(sampleRate)
                        .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                        .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                        .build()
                )
                .setBufferSizeInBytes(bufSize)
                .setTransferMode(AudioTrack.MODE_STREAM)
                .build()

            val buffer = ShortArray(bufSize / 2)
            recorder.startRecording()
            player.play()

            try {
                while (isActive && isTestingMic) {
                    val read = recorder.read(buffer, 0, buffer.size)
                    if (read > 0) {
                        NativeVoiceEngine.processPcm16(buffer, read)
                        player.write(buffer, 0, read)
                    }
                }
            } finally {
                recorder.stop()
                recorder.release()
                player.stop()
                player.release()
            }
        }
    }

    private fun stopMicTest() {
        isTestingMic = false
        micTestJob?.cancel()
        binding.btnTestMic.text = "Test Voice Live"
    }

    private fun requestPermissionsIfNeeded() {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO)
            != PackageManager.PERMISSION_GRANTED
        ) {
            ActivityCompat.requestPermissions(this, arrayOf(Manifest.permission.RECORD_AUDIO), REQ_AUDIO)
        }
    }

    override fun onDestroy() {
        stopMicTest()
        uiScope.cancel()
        super.onDestroy()
    }
}
