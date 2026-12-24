---
title: HörPuls
summary: "A wristband that tells deaf people about smoke alarms, doorbells or a crying baby through vibration and a small display. A project for the Technicus Award 2027, with the sound recognition running as a prototype on a PC."
stack: ["Python", "YAMNet"]
role: Solo project at HTL Mössingerstraße
category: experiments
order: 16
featured: false
---

A smoke alarm beeps, someone rings the doorbell, the baby cries in the next room. If you are deaf or severely hard of hearing, you often miss all of it. The usual aids are single devices, like a flashing lamp for the doorbell or a smoke alarm with a vibrating pad. They are expensive, each one has to be wired up separately, and they only work in the room where they hang.

HörPuls is meant to bring this into one system: a small listening station with a microphone that recognizes everyday sounds with AI, and a wristband that shows what is going on on a small display and vibrates more or less strongly depending on how urgent it is. To start with, six sounds are planned: smoke alarm, doorbell, a crying baby, phone, alarm clock and your own name. The recognition is supposed to run on the device itself, so no recordings leave the home.

Since December 2026 the project has been registered for the Technicus Award 2027, which the alumni association of HTL Mössingerstraße runs. A first prototype in Python runs on a PC. It listens through the microphone, recognizes the standardized tone pattern of smoke alarms and learns your own doorbell, phone and alarm clock from a recording. So far it has only been tested in simulations with many hours of speech, music and everyday noise. Cats and singing, which sound like a crying baby, are still difficult, and so are smoke alarms with a different tone pattern.

There is no hardware yet. Recordings with real devices at home come next, followed by the listening station and the wristband from February 2027. I will build the station in two versions, one with a microcontroller and one with a Raspberry Pi, and decide after measuring both. The material budget is 250 euros.

In June, the jury should be able to try the prototype themselves: a smoke alarm tone plays and the wristband vibrates. Talks with people affected, if possible through a deaf association in Carinthia, are planned.
