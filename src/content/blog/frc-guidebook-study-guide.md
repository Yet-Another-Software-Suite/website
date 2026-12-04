---
title: "Study guide: REV's FRC Guidebook, plus a quiz"
sortDate: 2026-11-27T23:00:00Z
excerpt: "REV Robotics posted the FRC Guidebook V2.0, a free 41-page guide to how robots are built. It's one of the best things a new team can read. Here's a study guide for every section, and a quiz to test yourself."
image: "frc-guidebook-study-guide"
imageAlt: "Rivet, the YASS frog mascot, wearing a yellow hard hat, standing between an orange traffic cone and an open book with a check mark"
---

REV Robotics posted the **[FRC Guidebook V2.0](https://www.revrobotics.com/content/technical-resources/ION/FRC_Guidebook_V2.0.pdf)**, a free guide to how FRC robots are built: hardware, structure, motion, drivetrains, mechanisms and motors.

**Read it. It's one of the most important things a new team member can read this season.** Good code can't save a robot that binds, flexes or throws its chain. Programmers who understand the mechanism write better code for it.

This post is a study guide for each section. When you're ready, test yourself:

**[Take the FRC Guidebook Quiz](/guidebook-quiz)**

Every quiz answer explains why and points to the guidebook page it comes from. Try the quick 15-question round, or go for all 47.

## Hardware and tools (page 4)

- **Hardware is sized by diameter and threads per inch.** #10-32 is about 3/16in across with 32 threads per inch. 1/4-20 is 1/4in across with 20.
- **Pick one standard**, like #10-32, and use it across the whole robot.
- **Button head screws** are short and low-profile, for brackets on extrusion.
- **Nyloc nuts** resist vibration. Thread the screw through the flat side first so the nylon collar grips (page 11).

## Structure (pages 5 to 11)

- **Patterned extrusion** has a fixed grid of holes. Great for drivetrains and fast iteration.
- **T-slot extrusion** lets brackets go anywhere and is good for linear motion.
- **Plain stock** gives you the most freedom, but needs precise machining.
- **MAXTube** holes are #10 clearance on a **1/2in pitch**.
- **3-4-5 brackets** keep every hole of a right triangle on pitch. A 45-45-90 triangle can't.
- **Don't over-tighten** a bolt through a tube. It can crush.
- **Polycarbonate** doesn't conduct electricity, so it's ideal for mounting electronics.
- **Bumpers** often need 3/4in plywood.

## Transmitting and transforming motion (pages 12 to 18)

**Torque and speed are inverse.** When one goes up, the other goes down.

**Shafts:**

- **1/2in hex** is the most common shaft in FRC.
- **Rounded hex** has its corners rounded to 13.75mm so it slides into parts easily.
- **D-shafts** rely on set screws, which can fail under high torque. Avoid them.
- **15T spline** is 8mm across, like a NEO 2.0's output.

**Chain, belts and gears:**

- **Chain** is best over long distances. #25 and #35 are the common sizes. It should not be tight, but not loose enough to skip.
- **Belts** are smooth and light, but come in fixed sizes. RT25 belts share #25 chain's 1/4in pitch.
- **Gears** are compact and can reverse the direction of rotation.

**Formulas to know:**

- Links of #25 chain (or teeth on an RT25 belt) = (center-to-center distance x 8) + teeth on one sprocket. For 4in and 24T: (4 x 8) + 24 = **56**.
- Pitch diameter = module x teeth.
- Center-to-center distance = half of one pitch diameter + half of the other.
- Two ION gears that add up to **80 teeth** sit 2in apart on the MAX Pattern.

## Gearboxes (page 19)

- **Stacked ratios multiply.** 4:1 and 5:1 make 20:1.
- **Highest ratio cartridge goes next to the motor**, then the rest in descending order.
- Intakes and flywheels use low ratios, drivetrains a bit more, and elevators and arms the most.

## Supporting, constraining and stopping motion (pages 20 to 22)

- **Support every shaft at two points.** Best is "captured", with a support on each side of the load.
- **Too many bearings overconstrain** a shaft, so it binds.
- **Spacers and shaft collars** keep gears and sprockets lined up.
- **Hard stops back up your code limits.** They aren't a replacement for them.
- **Ratchets** allow motion in one direction with a pawl and gear.

## Wheels and drivetrains (pages 23 to 28)

- **Live axle:** turns with the wheel and drives it. **Dead axle:** stays still while the wheel spins on bearings.
- **Omni wheels** slide sideways, so a differential drive turns more easily.
- **Mecanum wheels** in an X pattern let the robot strafe, but it's easier to push.
- **Six-wheel differential:** lower the middle wheel to turn with less friction.
- **Swerve** uses a drive motor and a steering motor per module. The steering encoder reports the wheel's angle to your code.

## Mechanisms (pages 29 to 38)

- **Every mechanism collects, circulates or deposits.** Launching counts as depositing.
- **Before you design, write down the task step by step**, then list your constraints: size, reach, location, game piece.
- **Flywheels slow down when they shoot.** Add mass or use closed loop control to recover.
- **Single flywheel launchers** use a hood. The gap sets the compression.
- **Continuous elevators** extend one stage at a time, for precise heights. **Cascading** elevators move every stage at once.
- **Four bar arms** keep their end parallel, so a game piece stays level. A **virtual four bar** swaps one bar for a chain or belt.
- **Rollers, conveyors and indexers** move game pieces through the robot.

## Actuators (pages 39 and 40)

- **Servos** move to a specific angle.
- **Brushed motors** just need power. **Brushless motors** need a matching motor controller.
- **Workhorse motors** (NEO, NEO Vortex, Kraken X60) are for drivetrains, flywheels and arms. **Racehorse motors** (NEO 550, Minion) are for intakes and tight spaces.
- **Pneumatic cylinders** are either fully extended or fully retracted.

## Where YASS fits

Once a mechanism is built, YASS helps you program it:

- **[YAMS](https://yams.yassrobotics.com)** controls arms, elevators and flywheels, with simulation built in, so you can tune the closed loop control the guidebook talks about before the robot is done.
- **[YAMG](https://yamg.yassrobotics.com)** builds a mechanism in your browser and writes the YAMS code for it.
- **[YAGSL](https://yagsl.yassrobotics.com)** runs your swerve drive.

## Test yourself

You've got this. Open the guidebook beside you and take the quiz:

**[Take the FRC Guidebook Quiz](/guidebook-quiz)**

Thank you to REV Robotics for writing the guidebook and sharing it with every team.
