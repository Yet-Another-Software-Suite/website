---
title: "YAMS and YAGSL 2027 Pre-season update"
sortDate: 2026-12-14T15:00:00Z
topics: ["YAMS", "YAGSL", "Tuning"]
excerpt: "Where YAMS and YAGSL stand before the 2027 season: how YAMS and YAGSL are tested, how YAMS fits with WPILib and your vendor's libraries, how to record a DataLog when something goes wrong, YAGSL's new swerve setup checks, and where we'd love your help."
image: "yams-2027-preseason-update"
imageAlt: "Rivet, the YASS frog mascot with his monocle and mustache, standing beside a big gold question mark"
---

The 2027 season is getting close, and YAMS and YAGSL have both changed a lot this offseason. YAGSL now builds its swerve drive on YAMS, so the two go together. We've also heard a lot of feedback from teams, some of it critical. That's useful, and we'd rather hear it than not.

This update covers what people have asked about: how YAMS and YAGSL are tested, how much of it you have to use, how to show us what went wrong when something breaks, the new swerve setup checks for YAGSL, and how you can help.

## How YAMS and YAGSL are tested

YAMS has **more than 700 unit tests**: over 400 in Java and over 300 in C++. They check mechanisms, motor controller wrappers, gearing, closed loop control, live tuning, telemetry, swerve and more.

The tests run in simulation, so they need no robot. YAMS's simulation is built on WPILib's physics simulation and on each vendor's own simulation, such as CTRE's Phoenix 6 simulation and REVLib's SPARK simulation. So the tests run through the same vendor code your robot program uses.

Every pull request runs the tests its changes can affect, and every change merged into YAMS runs all of them.

**YAGSL has its own unit tests too: more than 250.** They check that YAGSL reads every part of a swerve config correctly, from the drive and each module to gearing, PID and CAN buses. They also check that it builds the right devices from that config: SPARK MAX, SPARK Flex, TalonFX, TalonFXS and Nova motor controllers, their encoders, and gyros such as the NavX. They run against the latest YAMS source, not a released YAMS, so a change to YAMS that would break YAGSL shows up before it's released. Each example robot project also has a smoke test that starts it in simulation.

Simulation can't catch everything, and we want to be honest about that. It doesn't show CAN bus timing, backlash and friction in a real gearbox, wiring problems, or firmware behavior a vendor's simulation doesn't model. That's where teams with robots make the biggest difference.

