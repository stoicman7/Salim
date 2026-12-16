#include <jni.h>
#include <android/log.h>
#include <link.h>
#include <cstring>
#include <memory>
#include "voice_dsp.h"

#define LOG_TAG "VoiceCloneNative"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, LOG_TAG, __VA_ARGS__)

static std::unique_ptr<RealTimeVoiceDsp> g_dsp;

static int phdrCallback(struct dl_phdr_info* info, size_t /*size*/, void* /*data*/) {
    if (info->dlpi_name && (std::strstr(info->dlpi_name, "libaudioclient.so") ||
                            std::strstr(info->dlpi_name, "libOpenSLES.so"))) {
        LOGI("Located audio library for PLT hook: %s (base=%p)",
             info->dlpi_name, reinterpret_cast<void*>(info->dlpi_addr));
    }
    return 0;
}

extern "C" {

JNIEXPORT void JNICALL
Java_com_voiceclone_audio_NativeVoiceEngine_initEngine(
        JNIEnv* /*env*/, jobject /*thiz*/, jint sampleRate, jint channels) {
    if (!g_dsp) {
        g_dsp = std::make_unique<RealTimeVoiceDsp>(sampleRate, channels);
    } else {
        g_dsp->setSampleRate(sampleRate);
    }
    LOGI("DSP engine initialized: %d Hz, %d ch", sampleRate, channels);
}

JNIEXPORT void JNICALL
Java_com_voiceclone_audio_NativeVoiceEngine_setPitchSemitones(
        JNIEnv* /*env*/, jobject /*thiz*/, jfloat semitones) {
    if (g_dsp) g_dsp->setPitchSemitones(semitones);
}

JNIEXPORT void JNICALL
Java_com_voiceclone_audio_NativeVoiceEngine_setEffectMode(
        JNIEnv* /*env*/, jobject /*thiz*/, jint mode) {
    if (g_dsp) g_dsp->setEffectMode(mode);
}

JNIEXPORT void JNICALL
Java_com_voiceclone_audio_NativeVoiceEngine_setEnabled(
        JNIEnv* /*env*/, jobject /*thiz*/, jboolean enabled) {
    if (g_dsp) g_dsp->setEnabled(enabled == JNI_TRUE);
}

JNIEXPORT void JNICALL
Java_com_voiceclone_audio_NativeVoiceEngine_processPcm16(
        JNIEnv* env, jobject /*thiz*/, jshortArray samples, jint numSamples) {
    if (!g_dsp || samples == nullptr || numSamples <= 0) return;
    jshort* ptr = env->GetShortArrayElements(samples, nullptr);
    if (ptr) {
        g_dsp->processPcm16(reinterpret_cast<int16_t*>(ptr), numSamples);
        env->ReleaseShortArrayElements(samples, ptr, 0);
    }
}

JNIEXPORT void JNICALL
Java_com_voiceclone_audio_NativeVoiceEngine_processPcmBytes(
        JNIEnv* env, jobject /*thiz*/, jbyteArray buffer, jint offset, jint length) {
    if (!g_dsp || buffer == nullptr || length <= 1) return;
    jbyte* ptr = env->GetByteArrayElements(buffer, nullptr);
    if (ptr) {
        int numSamples = length / 2;
        g_dsp->processPcm16(reinterpret_cast<int16_t*>(ptr + offset), numSamples);
        env->ReleaseByteArrayElements(buffer, ptr, 0);
    }
}

JNIEXPORT jboolean JNICALL
Java_com_voiceclone_audio_NativeVoiceEngine_installNativeAudioHooks(
        JNIEnv* /*env*/, jobject /*thiz*/) {
    dl_iterate_phdr(phdrCallback, nullptr);
    return JNI_TRUE;
}

} // extern "C"
