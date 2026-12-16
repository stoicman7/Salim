package com.voiceclone.virtual

import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.util.Log
import com.voiceclone.audio.AudioRecordHook
import java.io.File

/**
 * Core manager for the Android 8 virtualization container.
 * Creates isolated app data directories and coordinates StubActivity launches.
 */
object VirtualCore {
    private const val TAG = "VirtualCore"
    private const val PREFS_CLONED = "cloned_apps_registry"
    private const val KEY_PACKAGES = "cloned_packages"

    private lateinit var appContext: Context
    private lateinit var virtualRoot: File

    fun init(context: Context) {
        appContext = context.applicationContext
        virtualRoot = File(appContext.filesDir, "virtual_env")
        if (!virtualRoot.exists()) {
            virtualRoot.mkdirs()
        }
        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
            ActivityManagerHook.install(appContext)
        }
        AudioRecordHook.install()
        Log.i(TAG, "VirtualCore initialized at ${virtualRoot.absolutePath}")
    }

    fun getVirtualDataDir(packageName: String): File {
        val dir = File(virtualRoot, "data/user/0/$packageName")
        if (!dir.exists()) dir.mkdirs()
        return dir
    }

    fun getVirtualCacheDir(packageName: String): File {
        val dir = File(getVirtualDataDir(packageName), "cache")
        if (!dir.exists()) dir.mkdirs()
        return dir
    }

    fun cloneApp(packageName: String): Boolean {
        val pm = appContext.packageManager
        return try {
            pm.getApplicationInfo(packageName, 0)
            getVirtualDataDir(packageName)
            getVirtualCacheDir(packageName)

            val prefs = appContext.getSharedPreferences(PREFS_CLONED, Context.MODE_PRIVATE)
            val set = prefs.getStringSet(KEY_PACKAGES, emptySet())?.toMutableSet() ?: mutableSetOf()
            set.add(packageName)
            prefs.edit().putStringSet(KEY_PACKAGES, set).apply()
            true
        } catch (e: PackageManager.NameNotFoundException) {
            Log.e(TAG, "Package not found: $packageName", e)
            false
        }
    }

    fun removeClonedApp(packageName: String) {
        val prefs = appContext.getSharedPreferences(PREFS_CLONED, Context.MODE_PRIVATE)
        val set = prefs.getStringSet(KEY_PACKAGES, emptySet())?.toMutableSet() ?: mutableSetOf()
        set.remove(packageName)
        prefs.edit().putStringSet(KEY_PACKAGES, set).apply()
        File(virtualRoot, "data/user/0/$packageName").deleteRecursively()
    }

    fun getClonedPackages(): Set<String> {
        val prefs = appContext.getSharedPreferences(PREFS_CLONED, Context.MODE_PRIVATE)
        return prefs.getStringSet(KEY_PACKAGES, emptySet()) ?: emptySet()
    }

    fun getInstalledUserApps(): List<VirtualAppInfo> {
        val pm = appContext.packageManager
        val cloned = getClonedPackages()
        val intent = Intent(Intent.ACTION_MAIN).apply {
            addCategory(Intent.CATEGORY_LAUNCHER)
        }
        val resolved = pm.queryIntentActivities(intent, 0)
        return resolved
            .filter { it.activityInfo.packageName != appContext.packageName }
            .distinctBy { it.activityInfo.packageName }
            .map { info ->
                val pkg = info.activityInfo.packageName
                VirtualAppInfo(
                    packageName = pkg,
                    appName = info.loadLabel(pm).toString(),
                    apkPath = info.activityInfo.applicationInfo.sourceDir,
                    launchActivity = info.activityInfo.name,
                    icon = info.loadIcon(pm),
                    isCloned = cloned.contains(pkg)
                )
            }
            .sortedBy { it.appName.lowercase() }
    }

    fun launchClonedApp(context: Context, app: VirtualAppInfo) {
        val launchIntent = Intent(context, StubActivity.P0::class.java).apply {
            putExtra(StubActivity.EXTRA_TARGET_PACKAGE, app.packageName)
            putExtra(StubActivity.EXTRA_TARGET_APK, app.apkPath)
            putExtra(StubActivity.EXTRA_TARGET_ACTIVITY, app.launchActivity)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        context.startActivity(launchIntent)
    }
}