**Every YAMS test group and every test class has its own page in our docs.** Read what each test checks in [YAMS's unit tests](https://yams.yassrobotics.com/api-reference/unit-tests/unit-tests). If you find a gap, or hit a bug that a test should have caught, adding that test is a great first pull request. The page shows how to run the tests yourself.

## Use as much of YAMS as you want

YAMS is built in layers on top of WPILib and the vendor libraries, and you don't have to use all of them.

- **Just the motor controller.** A `SmartMotorController` works without any mechanism class. See [How do I control a mechanism without a mechanism class?](https://yams.yassrobotics.com/documentation/how-to-mechanisms/how-do-i-control-a-mechanism-without-a-mechanism-class)
- **Your vendor's own config.** For an option YAMS has no method for, build your vendor's own config object and pass it to YAMS. See [How do I use a vendor hardware config?](https://yams.yassrobotics.com/documentation/how-to-motor-controllers-and-sensors/how-do-i-use-a-vendor-hardware-config)
- **The vendor's own object.** Every wrapper gives you the vendor's motor controller object at any time, for anything YAMS doesn't cover.

When something isn't working, it helps to know what YAMS is doing for you. [Where the closed loop runs](https://yams.yassrobotics.com/documentation/understanding/where-the-closed-loop-runs) explains whether your PID runs on the motor controller or on the SystemCore, and why.

## Live tuning

YAMS keeps its own live tuning instead of WPILib's new tunables. WPILib's tunables don't directly take values with units, and they don't cover every value YAMS lets you tune. In YAMS, you tune a setpoint as an angle in degrees or a speed in rotations per second, not as a bare number you have to convert in your head.

**A sneak peek:** we're working on the [YAMS Live Tuner](https://tuning.yassrobotics.com), which walks you through tuning a mechanism from your browser, one step at a time. It has a demo robot, so you can try it without one. More on it soon.

![The YAMS Live Tuner's steps on its demo robot, one after another: picking the mechanism, the safety checklist, checking the motor's direction, its range of motion, and live tuning an arm as it moves to a new setpoint](../../assets/blog/yams-2027-preseason-update/live-tuner.gif)

If you hit a bug in live tuning, please tell us. The next section shows how to send us exactly what happened.

## When something goes wrong, send us a log

A bug report with a log is one we can usually fix. Without one, we're guessing.

A DataLog is a file your robot writes while it runs. You open it afterwards in AdvantageScope, and it shows exactly what your mechanism was told to do and what it did.

To record any YAMS motor controller, start WPILib's `DataLogManager` once in your `Robot` constructor:

```java
// Robot.java
public Robot() {
  DataLogManager.start();
  // Optional: also log the Driver Station and joysticks.
  DriverStation.startDataLog(DataLogManager.getLog());
}
```

Then give the motor controller a telemetry config with a DataLog name. It works the same for every `SmartMotorController`, whatever mechanism it drives:

```java
SmartMotorControllerConfig smcConfig = new SmartMotorControllerConfig(this)
    // ... the rest of your motor controller's config
    // What this motor controller publishes: the MID fields, live and to the DataLog.
    .withTelemetry("MyMotor", new SmartMotorControllerTelemetryConfig(TelemetryVerbosity.MID)
        .withDataLogName("MyMechanism/MyMotor"));
```

Everything the config turns on is now also written to the DataLog under `MyMechanism/MyMotor`. [Telemetry](https://yams.yassrobotics.com/documentation/understanding/telemetry) shows the C++ version, and [How do I view my DataLog in AdvantageScope?](https://yams.yassrobotics.com/documentation/how-to-simulation-and-logging/how-do-i-view-my-datalog-in-advantagescope) walks you through opening it.

**YAGSL now records a DataLog by default.** Every time your robot code runs, on the robot or in simulation, the swerve drive is logged under `Swerve/`. You don't have to add anything. See [View your DataLog in AdvantageScope](https://yagsl.yassrobotics.com/tune-and-extend/view-your-datalog-in-advantagescope).

![A DataLog from YAGSL's Commands v3 example, recorded in simulation, open in AdvantageScope: Swerve/pose is dragged from the sidebar onto the 2D Field tab, then scrubbing the timeline drives the robot around its autonomous square, turning at each corner](../../assets/blog/yams-2027-preseason-update/advantagescope-yagsl-datalog.gif)

![A swerve drive DataLog in AdvantageScope: Swerve, states, current is dragged from the sidebar into the Swerve tab's Sources list, and the four module arrows then move as the timeline plays](../../assets/blog/yams-2027-preseason-update/advantagescope-datalog-swerve-tab.gif)

## Swerve setup checks

A swerve drive has a lot of settings that have to be exactly right: CAN IDs, inversions, offsets and gear ratios. A wrong one can be hard to find, for students and for the people helping them at events.

The [YAGSL config site](https://config.yagsl.com) now has a **Guided Setup** beta that checks your robot with you, one module at a time. You turn each module and roll each wheel by hand, and it checks the readings against your config. It catches swapped modules, swapped encoder IDs, inversions and gear ratios that are slightly off. If the robot program crashes at startup, it walks you through the usual causes.

![Guided Setup's steps, one after another, on the demo robot: the config, creating the project, connecting, turning each module, recording the wheel offsets, rolling each wheel, rotating the robot, tuning the azimuth and the drive, the spin test, and saving the config](../../assets/blog/yams-2027-preseason-update/guided-setup.gif)

Guided Setup is new, and like YAMS it has only been tested in simulation so far. If you help teams with swerve at events, we'd especially like to hear which problems you see most often, so Guided Setup can check for them.

## How we use AI

We use AI tools to help write YAMS and YAGSL, its docs and its examples, and experienced mentors review every change before it's merged. The tests above are part of how we check those changes. Our [CONTRIBUTING.md](https://github.com/Yet-Another-Software-Suite/YAMS/blob/master/CONTRIBUTING.md) explains how we use it, and how you can too.

## How you can help

- **Test on your robot.** Run YAMS or YAGSL on real hardware and tell us what works and what doesn't. This is the one thing we can't do for ourselves.
- **Report bugs with a log.** Open an issue on [GitHub](https://github.com/Yet-Another-Software-Suite/YAMS/issues) with the steps to make it happen and a DataLog.
- **Email us.** For questions, concerns, or a log you'd rather not post in public, email [rivet@yassrobotics.com](mailto:rivet@yassrobotics.com).
- **Add a test.** Browse the [unit tests](https://yams.yassrobotics.com/api-reference/unit-tests/unit-tests) and fill a gap you find.
- **Ask and answer questions** in our [Discord](https://discord.gg/yass).

[Help make YASS better](/blog/help-make-yass-better) has more ways to get involved. Thanks to everyone who has tested, reported, contributed or just told us what they think. It's how YAMS gets better.
