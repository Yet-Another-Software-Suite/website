---
title: "Try Guided Setup, the YAGSL config site's new beta"
sortDate: 2026-12-15T18:00:00Z
topics: ["YAGSL", "Tuning"]
excerpt: "Guided Setup walks you from an empty config to a tuned swerve drive: it builds your robot project, checks each module live while you turn it by hand, records the wheel offsets and tunes your gains. It's open to everyone, stays in beta for the whole 2027-2028 season, and runs 100% offline from your SystemCore."
image: "yagsl-guided-setup-beta"
imageFull: true
imageAlt: "Guided Setup on its Create project step: a swerve widget with four green modules on the left, and the team number, command framework and robot choices on the right"
---

The [YAGSL config site](https://config.yagsl.com) has a new way to set up a swerve drive: **Guided Setup**. Instead of filling in a form and hoping it matches your robot, you go one step at a time. You configure it, deploy it, check it and tune it, with your robot connected the whole time.

Guided Setup is open to everyone. Click **Try the beta** at the top of [config.yagsl.com](https://config.yagsl.com), or go straight to [config.yagsl.com/beta](https://config.yagsl.com/beta).

## It's a beta, all season

Guided Setup stays in beta for the **entire 2027-2028 season**. That means:

- It may have bugs, and a check may pass or fail when it shouldn't.
- It can change at any time as we learn what teams need.
- The config generator and the [Quick Start Guide](https://config.yagsl.com/guide) are still the supported way to set up YAGSL. If something in Guided Setup doesn't look right, trust what you see on the robot, and use the Quick Start Guide.

The first time you open it, you read and accept a short beta disclaimer. It covers robot safety, your data, and the fact that Guided Setup was made with the help of AI tools. SystemCore hardware isn't widely available until late December, so like the rest of YASS, Guided Setup has only been tested in simulation so far.

## How it works

Guided Setup has 17 steps in 4 groups. A bar at the top shows how far along each group is, and the menu on the left jumps back to any step you've reached. Your browser saves your progress, so you can close the page and pick up where you left off.

On the left there's a **swerve widget**: a picture of your robot from above. It stays with you the whole way, and once you're connected it shows what each module is really doing.

### 1. Configure

You answer one part of the config at a time: the module type, each of the four modules, then the gyro. Pick your module, such as an SDS MK4i L2, and the gear ratios, wheel diameter and inversions are filled in for you. The module you're working on is highlighted in the widget, and you can click any module to jump to it.

![Guided Setup's Front left module step: the front left module is circled in the widget, and the drive motor's controller, motor, CAN ID, CAN bus and inversion are on the right](../../assets/blog/yagsl-guided-setup-beta/front-left-module.png)

Already have a config? Upload it on the Start step and check each part instead.

### 2. Create the project

Enter your team number and pick **Commands v2** or **Commands v3**. **Create project** downloads the latest YAGSL example project with your config already in it. Your browser builds the zip, so your config never leaves your computer. Unzip it, open it in WPILib VS Code, put the robot on blocks and deploy.

Then Guided Setup connects to your robot. If the robot program crashes at startup, it walks you through the usual causes, such as a wrong CAN ID.

### 3. Check the robot

This is the part that catches most swerve problems before your robot ever drives. You move the robot **by hand** with it disabled, and Guided Setup reads every motor and encoder as you go.

**Turn each module.** Turn each module 4 full turns counterclockwise. The absolute encoder and the azimuth motor should count up together:

![The front left module turns 4 times in the widget while its absolute encoder and azimuth motor counters both climb to 4 turns, then it passes and the front right module is next](../../assets/blog/yagsl-guided-setup-beta/turn-each-module.gif)

Four turns is enough to check your gear ratio closely. This step also catches:

- an encoder or motor that reads backwards
- the wrong gear ratio
- two modules swapped in the config
- two modules' encoder CAN IDs swapped
- a module that binds partway around

When something's wrong, it says what, and in plain words:

![The front left module turns red: its azimuth motor counted 4 turns but its absolute encoder counted -4. The message says the absolute encoder reads clockwise, invert it, with a button to edit the front left module](../../assets/blog/yagsl-guided-setup-beta/problem-found.png)

Click **Edit** and that module's settings open right under the check, with the problem at the top. Fix it, save, redeploy, and the checks start over with the new config.

![The front left module's settings open under the check, with the message "The absolute encoder reads clockwise. Invert it." above them](../../assets/blog/yagsl-guided-setup-beta/edit-module.png)

**Wheel offsets.** Point every wheel forward with the bevel gears on the left, and click **Record offsets**. Guided Setup reads each absolute encoder and saves its offset into your config.

![The Wheel offsets step: an animation of a robot with its wheels pointing forward, and the recorded reading and offset for each of the four modules, all passed](../../assets/blog/yagsl-guided-setup-beta/wheel-offsets.png)

**Roll each wheel** forward by hand to check each drive motor's direction. **Rotate the robot** a quarter turn counterclockwise to check the gyro.

### 4. Tune

Now the robot moves on its own, so keep it on blocks with every wheel clear.

**Tune the azimuth.** The modules step between 0° and 15°, and a graph shows each module against the setpoint. Raise `p` until it overshoots, then add `d` until it doesn't. Every gain you type goes to the robot right away:

![The azimuth tuning graph: the setpoint steps between 0° and 15° every 2 seconds, and all four modules follow it](../../assets/blog/yagsl-guided-setup-beta/step-response.gif)

Or press **Auto**. It turns every wheel slowly, then quickly, each way, fits a model of your motor, and works out all six gains for you (shown here at 3x speed):

![Auto runs on the demo robot at 3x speed: the graph records each wheel's speed against the voltage, then the gains update, with the old values shown under the new ones](../../assets/blog/yagsl-guided-setup-beta/auto-tune.gif)

**Tune the drive** works the same way: raise feedforward `v` until the speed settles on the setpoint, then add `p`, or press **Auto**.

The **spin test** spins the robot in place on the blocks. Check that every real module matches the widget. If one doesn't, Guided Setup sends you back to the checks.

### Save and finish

Your config now has your measured offsets and tuned gains. Download it as `swerve-config.zip`, or create a fresh project with it. Deploy once more, and Guided Setup checks that the robot came back with the offsets you recorded. It also shows how the project drives: which stick does what on your Xbox controller.

![The Save and finish step: download swerve-config.zip, create a new project, and a table of what each Xbox controller stick and button does](../../assets/blog/yagsl-guided-setup-beta/save-and-finish.png)

## No robot? Try the demo robot

On the Create project step, pick **Demo robot**. It stands in for a real robot, and it comes with a few random hardware faults for you to find. Buttons like **Turn it 4 times** and **Roll it** move it for you. You can turn its faults on and off yourself, too: a backwards encoder, the wrong gear, swapped modules and more. It's a great way to learn what each check catches before you're at the robot.

## 100% offline, on your SystemCore

Guided Setup also comes as a **SystemCore package**, so it runs from the robot itself. It works **100% offline**: the page, the YAGSL example projects and your robot connection all come from the SystemCore. No internet, no school network, no browser settings. That makes it handy at competitions, where the internet is often hard to find.

To install it:

1. Click **Download for SystemCore (.ipk)** at the bottom of any page on [config.yagsl.com](https://config.yagsl.com).
2. Connect to your robot and open [http://robot.local](http://robot.local).
3. Drag the `.ipk` onto the SystemCore web interface.
4. Open the **yagsl-config** tile.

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

Can't see the video? [Watch it on Vimeo](https://vimeo.com/1095497571).

On the robot, Guided Setup connects to the SystemCore it's served from, in any browser. From config.yagsl.com, your browser has to be allowed to reach your robot. In Chrome or Edge, allow **Local network access** when it asks. Safari can't connect to a robot from config.yagsl.com, so use Chrome or Edge, or the SystemCore package.

## Your data stays yours

Guided Setup runs entirely in your browser. It builds your project on your computer and talks straight to your robot over your own network. YASS never receives your config, your robot's readings, your gains or your progress.

## Tell us how it goes

Guided Setup is a beta because we want to hear from you. If a check gets something wrong, a step is confusing, or you see a swerve problem it doesn't catch yet, tell us. We'd especially like to hear from anyone who helps teams with swerve at events.

Ask on the [YASS Discord](https://discord.gg/yass), open an issue on [GitHub](https://github.com/Yet-Another-Software-Suite/yagsl2027_config_generator/issues), or email rivet@yassrobotics.com.
