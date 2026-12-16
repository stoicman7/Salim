package com.voiceclone.virtual

import android.graphics.drawable.Drawable

data class VirtualAppInfo(
    val packageName: String,
    val appName: String,
    val apkPath: String,
    val launchActivity: String?,
    val icon: Drawable? = null,
    val isCloned: Boolean = false
)
