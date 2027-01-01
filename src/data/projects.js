import yagslLogo from "../assets/logos/yagsl-logo.png";
import yamsLogo from "../assets/logos/yams-logo.png";
import yamgLogo from "../assets/logos/yamg-logo.png";
import yallLogo from "../assets/logos/yall-logo.png";

export const projects = [
	{
		key: "yagsl",
		name: "YAGSL",
		fullName: "Yet Another Generic Swerve Library",
		description:
			"A plug-and-play swerve drive library. Describe your robot's hardware in a JSON file and YAGSL handles kinematics, odometry, and motor configuration, whether you're wiring up your first swerve chassis or tuning a competition drivetrain.",
		docs: "https://yagsl.yassrobotics.com",
		api: [{ label: "Java API", url: "https://javadocs.yassrobotics.com/yagsl/" }],
		github: "https://github.com/Yet-Another-Software-Suite/YAGSL",
		extra: { label: "Config Generator", url: "https://config.yagsl.com" },
		ledColor: "var(--color-yass-600)",
		logo: yagslLogo,
	},
	{
		key: "yams",
		name: "YAMS",
		fullName: "Yet Another Mechanism System",
		description:
			"A unified interface for elevators, arms, and pivots, with simulation and telemetry built in from the start. Write your mechanism code once and run it the same way on the real robot and in sim for FRC.",
		docs: "https://yams.yassrobotics.com",
		api: [
			{ label: "Java API", url: "https://javadocs.yassrobotics.com/yams/" },
			{ label: "C++ API", url: "https://doxygen.yassrobotics.com/yams/" },
		],
		github: "https://github.com/Yet-Another-Software-Suite/YAMS",
		extra: { label: "Live Tuner", url: "https://tuning.yassrobotics.com" },
		ledColor: "var(--color-sapphire)",
		logo: yamsLogo,
	},
	{
		key: "yall",
		name: "YALL",
		fullName: "Yet Another Localization Library",
		description:
			"One camera API for PhotonVision, Limelight and Synapse, with simulation for all three, so your robot knows where it is on the field. The same code runs on the real robot and in sim.",
		docs: "https://yall.yassrobotics.com",
		github: "https://github.com/Yet-Another-Software-Suite/YALL",
		ledColor: "var(--color-yall)",
		logo: yallLogo,
	},
	{
		key: "yamg",
		name: "YAMG",
		fullName: "Yet Another Mechanism Generator",
		description:
			"A web-based mechanism simulator and code generator. Prototype an arm, elevator, or turret and see how it behaves before you've cut a single piece of metal.",
		github: "https://github.com/Yet-Another-Software-Suite/yamg",
		extra: { label: "Live Tool", url: "https://yamg.yassrobotics.com", primary: true },
		ledColor: "var(--color-yamg)",
		logo: yamgLogo,
	},
	{
		key: "yaps",
		name: "YAPS",
		fullName: "Yet Another Physics Simulator",
		description:
			"A physics simulator for FRC robots in Java. Robots, walls and game pieces push each other on a simulated field, wheels slip and the battery sags, so you can drive your robot before it's built. YAPS is a pre-release, so its API can still change.",
		docs: "https://github.com/Yet-Another-Software-Suite/YAPS/blob/main/docs/documentation/README.md",
		github: "https://github.com/Yet-Another-Software-Suite/YAPS",
		vendordep: {
			version: "0.12.0",
			url: "https://yet-another-software-suite.github.io/YAPS/vendordeps/YAPS.json",
		},
		ledColor: "var(--color-yaps)",
	},
];
