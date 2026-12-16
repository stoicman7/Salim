#include "voice_dsp.h"
#include <algorithm>
#include <cmath>

namespace {
constexpr float kPi = 3.14159265358979323846f;
constexpr float kGrainSize = 1024.0f;

inline float hannWindow(float phase) {
    return 0.5f * (1.0f - std::cos(2.0f * kPi * phase));
}
} // namespace

RealTimeVoiceDsp::RealTimeVoiceDsp(int sampleRate, int channels)
    : sampleRate_(sampleRate), channels_(channels), ringBuffer_(kBufferSize, 0.0f) {}

void RealTimeVoiceDsp::setSampleRate(int sampleRate) {
    if (sampleRate > 0) sampleRate_ = sampleRate;
}

void RealTimeVoiceDsp::setPitchSemitones(float semitones) {
    float clamped = std::clamp(semitones, -12.0f, 12.0f);
    pitchRatio_.store(std::pow(2.0f, clamped / 12.0f), std::memory_order_relaxed);
}

void RealTimeVoiceDsp::setEffectMode(int mode) {
    effectMode_.store(mode, std::memory_order_relaxed);
}

void RealTimeVoiceDsp::setEnabled(bool enabled) {
    enabled_.store(enabled, std::memory_order_relaxed);
}

float RealTimeVoiceDsp::readInterpolated(float delaySamples) const {
    float readPos = static_cast<float>(writePos_) - delaySamples;
    while (readPos < 0.0f) readPos += static_cast<float>(kBufferSize);
    while (readPos >= static_cast<float>(kBufferSize)) readPos -= static_cast<float>(kBufferSize);

    int idx0 = static_cast<int>(readPos);
    int idx1 = (idx0 + 1) % kBufferSize;
    float frac = readPos - static_cast<float>(idx0);

    return ringBuffer_[idx0] * (1.0f - frac) + ringBuffer_[idx1] * frac;
}

void RealTimeVoiceDsp::processPcm16(int16_t* samples, int numSamples) {
    if (!enabled_.load(std::memory_order_relaxed) || samples == nullptr || numSamples <= 0) {
        return;
    }

    const int mode = effectMode_.load(std::memory_order_relaxed);
    if (mode == 0) return;

    const float ratio = pitchRatio_.load(std::memory_order_relaxed);
    const float phaseInc = (1.0f - ratio) / kGrainSize;
    const float robotFreq = 95.0f; // Hz ring-modulator carrier

    for (int i = 0; i < numSamples; ++i) {
        float in = static_cast<float>(samples[i]) / 32768.0f;
        ringBuffer_[writePos_] = in;

        float out = in;
        if (mode == 1 || mode == 2) {
            float delayA = phaseA_ * kGrainSize;
            float delayB = phaseB_ * kGrainSize;

            float winA = hannWindow(phaseA_);
            float winB = hannWindow(phaseB_);

            out = readInterpolated(delayA) * winA + readInterpolated(delayB) * winB;

            phaseA_ += phaseInc;
            phaseB_ += phaseInc;
            while (phaseA_ >= 1.0f) phaseA_ -= 1.0f;
            while (phaseA_ < 0.0f) phaseA_ += 1.0f;
            while (phaseB_ >= 1.0f) phaseB_ -= 1.0f;
            while (phaseB_ < 0.0f) phaseB_ += 1.0f;
        }

        if (mode == 2) {
            // Ring modulation + soft quantization for robot timbre
            float mod = std::sin(2.0f * kPi * robotPhase_);
            robotPhase_ += robotFreq / static_cast<float>(sampleRate_);
            if (robotPhase_ >= 1.0f) robotPhase_ -= 1.0f;
            out *= mod;
        }

        writePos_ = (writePos_ + 1) % kBufferSize;
        out = std::clamp(out, -1.0f, 1.0f);
        samples[i] = static_cast<int16_t>(out * 32767.0f);
    }
}
