---
title: "A fast path to learning FRC programming"
sortDate: 2026-12-21T15:00:00Z
topics: ["Guides"]
excerpt: "New to FRC programming, or teaching someone who is? Here's an order to learn it in: WPILib's Zero to Robot and command-based docs, your vendor's API with YAMG beside you, WPILib's controls introduction, and only then tuning a mechanism in simulation with YAMS live tuning."
image: "learn-frc-programming-fast"
imageAlt: "Rivet, the YASS frog mascot with his monocle and mustache, with a speech bubble holding </>, beside a robot with blue bumpers and an elevator holding a yellow game piece"
---

There's a lot to learn in FRC programming, and it's easy to get lost jumping between docs, videos and forum posts. This guide gives you an order to learn it in. Each step builds on the one before, so you're never trying to tune a mechanism before you know what a command is.

You don't need to read everything. Read the parts we point out closely, and skim the rest so you know where to look later.

## Step 1: WPILib's docs

Everything in FRC programming is built on WPILib, so start with the [WPILib docs](https://docs.wpilib.org/en/latest/).

**Read closely:**

- **[Zero to Robot](https://docs.wpilib.org/en/latest/docs/zero-to-robot/introduction.html):** installing the tools, wiring the control system, and getting your first program onto a robot. Go through all of it, in order.
- **[Command-Based Programming](https://docs.wpilib.org/en/latest/docs/software/commandbased/index.html):** how most FRC robot code is organized, with subsystems, commands and triggers. Almost every example you'll find later uses it, so take your time here.

**Skim the rest.** Look over the table of contents and the first paragraph of each section, so you know what's there: hardware APIs, NetworkTables, dashboards, simulation, kinematics, path planning and more. You'll come back to them when you need them.

## Step 2: Your vendor's API, with YAMG

Your motors and sensors come from vendors such as CTRE and REV, and each one has its own library. This is where many new programmers get stuck: the APIs are big, and it's hard to tell which parts matter.

[YAMG](https://yamg.yassrobotics.com) helps. Describe a mechanism, such as an arm with a Kraken X60 on a TalonFX, and YAMG writes the plain vendor code for it, with comments that explain why each line is there. It simulates the mechanism right in your browser, too.

**First, turn off Use YAMS.** YAMG starts with it on, which writes your mechanism with the YAMS library. For now you want the plain vendor code, so you can see exactly how the vendor's API is used:

![The Use YAMS switch near the top of YAMG's form is turned off, and the generated elevator code changes from YAMS code to plain SPARK MAX code](../../assets/blog/learn-frc-programming-fast/yamg-yams-off.gif)

Then use YAMG and the vendor's docs together:

1. Generate a mechanism in YAMG with the motor controller your team uses.
2. Read the generated code line by line.
3. Look up each vendor class and method in the vendor's own docs:
   - **CTRE:** [Phoenix 6 documentation](https://v6.docs.ctr-electronics.com/en/latest/index.html)
   - **REV:** [REVLib documentation](https://docs.revrobotics.com/revlib)
4. Change something in YAMG, such as the gear ratio or the control mode, and see what changes in the code.

By the end, you'll know what each line does, not just that the code works.

## Step 3: WPILib's controls introduction

Before you tune anything, learn what you're tuning. Read **all** of WPILib's [Advanced Controls Introduction](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/index.html), in order:

- [Control System Basics](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/control-system-basics.html)
- [Picking a Control Strategy](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/picking-control-strategy.html)
- [Introduction to DC Motor Feedforward](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/introduction-to-feedforward.html)
- [Introduction to PID](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/introduction-to-pid.html)
- [Common Control Loop Tuning Issues](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/common-control-issues.html)
- The [tuning tutorials](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/tutorial-intro.html): a [flywheel](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/tuning-flywheel.html), a [turret](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/tuning-turret.html), a [vertical arm](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/tuning-vertical-arm.html) and an [elevator](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/introduction/tuning-elevator.html)

The tuning tutorials matter most. They show why a flywheel, an arm and an elevator are each tuned differently, and what goes wrong when you skip feedforward. Finish them before Step 4.

## Step 4: Turn YAMS back on in YAMG

Now that you know what the vendor code does, go back to YAMG and turn **Use YAMS** back on. YAMG writes the same mechanism with [YAMS](https://yams.yassrobotics.com), which has **live tuning** built in: you change gains, motion profiles and limits while the code runs, and see the result straight away.

![The Use YAMS switch in YAMG is turned back on, and the generated elevator code changes to YAMS code with a SmartMotorControllerConfig](../../assets/blog/learn-frc-programming-fast/yamg-yams-on.gif)

The code YAMG writes with YAMS already has live tuning turned on. Download it into a WPILib project with the YAMS vendor library installed (see [Create a project and install YAMS](https://yams.yassrobotics.com/documentation/tutorials/project-setup)).

Want to build one by hand instead? The YAMS [Arm tutorial](https://yams.yassrobotics.com/documentation/tutorials/arm) walks you through it, and its mechanism has live tuning too.

## Step 5: Tune it in simulation

Now you're ready to tune a mechanism yourself. Do it in simulation first: nothing breaks, nobody gets hurt, and you can start over as many times as you like.

Run the robot code in simulation, then open the **[YAMS Live Tuner](https://tuning.yassrobotics.com)**. It finds your mechanism, walks you through a safety checklist, and lets you send setpoints and change gains while watching a graph. See [how to use it](https://yams.yassrobotics.com/documentation/how-to-tuning/live-tuning/live-tuner).

Prefer AdvantageScope? Turn on its tuning mode and edit the values under `NT:/Tuning`. See [Live tuning](https://yams.yassrobotics.com/documentation/how-to-tuning/live-tuning).

Tune it the way WPILib's tuning tutorials showed you: feedforward first, then feedback. When it behaves well in simulation, you'll know what to look for on the real robot.

## Step 6: Learn how mechanisms work

You've tuned a mechanism. Now find out why it behaves the way it does. The **Understanding** section of the [YAMS docs](https://yams.yassrobotics.com) explains each kind of mechanism in plain words: how it moves, what makes it hard to control, and what to watch for.

- [Arms](https://yams.yassrobotics.com/documentation/understanding/arms)
- [Elevators](https://yams.yassrobotics.com/documentation/understanding/elevators)
- [Turrets and wrists](https://yams.yassrobotics.com/documentation/understanding/turrets-wrists)
- [Flywheels and intakes](https://yams.yassrobotics.com/documentation/understanding/flywheels-intakes)
- [Swerve drive](https://yams.yassrobotics.com/documentation/understanding/swerve-drive)
- [When mechanism commands end](https://yams.yassrobotics.com/documentation/understanding/run-vs-runto)

You don't have to read them all at once. Start with the mechanism your team is building, and follow the links as your questions come up. When you're ready to build one, the how-to guides, such as [How do I configure and tune an arm?](https://yams.yassrobotics.com/documentation/how-to-mechanisms/how-do-i-configure-and-tune-an-arm), take you through it step by step.

## Learning is never done

Here's a secret every experienced programmer knows: **nobody knows everything.** Not the mentor who's been in FIRST for fifteen years, not the people who write the libraries, and not us. We all have the docs open in another tab. We look things up, every single day.

So come back to all of these, again and again: WPILib's docs, your vendor's docs, the YAMS docs, and every other guide that helps you. Each time you return, you'll understand a little more than the last time, and you'll notice things you skipped before. That's not falling behind. That's exactly how learning works.

You are **never** expected to know everything. What matters is that you keep trying, keep asking questions and keep learning. Every great robot programmer started exactly where you are now, with a blank file and a lot of curiosity. Stay curious, help the people learning beside you, and enjoy the build.

## More resources

Want to go further into command-based programming? These explain it from different angles:

- **[FRCSoftware.org](https://frcsoftware.org):** a complete guide to learning FRC programming.
- **[BoVLB's Best Practices for Command-Based Programming](https://bovlb.github.io/frc-tips/commands/best-practices.html):** practical tips on command factories, triggers and bindings, and the mistakes to avoid. Its trigger principles apply to both Commands v2 and Commands v3.

BoVLB's diagram of how trigger bindings work is a handy one to keep nearby. It shows when each binding schedules and cancels its command as the trigger goes from false to true and back:

![A diagram of six trigger bindings. onTrue and onFalse schedule a command when the trigger changes. whileTrue and whileFalse schedule it on one change and cancel it on the next. toggleOnTrue and toggleOnFalse schedule it on one change and cancel it on the following one.](../../assets/blog/learn-frc-programming-fast/bovlb-trigger-bindings.png)

*"How trigger bindings work" by BoVLB, from [Best Practices for Command-Based Programming](https://bovlb.github.io/frc-tips/commands/best-practices.html) on [BoVLB's FRC Tips](https://bovlb.github.io/frc-tips/), used under the [GPL-3.0 license](https://github.com/bovlb/frc-tips/blob/main/LICENSE). We added the white background.*

Stuck on any step? Ask on the [YASS Discord](https://discord.gg/yass). We're happy to help.
