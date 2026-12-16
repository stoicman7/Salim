package com.voiceclone.ui

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Intent
import android.graphics.PixelFormat
import android.os.Build
import android.os.IBinder
import android.view.Gravity
import android.view.LayoutInflater
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.Button
import com.voiceclone.R
import com.voiceclone.audio.NativeVoiceEngine
import com.voiceclone.audio.VoicePreset

class VoiceOverlayService : Service() {

    private lateinit var windowManager: WindowManager
    private lateinit var overlayView: View
    private lateinit var params: WindowManager.LayoutParams

    companion object {
        private const val CHANNEL_ID = "voice_overlay_channel"
        private const val NOTIF_ID = 2001
    }

    override fun onCreate() {
        super.onCreate()
        startForegroundNotification()
        setupOverlay()
    }

    private fun startForegroundNotification() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "Voice Changer Overlay",
                NotificationManager.IMPORTANCE_LOW
            )
            getSystemService(NotificationManager::class.java).createNotificationChannel(channel)
        }

        val notif = Notification.Builder(this, CHANNEL_ID)
            .setContentTitle("VoiceClone Active")
            .setContentText("Tap floating bubble to switch voice presets")
            .setSmallIcon(android.R.drawable.ic_btn_speak_now)
            .build()

        startForeground(NOTIF_ID, notif)
    }

    private fun setupOverlay() {
        windowManager = getSystemService(WINDOW_SERVICE) as WindowManager
        overlayView = LayoutInflater.from(this).inflate(R.layout.overlay_voice_panel, null)

        val layoutType = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        } else {
            @Suppress("DEPRECATION")
            WindowManager.LayoutParams.TYPE_PHONE
        }

        params = WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            layoutType,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT
        ).apply {
            gravity = Gravity.TOP or Gravity.START
            x = 40
            y = 240
        }

        val bubble = overlayView.findViewById<View>(R.id.btnBubble)
        val panel = overlayView.findViewById<View>(R.id.panelControls)

        bubble.setOnClickListener {
            panel.visibility = if (panel.visibility == View.VISIBLE) View.GONE else View.VISIBLE
        }

        overlayView.findViewById<Button>(R.id.btnOverlayNormal).setOnClickListener {
            NativeVoiceEngine.applyPreset(this, VoicePreset.NORMAL)
        }
        overlayView.findViewById<Button>(R.id.btnOverlayMale).setOnClickListener {
            NativeVoiceEngine.applyPreset(this, VoicePreset.DEEP_MALE)
        }
        overlayView.findViewById<Button>(R.id.btnOverlayFemale).setOnClickListener {
            NativeVoiceEngine.applyPreset(this, VoicePreset.FEMALE)
        }
        overlayView.findViewById<Button>(R.id.btnOverlayRobot).setOnClickListener {
            NativeVoiceEngine.applyPreset(this, VoicePreset.ROBOT)
        }
        overlayView.findViewById<Button>(R.id.btnOverlayClose).setOnClickListener {
            stopSelf()
        }

        bubble.setOnTouchListener(object : View.OnTouchListener {
            private var initX = 0
            private var initY = 0
            private var touchX = 0f
            private var touchY = 0f
            private var moved = false

            override fun onTouch(v: View?, event: MotionEvent): Boolean {
                when (event.action) {
                    MotionEvent.ACTION_DOWN -> {
                        initX = params.x
                        initY = params.y
                        touchX = event.rawX
                        touchY = event.rawY
                        moved = false
                        return true
                    }
                    MotionEvent.ACTION_MOVE -> {
                        val dx = (event.rawX - touchX).toInt()
                        val dy = (event.rawY - touchY).toInt()
                        if (kotlin.math.abs(dx) > 8 || kotlin.math.abs(dy) > 8) moved = true
                        params.x = initX + dx
                        params.y = initY + dy
                        windowManager.updateViewLayout(overlayView, params)
                        return true
                    }
                    MotionEvent.ACTION_UP -> {
                        if (!moved) v?.performClick()
                        return true
                    }
                }
                return false
            }
        })

        windowManager.addView(overlayView, params)
    }

    override fun onDestroy() {
        super.onDestroy()
        if (::overlayView.isInitialized) {
            windowManager.removeView(overlayView)
        }
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
