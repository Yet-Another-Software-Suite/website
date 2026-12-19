---
title: "The new swerve telemetry: YAMS and YAGSL in Elastic 2027"
sortDate: 2026-12-19T07:00:00Z
topics: ["YAMS", "YAGSL"]
excerpt: "Elastic 2027.0.0 Beta 1 has a new swerve widget, and it reads the telemetry YAMS already publishes. If you use YAGSL, there's nothing to add: drag your drive onto the dashboard and it shows up. Here's what's published, where, and how any swerve library can publish it too."
image: "swerve-telemetry-elastic"
imageAlt: "Elastic's YAGSL Swerve Drive widget beside its network tree, with swerve listed under Mechanisms: the four module arrows turn as a simulated YAGSL robot drives"
imagePosition: "75% center"
imageFull: true
---

[Elastic 2027.0.0 Beta 1](https://github.com/Gold872/elastic_dashboard/releases/tag/v2027.0.0-beta1) came out yesterday, and one of its headline changes is **new swerve telemetry**. We worked with Gold872, Elastic's developer, on a format for it. YAMS has published that format since November, so YAGSL robots already send everything the widget needs.

Thank you, Gold872, for working through it with us and for building Elastic for all of us.

## What changed

In 2026, YAGSL published its swerve drive under `SmartDashboard/swerve`, and Elastic had a widget just for that.

YAGSL 2027 is built on YAMS, and **YAMS publishes the drive** under `Mechanisms/<drive name>` instead. Elastic's YAGSL Swerve Drive widget now reads from there. Elastic also removed its other, sendable-based swerve widget, so this format is the one to use.

## Use it with YAGSL

There's nothing new to write:

1. Call `drive.updateTelemetry()` every loop, as the [YAGSL examples](https://yagsl.yassrobotics.com) already do.
2. Connect Elastic to your robot or the simulator.
3. Drag `Mechanisms/swerve` from the network tree onto your layout. Elastic sees it's a swerve drive and makes a **YAGSL Swerve Drive** widget.

That works at **every telemetry verbosity, `LOW` included**, so you can keep it on in matches.

<video autoplay loop muted playsinline controls preload="metadata" width="1256" style="max-width: 100%; height: auto;">
  <source src="/blog/swerve-telemetry-elastic/elastic-swerve-widget.mp4" type="video/mp4" />
  Elastic's YAGSL Swerve Drive widget showing a simulated YAGSL robot: each module's measured and desired arrows turn as the robot drives.
</video>

*Elastic's swerve widget reading `Mechanisms/swerve` from a simulated YAGSL robot.*

### Reading the widget

Each module has an arc on its circle for its angle, and an arrow for its speed and direction:

- **Blue is desired:** the angle and velocity the module was asked for, from `states/desired`.
- **Red is measured:** the angle and velocity the module actually has, from `states/current`. Red is drawn on top, so when the module keeps up, it covers the blue.
- **The big arrow in the middle** points to the front of the robot.

The measured values come from the module's motors:

- **Measured velocity** is the drive motor's encoder.
- **Measured angle** is the azimuth motor controller's position. If your absolute encoder is plugged into or linked to the azimuth motor controller, that's the absolute encoder itself. If not, it's the azimuth motor's own encoder, which YAMS sets from the absolute encoder when the robot code starts.

Blue showing past the red means the module isn't keeping up. If that doesn't go away, it's usually tuning: see [Tune PIDF gains](https://yagsl.yassrobotics.com/tune-and-extend/tune-pidf-gains).

![The Mechanisms/swerve table in AdvantageScope: .type reads SwerveDrive, then chassis, gyro, maxModuleVelocity, modules, pose, rotation and states](../../assets/blog/swerve-telemetry/yagsl-telemetry.png)

A few things to check:

- **An old layout?** A widget pointed at `SmartDashboard/swerve` needs to point at `Mechanisms/swerve`.
- **A different name?** `swerve` is the name in `withTelemetry("swerve", ...)`. Use yours.
- **Module order.** The widget draws the modules in the order they're published: front left, front right, back left, back right. In YAGSL that's the order of `modules` in `swervedrive.json`.

## What's published

YAMS publishes these in the drive's table, `Mechanisms/<drive name>`, in Java and C++:

- **`.type`**: always `SwerveDrive`, so a dashboard knows what the table is.
- **`states/current`**: each module's measured speed and angle.
- **`states/desired`**: each module's speed and angle it was asked for.
- **`rotation`**: the robot's rotation from odometry.
- **`maxModuleVelocity`**: the modules' top speed in m/s, so the arrows are drawn to scale. YAGSL works it out from your motors, gearing and wheels.

At `LOW` you also get the pose, the gyro and the measured and desired chassis speeds. `MID` adds field relative chassis speeds, and `HIGH` adds the live tuning keys. [Telemetry and tuning](https://yams.yassrobotics.com/documentation/understanding/swerve-drive/telemetry-and-tuning) has the full list.

## The same data in AdvantageScope

AdvantageScope's Swerve tab reads the same fields. Drag `states/current`, `states/desired`, `chassis/current`, `chassis/desired` and `rotation` into **Sources**, and set **Max Speed** to `maxModuleVelocity`.

![In AdvantageScope's Swerve tab, the swerve fields are dragged into Sources, and the simulated robot's measured and desired module arrows turn as it drives in a circle](../../assets/blog/swerve-telemetry/advantagescope-swerve-tab.gif)

YAGSL also records all of it to a DataLog by default, so you can watch any run again afterwards. [Set up AdvantageScope](https://yagsl.yassrobotics.com/tune-and-extend/set-up-advantagescope) walks through it.

## Any swerve library can publish it

The format isn't tied to YAMS. Publish these five topics in one table and Elastic draws your drive:

```java
NetworkTable table = NetworkTableInstance.getDefault().getTable("Mechanisms/swerve");

StringPublisher type = table.getStringTopic(".type").publish();
StructArrayPublisher<SwerveModuleVelocity> measured =
    table.getStructArrayTopic("states/current", SwerveModuleVelocity.struct).publish();
StructArrayPublisher<SwerveModuleVelocity> desired =
    table.getStructArrayTopic("states/desired", SwerveModuleVelocity.struct).publish();
StructPublisher<Rotation2d> rotation =
    table.getStructTopic("rotation", Rotation2d.struct).publish();
DoublePublisher maxSpeed = table.getDoubleTopic("maxModuleVelocity").publish();

type.set("SwerveDrive");
maxSpeed.set(4.5); // m/s
```

Then set `measured`, `desired` and `rotation` every loop. Publish the modules front left, front right, back left, back right. If `maxModuleVelocity` is missing, Elastic uses 4.5 m/s. The details are in [Elastic's pull request](https://github.com/Gold872/elastic_dashboard/pull/399).

## Try it

Elastic 2027 is in beta, so try it now and tell us what you find. Questions about the telemetry are welcome on [Discord](https://discord.gg/yass) or in [YAMS issues](https://github.com/Yet-Another-Software-Suite/YAMS/issues), and anything about the widget itself goes to [Elastic](https://github.com/Gold872/elastic_dashboard/issues).
