package com.voiceclone.audio

import android.content.Context
import android.content.SharedPreferences

object NativeVoiceEngine {

    init {
        System.loadLibrary("voiceclone_dsp")
    }

    private const val PREFS_NAME = "voice_engine_prefs"
    private const val KEY_PRESET = "preset_id"
    private const val KEY_SEMITONES = "pitch_semitones"
    private const val KEY_ENABLED = "voice_enabled"

    external fun initEngine(sampleRate: Int, channels: Int)
    external fun setPitchSemitones(semitones: Float)
    external fun setEffectMode(mode: Int)
    external fun setEnabled(enabled: Boolean)
    external fun processPcm16(samples: ShortArray, numSamples: Int)
    external fun processPcmBytes(buffer: ByteArray, offset: Int, length: Int)
    external fun installNativeAudioHooks(): Boolean

    fun applyPreset(context: Context, preset: VoicePreset, customSemitones: Float? = null) {
        val semitones = customSemitones ?: preset.defaultSemitones
        setEffectMode(preset.effectMode)
        setPitchSemitones(semitones)
        setEnabled(preset != VoicePreset.NORMAL)

        prefs(context).edit()
            .putInt(KEY_PRESET, preset.id)
            .putFloat(KEY_SEMITONES, semitones)
            .putBoolean(KEY_ENABLED, preset != VoicePreset.NORMAL)
            .apply()
    }

    fun syncFromPrefs(context: Context) {
        val p = prefs(context)
        val preset = VoicePreset.fromId(p.getInt(KEY_PRESET, 0))
        val semitones = p.getFloat(KEY_SEMITONES, preset.defaultSemitones)
        val enabled = p.getBoolean(KEY_ENABLED, false)
        setEffectMode(preset.effectMode)
        setPitchSemitones(semitones)
        setEnabled(enabled)
    }

    private fun prefs(context: Context): SharedPreferences =
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
}
