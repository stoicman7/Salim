package com.voiceclone.audio

enum class VoicePreset(
    val id: Int,
    val displayName: String,
    val defaultSemitones: Float,
    val effectMode: Int
) {
    NORMAL(0, "Normal", 0.0f, 0),
    DEEP_MALE(1, "Deep Male", -5.0f, 1),
    FEMALE(2, "Female", 5.0f, 1),
    CHIPMUNK(3, "Chipmunk", 9.0f, 1),
    ROBOT(4, "Robot", -1.5f, 2),
    CUSTOM(5, "Custom", 0.0f, 1);

    companion object {
        fun fromId(id: Int): VoicePreset = values().firstOrNull { it.id == id } ?: NORMAL
    }
}
