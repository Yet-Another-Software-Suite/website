---
title: "Meet the YAMS Live Tuner: set up and pit check your mechanisms from a browser"
sortDate: 2026-12-26T08:00:00Z
hideUntilDate: true
topics: ["YAMS", "Tuning"]
excerpt: "The YAMS Live Tuner is out at tuning.yassrobotics.com. Use it to set up a new elevator, arm or flywheel step by step, then to check every mechanism in the pits before and after each match. No robot or YAMS code yet? Its demo runs a robot right in your browser."
image: "yams-live-tuner"
imageAlt: "Pixel art of Rivet, the YASS frog mascot, in his FRC pit under a RIVET'S PIT sign, beside a robot on its cart with its elevator raised, a battery cart, and a laptop on the workbench showing the Live Tuner's graph"
imagePosition: "70% center"
---

Happy holidays! Our gift this year is the **[YAMS Live Tuner](https://tuning.yassrobotics.com)**.

It's a web page that connects to your robot, or to your robot code running in simulation, and tunes YAMS elevators, arms, pivots and flywheels while they run. Nothing to install: open it in Chrome or Edge, connect, and follow the steps.

We built it for two jobs:

- **Setup:** bringing up a new mechanism safely, and tuning it.
- **Pit checks:** proving every mechanism still works, before and after every match.

## Try it without a robot

You don't need a robot, or any YAMS code, to try it. Open **[tuning.yassrobotics.com/?demo](https://tuning.yassrobotics.com/?demo)** and a robot runs right in the page: an elevator, an arm, a turret, a shooter and a double flywheel. Their physics come from [YAMG](https://github.com/Yet-Another-Software-Suite/yamg)'s simulation, and nothing real moves.

The demo bar stands in for the Driver Station: pick the mode, enable and disable. It can also break the robot on purpose, so you can see how the tuner catches each problem:

- **Elevator motor wired backwards**
- **Arm blocked at 45°**
- **Shoot a ball**, which drags every flywheel down for a moment

That makes the demo a good place to learn the tuner, and tuning itself, before you work on your own robot.

## Set up a new mechanism

The tuner walks you through five steps, and nothing moves until you finish the first two:

1. **Mechanism:** pick the motor and its Live Tuning command.
2. **Checklist:** confirm everyone is clear and someone is ready to disable.
3. **Inversions:** a small voltage checks that positive really is up.
4. **Range:** drive to each end of travel, so setpoints stay inside it.
5. **Live tune:** send setpoints and change gains while you watch the graph.

In the demo, the shooter's kV starts at 0, so it settles at 2928RPM instead of 3000RPM. Setting kV to 0.12 and clicking away brings it to 2998RPM. Then **Shoot a ball** shows how fast it recovers:

<video autoplay loop muted playsinline controls preload="metadata" width="1280" style="max-width: 100%; height: auto;">
  <source src="/blog/yams-live-tuner/tune-flywheel.mp4" type="video/mp4" />
  The Live Tuner's demo: the shooter settles short of 3000RPM, kV is set to 0.12 and it reaches 2998RPM, then two balls are shot and the speed recovers each time.
</video>

*Tuning the demo shooter's kV, then shooting two balls.*

When the gains look right, put them in your robot code so they stay.

## Pit check before and after every match

Robots take a beating. A chain skips, a motor gets swapped, a wire gets pulled, something bends. The middle of a match is the worst time to find out.

A pit check with the tuner takes a couple of minutes:

- **Before you queue:** connect, and send each mechanism to a few setpoints. Watch it get there on the graph.
- **After the match:** run the range check again. If a mechanism can't reach an end of its travel, something is bent or in the way.
- **After a repair:** run the inversion check on any motor you swapped or rewired.

Here it is running a real YAMS robot, the `advantage_kit` example in simulation, with the elevator sent to each preset:

<video autoplay loop muted playsinline controls preload="metadata" width="1280" style="max-width: 100%; height: auto;">
  <source src="/blog/yams-live-tuner/pit-check-sim.mp4" type="video/mp4" />
  The Live Tuner connected to a simulated YAMS robot: the elevator goes to 1m, 2m, 1.5m and 0.5m, and the measured height follows each setpoint on the graph.
</video>

*Pit checking the elevator of YAMS's `advantage_kit` example, running in simulation.*

### It catches problems for you

A motor wired backwards after a repair? The inversion check sees the mechanism move the wrong way, cuts the voltage and tells you:

![The Live Tuner's inversion check in demo mode: with the elevator motor wired backwards, negative voltage moves the elevator up, the voltage is set back to 0V and the tuner says the inversion is probably wrong](../../assets/blog/yams-live-tuner/wrong-way.gif)

Something blocking the arm after a hit? Range verification stops at the obstruction and marks that end, so you can see the arm stops at 45° when it should go all the way to 100°:

![The Live Tuner's range verification in demo mode: with the arm blocked at 45°, driving it forward stops at 45° and the tuner marks the upper end there](../../assets/blog/yams-live-tuner/blocked-arm.gif)

### No internet in the pits? Run it on the robot

The tuner can also be installed on the SystemCore, so it's served by the robot itself. To install it:

1. Click **Download for SystemCore (.ipk)** at the bottom of [tuning.yassrobotics.com](https://tuning.yassrobotics.com).
2. Connect to your robot and open [http://robot.local](http://robot.local).
3. Drag the `.ipk` onto the SystemCore web interface.
4. Open the **yams-tuner** tile.

This video from Limelight shows how to install a package on SystemCore:

<div style="position: relative; width: 100%; aspect-ratio: 16 / 9; margin: 1.5rem 0;">
  <iframe
    src="https://player.vimeo.com/video/1095497571?dnt=1"
    title="Installing a SystemCore package"
    style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0; border-radius: 0.5rem;"
    loading="lazy"
    allow="fullscreen; picture-in-picture; clipboard-write; encrypted-media"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen
  ></iframe>
</div>

Once it's installed, the Live Tuner gets its own tile on the SystemCore's home page:

![A mockup of the SystemCore home page with the YAMS Live Tuner installed: its yams-tuner tile, showing the YAMS logo, a tuning dial and Rivet, sits beside the VSCode, Block Programming, Elastic and Terminal tiles](../../assets/blog/yams-live-tuner/systemcore-tile.png)

*A mockup of the yams-tuner tile, on the SystemCore home page from Limelight's video.*

## Safety first

The tuner moves real motors. Before you use it on a robot:

- Keep everyone clear of the mechanism.
- Keep someone at the Driver Station, ready to disable.
- Press **Space** anywhere on the page, or the red **STOP** button, to stop at once.

Practice in the demo or in simulation first.

## Get started

1. Turn on live tuning in your YAMS robot code: [Live tuning](https://yams.yassrobotics.com/documentation/how-to-tuning/live-tuning) shows how.
2. Open [tuning.yassrobotics.com](https://tuning.yassrobotics.com) and connect with your team number, or pick **Simulation**.
3. Follow the steps. The [YAMS Live Tuner guide](https://yams.yassrobotics.com/documentation/how-to-tuning/live-tuning/live-tuner) goes through each one.

The Live Tuner is new, so tell us what you find. Questions and ideas are welcome on [Discord](https://discord.gg/yass) or in [YAMS-Tuner issues](https://github.com/Yet-Another-Software-Suite/YAMS-Tuner/issues). Happy tuning, and see you in the pits!
