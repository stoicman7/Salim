package com.voiceclone

import android.app.Application
import android.content.Context
import com.voiceclone.audio.NativeVoiceEngine
import com.voiceclone.virtual.VirtualCore

class VoiceCloneApplication : Application() {

    override fun attachBaseContext(base: Context) {
        super.attachBaseContext(base)
        VirtualCore.init(base)
    }

    override fun onCreate() {
        super.onCreate()
        NativeVoiceEngine.initEngine(44100, 1)
    }
}
