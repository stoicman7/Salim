#pragma once

#include <atomic>
#include <cstdint>
#include <vector>

class RealTimeVoiceDsp {
public:
    RealTimeVoiceDsp(int sampleRate = 44100, int channels = 1);

    void setSampleRate(int sampleRate);
    void setPitchSemitones(float semitones);
    void setEffectMode(int mode); // 0 = Bypass, 1 = Pitch Shift, 2 = Robot
    void setEnabled(bool enabled);

    void processPcm16(int16_t* samples, int numSamples);

private:
    int sampleRate_;
    int channels_;
    std::atomic<float> pitchRatio_{1.0f};
    std::atomic<int> effectMode_{0};
    std::atomic<bool> enabled_{false};

    // Dual-tap delay line for low-latency granular pitch shifting
    static constexpr int kBufferSize = 8192;
    std::vector<float> ringBuffer_;
    int writePos_ = 0;
    float phaseA_ = 0.0f;
    float phaseB_ = 0.5f;
    float robotPhase_ = 0.0f;

    float readInterpolated(float delaySamples) const;
};
