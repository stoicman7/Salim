package com.voiceclone.audio

import android.media.AudioRecord
import android.util.Log
import java.nio.ByteBuffer

/**
 * Intercepts AudioRecord reads inside the virtualized app process and routes
 * PCM audio through NativeVoiceEngine in real time.
 */
object AudioRecordHook {
    private const val TAG = "AudioRecordHook"

    fun install() {
        val nativeOk = NativeVoiceEngine.installNativeAudioHooks()
        Log.i(TAG, "Native audio hooks installed: $nativeOk")
    }

    fun wrapRead(record: AudioRecord, audioData: ShortArray, offsetInShorts: Int, sizeInShorts: Int): Int {
        val read = record.read(audioData, offsetInShorts, sizeInShorts)
        if (read > 0) {
            if (offsetInShorts == 0) {
                NativeVoiceEngine.processPcm16(audioData, read)
            } else {
                val slice = audioData.copyOfRange(offsetInShorts, offsetInShorts + read)
                NativeVoiceEngine.processPcm16(slice, read)
                System.arraycopy(slice, 0, audioData, offsetInShorts, read)
            }
        }
        return read
    }

    fun wrapRead(record: AudioRecord, audioData: ByteArray, offsetInBytes: Int, sizeInBytes: Int): Int {
        val read = record.read(audioData, offsetInBytes, sizeInBytes)
        if (read > 0) {
            NativeVoiceEngine.processPcmBytes(audioData, offsetInBytes, read)
        }
        return read
    }

    fun wrapRead(record: AudioRecord, audioBuffer: ByteBuffer, sizeInBytes: Int): Int {
        val read = record.read(audioBuffer, sizeInBytes)
        if (read > 0 && audioBuffer.hasArray()) {
            NativeVoiceEngine.processPcmBytes(
                audioBuffer.array(),
                audioBuffer.arrayOffset(),
                read
            )
        }
        return read
    }
}
