cmake_minimum_required(VERSION 3.22.1)
project("voiceclone_dsp")

add_library(
    voiceclone_dsp
    SHARED
    voice_dsp.cpp
    audio_hook.cpp
)

find_library(log-lib log)

target_link_libraries(
    voiceclone_dsp
    ${log-lib}
    dl
)
