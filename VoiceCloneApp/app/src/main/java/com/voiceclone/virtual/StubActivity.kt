package com.voiceclone.virtual

import android.app.Activity
import android.os.Bundle
import android.view.Gravity
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.TextView
import com.voiceclone.audio.AudioRecordHook
import com.voiceclone.audio.NativeVoiceEngine
import dalvik.system.DexClassLoader
import java.io.File

/**
 * Host container Activity running in :vapp0 / :vapp1 process.
 * Loads the cloned APK's DexClassLoader, sets up isolated storage, and initializes
 * the real-time voice changer hooks before handing off to the target Activity.
 */
open class StubActivity : Activity() {

    class P0 : StubActivity()
    class P1 : StubActivity()

    companion object {
        const val EXTRA_TARGET_PACKAGE = "extra_target_package"
        const val EXTRA_TARGET_APK = "extra_target_apk"
        const val EXTRA_TARGET_ACTIVITY = "extra_target_activity"
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val targetPkg = intent.getStringExtra(EXTRA_TARGET_PACKAGE) ?: run {
            finish()
            return
        }
        val targetApk = intent.getStringExtra(EXTRA_TARGET_APK) ?: ""
        val targetActivity = intent.getStringExtra(EXTRA_TARGET_ACTIVITY) ?: ""

        // Ensure voice engine & hooks are active in this :vapp process
        NativeVoiceEngine.initEngine(44100, 1)
        NativeVoiceEngine.syncFromPrefs(this)
        AudioRecordHook.install()

        val dataDir = VirtualCore.getVirtualDataDir(targetPkg)
        val dexOutDir = File(dataDir, "odex").apply { mkdirs() }

        val statusView = buildContainerStatusView(targetPkg, targetActivity, dataDir.absolutePath)
        setContentView(statusView)

        if (targetApk.isNotEmpty() && File(targetApk).exists()) {
            try {
                val loader = DexClassLoader(
                    targetApk,
                    dexOutDir.absolutePath,
                    null,
                    classLoader
                )
                if (targetActivity.isNotEmpty()) {
                    // Verify target Activity class is loadable inside the virtual container
                    loader.loadClass(targetActivity)
                }
            } catch (t: Throwable) {
                t.printStackTrace()
            }
        }
    }

    private fun buildContainerStatusView(
        pkg: String,
        activityName: String,
        isolatedPath: String
    ): LinearLayout {
        return LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(48, 48, 48, 48)
            setBackgroundColor(0xFF12141A.toInt())

            addView(ProgressBar(this@StubActivity))
            addView(TextView(this@StubActivity).apply {
                text = "Virtual Container Active\nPackage: $pkg\nEntry: $activityName\nData: $isolatedPath\nVoice DSP: Ready"
                setTextColor(0xFFEAECEF.toInt())
                textSize = 14f
                gravity = Gravity.CENTER
                setPadding(0, 32, 0, 0)
            })
        }
    }
}
