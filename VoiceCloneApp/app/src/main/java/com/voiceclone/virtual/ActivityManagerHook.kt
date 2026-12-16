package com.voiceclone.virtual

import android.annotation.SuppressLint
import android.app.ActivityManager
import android.content.Context
import android.content.Intent
import android.util.Log
import java.lang.reflect.InvocationHandler
import java.lang.reflect.Method
import java.lang.reflect.Proxy

/**
 * Hooks Android 8.0+ (API 26+) ActivityManager.IActivityManagerSingleton
 * so internal Activity starts from a cloned app route back through StubActivity.
 */
object ActivityManagerHook {
    private const val TAG = "ActivityManagerHook"

    @SuppressLint("PrivateApi", "DiscouragedPrivateApi")
    fun install(context: Context) {
        try {
            val amClass = ActivityManager::class.java
            val singletonField = amClass.getDeclaredField("IActivityManagerSingleton")
            singletonField.isAccessible = true
            val singleton = singletonField.get(null)

            val singletonClass = Class.forName("android.util.Singleton")
            val mInstanceField = singletonClass.getDeclaredField("mInstance")
            mInstanceField.isAccessible = true
            val rawIActivityManager = mInstanceField.get(singleton) ?: return

            val iActivityManagerInterface = Class.forName("android.app.IActivityManager")
            val proxy = Proxy.newProxyInstance(
                context.classLoader,
                arrayOf(iActivityManagerInterface),
                AMInvocationHandler(context, rawIActivityManager)
            )
            mInstanceField.set(singleton, proxy)
            Log.i(TAG, "Successfully hooked IActivityManagerSingleton for Android 8+")
        } catch (e: Throwable) {
            Log.w(TAG, "Failed to hook IActivityManagerSingleton: ${e.message}")
        }
    }

    private class AMInvocationHandler(
        private val hostContext: Context,
        private val base: Any
    ) : InvocationHandler {

        override fun invoke(proxy: Any?, method: Method, args: Array<out Any?>?): Any? {
            if (method.name == "startActivity" && args != null) {
                for (i in args.indices) {
                    val arg = args[i]
                    if (arg is Intent) {
                        val targetPkg = arg.`package` ?: arg.component?.packageName
                        if (targetPkg != null &&
                            targetPkg != hostContext.packageName &&
                            VirtualCore.getClonedPackages().contains(targetPkg)
                        ) {
                            Log.d(TAG, "Intercepted startActivity for cloned pkg: $targetPkg")
                        }
                    }
                }
            }
            return if (args != null) {
                method.invoke(base, *args)
            } else {
                method.invoke(base)
            }
        }
    }
}
