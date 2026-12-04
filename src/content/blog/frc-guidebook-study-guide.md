---
title: "For builders and programmers: a study guide to REV's FRC Guidebook"
sortDate: 2026-11-27T23:00:00Z
excerpt: "Builders and programmers alike: REV Robotics' free FRC Guidebook V2.0 teaches how real robots are built, from the first bolt to the last motor. Here's a study guide for every section, and a quiz where a perfect score earns Rivet's certificate."
image: "frc-guidebook-study-guide"
imageAlt: "Rivet, the YASS frog mascot, in his yellow Lead Robot Inspector cap, standing between an orange traffic cone and an open book with a check mark"
---

Every robot that has ever won a match started as a pile of parts and a team that knew how to put them together. REV Robotics wrote down how, in the free **[FRC Guidebook V2.0](https://www.revrobotics.com/content/technical-resources/ION/FRC_Guidebook_V2.0.pdf)**: hardware, structure, motion, drivetrains, mechanisms and motors, in 41 pages.

**This one is for builders and programmers alike.**

- **Builders:** it's the playbook for a robot that stays together. You'll learn why chain jumps, why shafts bind and how to pick the right gear ratio before you cut a single tube.
- **Programmers:** your code drives these mechanisms. Once you know why an arm needs 50:1 and a flywheel needs 1:1, tuning stops being guesswork. Good code can't save a robot that binds, but code written by someone who understands the mechanism makes a good robot great.

The best teams have builders who think about code and programmers who think about mechanisms, maybe even the legendary programmer who can tell a nut from a bolt from a shaft collar without bugging someone from the mechanical team. Reading this together is how that starts.

**It's one of the most important things your team can read this season.** This post walks you through every section, and when you're ready, the quiz is waiting:

**[Take the FRC Guidebook Quiz](/guidebook-quiz)**

Every answer explains why and points to its guidebook page. Score 80% or higher to earn your Guidebook Pro badge, and get a perfect score to earn **Rivet's Certificate of Achievement**, ready to print and hang in your shop.

## Hardware and tools (page 4)

Every robot is held together one bolt at a time. Get this right and your robot survives its first hit.

- **Hardware is sized by diameter and threads per inch.** #10-32 is about 3/16in across with 32 threads per inch. 1/4-20 is 1/4in across with 20.
- **Pick one standard**, like #10-32, and use it across the whole robot.
- **Button head screws** are short and low-profile, for brackets on extrusion. Low heads matter for the rules too: anything sticking out more than 0.25in counts as part of your robot's frame outline (2026 rule R101).

**Nuts:**

- **Regular nuts** are plain all-metal hex nuts. They're quick to spin on, but nothing locks them in place, so a vibrating robot can shake them loose.
- **Nyloc nuts** have a nylon collar at one end that grips the screw's threads, so they resist vibration. That grip means you'll need a wrench to tighten them.

## Structure (pages 5 to 11)

The frame everything else is mounted to. Robots with a weak core structure risk leaving broken parts on the field.

- **Plain stock** gives you the most freedom, but needs precise machining.
- **REV's 3-4-5 brackets** keep every hole of a right triangle on pitch. A 45-45-90 triangle can't.
- **Polycarbonate** doesn't conduct electricity, so it's ideal for mounting electronics. The rules require wiring and electronics to be electrically isolated from the frame (2026 rule R611).
- **Bumpers:** the guidebook says 3/4in plywood is often required. The 2026 rules are more open: any backing at least 4.5in tall works, with at least 2.25in of foam padding (R402). Plywood is still the classic choice.

**Extrusion:**

- **Patterned extrusion** (vendor-agnostic) has a fixed grid of holes. Good for any part of the robot, and great for fast iteration.
- **T-slot extrusion** lets brackets go anywhere and is good for linear motion.
- **MAXTube** (REV-specific) is REV's patterned tube. Its holes are #10 clearance on a **1/2in pitch**. Other brands use their own patterns.

## Transmitting and transforming motion (pages 12 to 18)

This is where a spinning motor becomes a robot that does something. It's also exactly what your code is controlling.

**Torque and speed are inverse.** When one goes up, the other goes down.

**Shafts:**

- **1/2in hex** is the most common shaft in FRC.
- **Rounded hex** has its corners rounded to 13.75mm so it slides into parts easily.
- **D-shafts** rely on set screws, which can fail under high torque. Avoid them.
- **15T spline** is 8mm across, like REV's NEO 2.0 output.

**Chain, belts and gears:**

- **Chain** is best over long distances. #25 and #35 are the common sizes. It should not be tight, but not loose enough to skip.
- **Belts** are smooth and light, but come in fixed sizes. REV's RT25 belts share #25 chain's 1/4in pitch.
- **Gears** are compact and can reverse the direction of rotation.

**Formulas to know:**

- For two same-size sprockets, links of #25 chain (or teeth on one of REV's RT25 belts) = (center-to-center distance x 8) + teeth on one sprocket. For 4in and 24T: (4 x 8) + 24 = **56**.
- Pitch diameter = module x teeth.
- Center-to-center distance = half of one pitch diameter + half of the other.
- Two of REV's ION gears that add up to **80 teeth** sit 2in apart on REV's MAX Pattern.

## Gearboxes (page 19)

The right ratio is the difference between an arm that lifts and an arm that stalls.

- **Stacked ratios multiply.** 4:1 and 5:1 make 20:1.
- **Highest ratio cartridge goes next to the motor**, then the rest in descending order.

**Know the Gearbox Ratios chart.** It's one of the most useful pages in the guidebook, for everyone on the team. Its suggested ratios, for REV's NEO 2.0 with a MAXPlanetary:

- **Intakes and flywheels:** about 1:1 to 5:1. More speed.
- **Drivetrains:** about 4:1 to 13:1.
- **Elevators and arms:** about 10:1 to 100:1 and up. More torque.

A higher ratio means more torque and less speed. Other motors need different ratios, so check their load ratings.

## Supporting, constraining and stopping motion (pages 20 to 22)

Motion you didn't ask for costs accuracy. Builders stop it in metal, programmers stop it in code.

- **Support every shaft at two points.** Best is "captured", with a support on each side of the load.
- **Too many bearings overconstrain** a shaft, so it binds.
- **Spacers and shaft collars** keep gears and sprockets lined up.
- **Hard stops back up your code limits.** They aren't a replacement for them.
- **Ratchets** allow motion in one direction with a pawl and gear.

## Wheels and drivetrains (pages 23 to 28)

The drivetrain is the first thing you build and the thing you'll drive every single match.

- **Live axle:** turns with the wheel and drives it. **Dead axle:** stays still while the wheel spins on bearings.
- **Omni wheels** slide sideways, so a differential drive turns more easily.
- **Mecanum wheels** in an X pattern let the robot strafe, but it's easier to push.
- **Six-wheel differential:** lower the middle wheel to turn with less friction.
- **Swerve** uses a drive motor and a steering motor per module. The absolute encoder on the steering tells your code which way each wheel points, even right after the robot turns on.

## Mechanisms (pages 29 to 38)

The fun part: the parts of the robot that score. Every great mechanism starts with a clear plan.

- **Every mechanism collects, circulates or deposits.** Launching counts as depositing.
- **Before you design, write down the task step by step**, then list your constraints: size, reach, location, game piece.
- **Flywheels slow down when they shoot.** Add mass or use closed loop control to recover.
- **Single flywheel launchers** use a hood. The gap sets the compression.
- **Continuous elevators** extend one stage at a time, for precise heights. **Cascading** elevators move every stage at once.
- **Four bar arms** keep their end parallel, so a game piece stays level. A **virtual four bar** swaps one bar for a chain or belt.
- **Rollers, conveyors and indexers** move game pieces through the robot.

## Actuators (pages 39 and 40)

Motors, servos and pistons are where builders hand the robot to programmers. Know what each one can do.

- **Servos** move to a specific angle.
- **Brushed motors** just need power. **Brushless motors** need a matching motor controller.
- **Workhorse motors** (NEO, NEO Vortex, Kraken X60) are for drivetrains, flywheels and arms. **Racehorse motors** (NEO 550, Minion) are for intakes and tight spaces.
- **Pneumatic cylinders** are either fully extended or fully retracted.

## Check the game manual too

The guidebook teaches how robots are built. The game manual says what's legal, and it changes every season. A few 2026 robot rules that shape everything in this guide:

- **Weight:** 115lb without bumpers and battery, 135lb with bumpers (R103, R408).
- **Size:** a frame outline of 110in or less around, and no taller than 30in (R104, R107).
- **Reaching out:** at most 12in past your frame, over one side at a time (R105, R106).
- **Drive motors:** at most 4 motors that move the robot. Swerve steering motors don't count (R502).
- **Wheels:** no metal, cleats or anything that could damage the carpet (R201).
- **Motors:** only the motors on the legal list, and each one on an approved motor controller (R501, R504).

When the new season's manual comes out, check these numbers again.

## Where YASS fits

Once a mechanism is built, YASS helps you program it:

- **[YAMS](https://yams.yassrobotics.com)** controls arms, elevators and flywheels, with simulation built in, so you can tune the closed loop control the guidebook talks about before the robot is done.
- **[YAMG](https://yamg.yassrobotics.com)** builds a mechanism in your browser and writes the YAMS code for it.
- **[YAGSL](https://yagsl.yassrobotics.com)** runs your swerve drive.

## Test yourself

You've got this. Grab a builder and a programmer, open the guidebook and take the quiz together. Who gets Rivet's certificate first?

**[Take the FRC Guidebook Quiz](/guidebook-quiz)**

Thank you to REV Robotics for writing the guidebook and sharing it with every team.
