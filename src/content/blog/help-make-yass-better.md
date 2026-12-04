---
title: "Help make YASS better"
sortDate: 2026-12-03T23:00:00Z
excerpt: "YAGSL, YAMS, YALL, YAMG, the YAGSL config generator and the YAMS Live Tuner all accept pull requests, and we'd love more people helping: fixing bugs, writing docs, testing on robots and building examples. Here's how to start."
image: "help-make-yass-better"
imageAlt: "Rivet, the YASS frog mascot, standing beside three potted plants: a sprout, a small plant and a little tree, each bigger than the last"
---

> Unless someone like you cares a whole awful lot,
> nothing is going to get better. It's not.
>
> Dr. Seuss, *The Lorax*

YASS was founded by four FRC teams: BroncBotz 3481, Grease Monkeys 457, RoboRaiders 3561 and Camber Robotics 9658. Now more than 500 teams run it on their robots. Every line of the libraries, the tools, their docs and their examples was written by students and mentors who gave up their own time to make FRC programming easier for everyone else.

That's the whole secret: YASS gets better when someone who uses it cares enough to make it better.

**YAGSL, YAMS, YALL, YAMG, the YAGSL config generator and the YAMS Live Tuner all accept pull requests, and we want more people involved.**

You don't need to be an expert. You don't need permission. If something confused you, broke on your robot or could be easier, you're exactly the person who can fix it.

## Ways to help

- **Report a bug.** Open an issue on the project's GitHub. Say what you expected, what happened instead, and which version you're on. A small robot project that shows the problem makes it much faster to fix.
- **Fix the docs.** Every docs site is written in Markdown in its project's repository. If a page confused you, it will confuse the next team too. A typo fix or one clearer sentence is a great first pull request.
- **Test on your robot.** We're building for WPILib 2027 while it's still in alpha. Running YASS on real hardware and telling us what works and what doesn't is one of the most useful things anyone can do.
- **Write an example.** A working robot project that shows how to do one thing well saves every team after you an afternoon.
- **Fix a bug or add a feature.** Pick an open issue, or something that bugged you. Each project's README says how to build and test it.
- **Improve the tools.** [YAMG](https://yamg.yassrobotics.com) writes the code for a mechanism from a form and simulates it in your browser, the [YAGSL config generator](https://config.yagsl.com) builds your swerve drive's config and tunes its modules, and the [YAMS Live Tuner](https://tuning.yassrobotics.com) tunes YAMS mechanisms on your robot from your browser. If a tool was missing your hardware, confused you or could be safer, that's a pull request waiting to happen.
- **Answer a question.** Our [Discord](https://discord.gg/yass) has over 1000 people in it, and plenty of them are stuck on something you've already figured out. Your answer might save someone's build season.

## Where everything lives

| Project | What it does | Repository |
| --- | --- | --- |
| YAGSL | Swerve drive from a config | [YAGSL](https://github.com/Yet-Another-Software-Suite/YAGSL) |
| YAMS | Mechanisms: arms, elevators, turrets and more | [YAMS](https://github.com/Yet-Another-Software-Suite/YAMS) |
| YALL | One camera API for every vision system | [YALL](https://github.com/Yet-Another-Software-Suite/YALL) |
| YAMG | Writes and simulates the code for a mechanism | [yamg](https://github.com/Yet-Another-Software-Suite/yamg) |
| YAGSL config generator | Builds a YAGSL swerve config and tunes its modules | [yagsl2027_config_generator](https://github.com/Yet-Another-Software-Suite/yagsl2027_config_generator) |
| YAMS Live Tuner | Tunes YAMS mechanisms live from the browser | [YAMS-Tuner](https://github.com/Yet-Another-Software-Suite/YAMS-Tuner) |

## Your first pull request

1. **Fork** the repository on GitHub, and make a branch for your change.
2. **Make your change.** Keep it small. One fix per pull request is easier to review, and gets merged sooner.
3. **Open a pull request** that says what you changed and why. Screenshots help for anything you can see.
4. **We'll review it.** We might ask for changes. That's normal, and it isn't a no. Every maintainer here has had a pull request sent back.

Not sure where to start? Ask in the [Discord](https://discord.gg/yass) and we'll help you find something that fits. The best time to start is this offseason, before build season gets busy.

YASS is only as good as the people who care about it. We'd love for one of them to be you.
