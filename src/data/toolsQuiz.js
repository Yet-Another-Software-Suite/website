// Questions for /tools-quiz, from OSHA's own publications,
// its Machine Guarding eTool and its regulations (29 CFR 1910). Every cited phrase was checked against
// OSHA's text, and each link opens the source at the page it cites. The fields are described on
// QuizQuestion in src/components/Quiz.astro.
// `core` group "hands": every quick round asks one question on keeping your hands clear. "grinders" keeps it to one grinder question.
// OSHA writes for employers and employees; these are phrased for students in a shop.
export const quizSections = [
	{
		"name": "Hand Tools",
		"questions": [
			{
				"q": "What should you do before using any tool?",
				"options": [
					"Check it for damage, and don't use it if it's damaged",
					"Oil every moving part on it, even if it already looks fine",
					"Have another student try it out for you first",
					"Run it with nothing in it for a full minute"
				],
				"answer": 0,
				"explain": "OSHA's basic rules: keep tools maintained, use the right tool for the job, check each tool for damage before use, follow the maker's instructions, and wear the right PPE.",
				"ref": "OSHA 3080, Hand and Power Tools, page 1",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=5"
			},
			{
				"q": "According to OSHA, what causes the greatest hazards with hand tools?",
				"options": [
					"Misuse and poor maintenance",
					"Cheap, off-brand tools from the hardware store",
					"Tools that are too heavy for the job",
					"Storing tools in drawers instead of on a wall"
				],
				"answer": 0,
				"explain": "The greatest hazards posed by hand tools come from misuse and improper maintenance.",
				"ref": "OSHA 3080, Hand and Power Tools, page 3",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=7",
				"topic": "misuse"
			},
			{
				"q": "Which is more dangerous to use, a sharp knife or a dull one?",
				"options": [
					"A dull one, so knives must be kept sharp",
					"A sharp one, so it's safer to keep blades a bit dull",
					"They're equally dangerous in any student's hands",
					"A sharp one, unless you're wearing cut gloves"
				],
				"answer": 0,
				"explain": "Knives and scissors must be sharp: dull tools can cause more hazards than sharp ones, because you have to push harder.",
				"ref": "OSHA 3080, Hand and Power Tools, page 3",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=7"
			},
			{
				"q": "A wrench's jaws are sprung, spread apart from wear. What's the danger?",
				"options": [
					"It can slip off the bolt",
					"It can only loosen bolts",
					"It needs more force to turn",
					"It won't fit metric bolts"
				],
				"answer": 0,
				"explain": "If the jaws of a wrench are sprung, the wrench might slip. Don't use it.",
				"ref": "OSHA 3080, Hand and Power Tools, page 3",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=7",
				"image": "/quiz/tools/wrench-sprung.svg",
				"imageAlt": "An open-end wrench on a hex bolt head, with its jaws spread so wide that there are gaps on both sides of the bolt"
			}
		]
	},
	{
		"name": "Hammers",
		"questions": [
			{
				"q": "A hammer's wooden handle is cracked, and the head wobbles. What can happen?",
				"options": [
					"The head can fly off and hit you or someone else",
					"The handle bends a little more on every swing",
					"It hits softer, so nails just take longer to drive",
					"Nothing, as long as you grip it up near the head"
				],
				"answer": 0,
				"explain": "If a wooden handle on a tool like a hammer or an axe is loose, splintered or cracked, the head can fly off and hit the user or someone nearby. Wooden handles must not be splintered. Take the hammer out of use.",
				"ref": "OSHA 3080, Hand and Power Tools, page 3",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=7",
				"topic": "hammer-handle",
				"image": "/quiz/tools/hammer-cracked.svg",
				"imageAlt": "A claw hammer with a wooden handle. The handle has a long crack running along it near the head, and the head has come loose on the handle, tilted with a gap around it."
			},
			{
				"q": "Bob was asked to smash an old desk with a sledgehammer. Why does he need safety glasses?",
				"options": [
					"Hammering sends chips and splinters flying at your eyes",
					"He doesn't: OSHA only asks for glasses on power tools",
					"Only to keep the sweat from running into his eyes",
					"He doesn't, as long as he shuts his eyes tight on every swing"
				],
				"answer": 0,
				"explain": "OSHA lists hammering, along with chipping, grinding, sawing and power tools, as a way for chips to get into your eyes. Bob needs safety glasses. A shirt wouldn't hurt either.",
				"ref": "OSHA 3151, Personal Protective Equipment, page 10",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3151.pdf#page=12",
				"topic": "bob-desk",
				"image": "/quiz/tools/bob-desk.svg",
				"imageAlt": "Bob, in sandals, beach shorts and a headband, with no shirt and no safety glasses, grins as he smashes an old desk in half with a sledgehammer. A drawer is flying off, and splinters are flying, one of them toward his face."
			},
			{
				"q": "Bob is smashing the desk in sandals. What should he have on his feet?",
				"options": [
					"Sturdy shoes that protect his feet from falling pieces",
					"Nothing at all: bare feet give him the best grip on the floor",
					"Sandals are fine, as long as the straps are on tight",
					"Thick wool socks, so splinters can't get between his toes"
				],
				"answer": 0,
				"explain": "Wear protective footwear when heavy objects or tools might fall on your feet, or when nails or sharp pieces could go through ordinary shoes. A sledgehammer and a falling desk are both.",
				"ref": "OSHA 3151, Personal Protective Equipment, page 19",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3151.pdf#page=21",
				"topic": "bob-desk",
				"image": "/quiz/tools/bob-desk.svg",
				"imageAlt": "Bob, in sandals, beach shorts and a headband, with no shirt and no safety glasses, grins as he smashes an old desk in half with a sledgehammer. A drawer is flying off, and splinters are flying, one of them toward his face."
			},
			{
				"q": "Bob has finished off the desk. What should he do about the floor?",
				"options": [
					"Sweep it up, so no one slips near the tools and pieces",
					"Leave the pieces for whoever uses the space after him",
					"Nothing, since the pieces are all too big to slip on",
					"Kick everything under a bench, out of everyone's way"
				],
				"answer": 0,
				"explain": "Keep floors as clean and dry as possible, so no one slips while using, or walking around, dangerous hand tools.",
				"ref": "OSHA 3080, Hand and Power Tools, page 4",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=8",
				"topic": "bob-desk",
				"image": "/quiz/tools/bob-desk.svg",
				"imageAlt": "Bob, in sandals, beach shorts and a headband, with no shirt and no safety glasses, grins as he smashes an old desk in half with a sledgehammer. A drawer is flying off, and splinters are flying, one of them toward his face."
			}
		]
	},
	{
		"name": "Power Tools",
		"questions": [
			{
				"q": "How should you carry a power tool?",
				"options": [
					"By its handle, never by the cord",
					"By the cord, so it hangs safely away from you",
					"By the cord, as long as it's unplugged",
					"By the blade guard, since it balances best"
				],
				"answer": 0,
				"explain": "Never carry a tool by the cord or hose, and never yank the cord to unplug it.",
				"ref": "OSHA 3080, Hand and Power Tools, page 4",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=8",
				"topic": "cord-handling"
			},
			{
				"q": "When should you unplug a power tool?",
				"options": [
					"When not using it, and before changing blades, bits or cutters",
					"Only at the end of the day, once you're completely done with it",
					"Only when it's making a strange noise or it starts to smell hot",
					"Never in the middle of a job, since restarting wears the motor out"
				],
				"answer": 0,
				"explain": "Disconnect tools when not using them, before servicing and cleaning them, and when changing accessories such as blades, bits and cutters.",
				"ref": "OSHA 3080, Hand and Power Tools, page 4",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=8"
			},
			{
				"q": "How should you hold a small part you're about to drill with a hand drill?",
				"options": [
					"In clamps or a vise, so both hands are on the tool",
					"In your free hand, so you can feel right away if it slips",
					"On your knee, so it's at a comfortable height to drill",
					"Pinned under your foot, if it's sitting on the floor"
				],
				"answer": 0,
				"explain": "Secure work with clamps or a vise, freeing both hands to operate the tool.",
				"ref": "OSHA 3080, Hand and Power Tools, page 4",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=8",
				"image": "/quiz/tools/vise-clamp.svg",
				"imageAlt": "Two ways to hold a part. On the left, a bench vise mounted on a bench, gripping a part between its jaws. On the right, a clamp holding a part down to the bench."
			},
			{
				"q": "Why should you keep your finger off the switch while carrying a plugged-in tool?",
				"options": [
					"So it can't start by accident",
					"So the battery doesn't drain",
					"So the switch doesn't wear out",
					"So the motor can cool off"
				],
				"answer": 0,
				"explain": "Avoid accidental starting: don't hold your fingers on the switch while carrying a plugged-in tool.",
				"ref": "OSHA 3080, Hand and Power Tools, page 4",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=8"
			},
			{
				"q": "You find a damaged power tool. What should you do?",
				"options": [
					"Take it out of use and tag it \"Do Not Use\"",
					"Keep using it carefully until someone can fix it",
					"Put it back on the shelf for someone to fix later",
					"Wrap the damage in tape and keep working with it"
				],
				"answer": 0,
				"explain": "Remove all damaged portable electric tools from use and tag them \"Do Not Use.\"",
				"ref": "OSHA 3080, Hand and Power Tools, page 4",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=8"
			},
			{
				"q": "Should you take a tool's guard off to see the cut better?",
				"options": [
					"No, guards must stay on while the tool is used",
					"Yes, as long as you're extra careful with your hands",
					"Yes, for small parts and short cuts only",
					"Only if a mentor is standing right beside you"
				],
				"answer": 0,
				"explain": "Safety guards must never be removed when a tool is being used.",
				"ref": "OSHA 3080, Hand and Power Tools, page 5",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=9"
			},
			{
				"q": "Why do drills and jigsaws have a trigger you have to keep squeezing?",
				"options": [
					"So the tool shuts off when you let go",
					"So the motor can't overheat during long cuts",
					"So you can set the speed exactly where you want it",
					"So the battery lasts longer between charges"
				],
				"answer": 0,
				"explain": "Tools like drills, belt sanders, reciprocating saws and many jigsaws need a constant-pressure switch that shuts off the power when pressure is released.",
				"ref": "OSHA 3080, Hand and Power Tools, page 5",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=9"
			}
		]
	},
	{
		"name": "Electrical Problems",
		"questions": [
			{
				"q": "Why must you never cut the third prong off a plug?",
				"options": [
					"It's the ground that protects you from shock",
					"It's only there to hold the plug firmly in the outlet",
					"It just tells you which way the plug goes in",
					"It's only needed outdoors or in the rain"
				],
				"answer": 0,
				"explain": "Tools need a three-wire cord with a ground, plugged into a grounded outlet, unless they're double insulated. The third prong must never be removed.",
				"ref": "OSHA 3080, Hand and Power Tools, page 6",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=10",
				"image": "/quiz/tools/plug-three-prong.svg",
				"imageAlt": "The face of a three-prong plug: two flat blades, and a round third prong below them, circled in blue"
			},
			{
				"q": "What makes a double-insulated tool safe without a ground prong?",
				"options": [
					"An inner layer of insulation isolates its outer housing",
					"A fuse in the plug cuts power if anything goes wrong",
					"Its metal housing carries any stray current to you safely",
					"It only runs on low voltage from a transformer"
				],
				"answer": 0,
				"explain": "In a double-insulated tool, an internal layer of protective insulation completely isolates the external housing.",
				"ref": "OSHA 3080, Hand and Power Tools, page 6",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=10",
				"image": "/quiz/tools/double-insulated.svg",
				"imageAlt": "A power tool's label showing its ratings and the double-insulated symbol: a small square inside a larger square."
			},
			{
				"q": "Can you use an electric tool in a damp or wet place?",
				"options": [
					"Only if it's approved for wet locations",
					"Yes, if you're wearing rubber gloves",
					"Yes, if the cord is fully off the ground",
					"Yes, as long as you dry it off afterward"
				],
				"answer": 0,
				"explain": "Don't use electric tools in damp or wet locations unless they're approved for it. Store them in a dry place.",
				"ref": "OSHA 3080, Hand and Power Tools, page 7",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=11"
			},
			{
				"q": "You're working in a damp area. Which of these should your tools be plugged into?",
				"options": [
					"A, the ordinary wall outlet",
					"B, the outlet with TEST and RESET buttons",
					"C, the power strip",
					"Any of them, if the cord is dry"
				],
				"answer": 1,
				"explain": "In damp locations, use a ground-fault circuit interrupter (GFCI): the outlet with TEST and RESET buttons. It cuts the power in a fraction of a second if current leaks, like through water or you.",
				"ref": "OSHA 3294, Electrical Safety QuickCard, page 1",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3294.pdf#page=1",
				"keepOrder": true,
				"image": "/quiz/tools/outlets.svg",
				"imageAlt": "Three places to plug in. A is an ordinary wall outlet. B is a wall outlet with TEST and RESET buttons between its two sockets: a GFCI. C is a power strip."
			},
			{
				"q": "What should you check before using an extension cord?",
				"options": [
					"Missing or bent pins, and cuts or crushed spots in its jacket",
					"Only that it's long enough to reach the place you're working",
					"Only the color, so it matches the cords on the other tools",
					"Nothing: extension cords don't wear out the way tools do"
				],
				"answer": 0,
				"explain": "Cords must be visually inspected before use for loose parts, deformed and missing pins, and damage to the outer jacket or insulation, including pinched or crushed spots.",
				"ref": "29 CFR 1910.334(a)(2)(i)",
				"refUrl": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.334",
				"topic": "cord-check",
				"image": "/quiz/tools/cord-parts.svg",
				"imageAlt": "The plug end of an extension cord with its parts labeled: the pins, or prongs, on the plug, and the jacket, the cord's outer covering."
			},
			{
				"q": "You find an extension cord like the one in the picture. What should happen to it?",
				"options": [
					"Take it out of service",
					"Tape the cut and keep using it",
					"Bend the prong back and use it",
					"Use it only for small tools"
				],
				"answer": 0,
				"explain": "Cords with damage like missing or bent pins or a cut jacket must be removed from service, so nobody uses them.",
				"ref": "29 CFR 1910.334(a)(2)(ii)",
				"refUrl": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.334",
				"topic": "cord-check",
				"image": "/quiz/tools/cord-damaged.svg",
				"imageAlt": "The plug end of an extension cord. One of its prongs is bent, and the cord's outer jacket is cut open, showing the colored wires inside."
			},
			{
				"q": "Should you plug in or unplug a cord with wet hands?",
				"options": [
					"No, your hands must be dry",
					"Yes, if the plug is grounded",
					"Yes, if the tool is switched off",
					"Yes, if you're wearing shoes"
				],
				"answer": 0,
				"explain": "Hands may not be wet when plugging and unplugging energized cords and equipment.",
				"ref": "29 CFR 1910.334(a)(5)(i)",
				"refUrl": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.334"
			},
			{
				"q": "How should you unplug a tool?",
				"options": [
					"Pull the plug, never yank the cord",
					"Yank the cord quickly, so it doesn't spark",
					"Pull the cord, as long as the tool is off",
					"Switch off the outlet, then pull the cord"
				],
				"answer": 0,
				"explain": "Never yank the cord or the hose to disconnect it from the receptacle.",
				"ref": "OSHA 3080, Hand and Power Tools, page 4",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=8",
				"topic": "cord-handling"
			}
		]
	},
	{
		"name": "Grinders",
		"questions": [
			{
				"q": "The picture shows a bench grinder from above. Where should you stand when you switch it on?",
				"options": [
					"A, right in front of the wheel, in line with it",
					"B, beside the wheel, out of line with it",
					"C, right behind the wheel, in line with it",
					"Anywhere: wheels only break while grinding"
				],
				"answer": 1,
				"explain": "An abrasive wheel may disintegrate or explode during start-up. Let it come up to speed, and never stand in the plane of rotation, in line with the wheel, as it accelerates.",
				"ref": "OSHA 3080, Hand and Power Tools, page 7",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=11",
				"core": "grinders",
				"keepOrder": true,
				"image": "/quiz/tools/grinder-stance.svg",
				"imageAlt": "A bench grinder seen from above, with its motor in the middle and a wheel at each end. Spot A is directly in front of the right wheel, in line with it. Spot B is in front of the motor, between the wheels. Spot C is directly behind the right wheel, in line with it."
			},
			{
				"q": "How fast may a grinding wheel spin?",
				"options": [
					"Never faster than the speed marked on the wheel",
					"As fast as the grinder's motor can possibly turn it",
					"Up to twice the marked speed, for short periods",
					"Any speed at all, as long as the guard is in place"
				],
				"answer": 0,
				"explain": "The spindle speed must not exceed the maximum operating speed marked on the wheel.",
				"ref": "OSHA 3080, Hand and Power Tools, page 7",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=11",
				"core": "grinders",
				"image": "/quiz/tools/wheel-label.svg",
				"imageAlt": "A grinding wheel with a paper label in its center that gives its size and its maximum speed in RPM."
			},
			{
				"q": "Why should you never clamp a hand-held angle grinder in a vise to use it?",
				"options": [
					"It disables the trigger that stops it when you let go",
					"It makes the wheel spin faster than it's rated for",
					"The vise's jaws can crack the grinder's plastic housing",
					"The cord won't reach the outlet from the vise"
				],
				"answer": 0,
				"explain": "Never disable the pressure switch or control, for example by clamping a hand-held grinder in a vise.",
				"ref": "OSHA fact sheet 3950, Safe Use of Portable and Hand-Held Power Tools, page 2",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3950.pdf#page=2",
				"core": "grinders",
				"image": "/quiz/tools/angle-grinder-vise.svg",
				"imageAlt": "A hand-held angle grinder clamped by its body in a bench vise, with its cutting disc and guard at the top"
			},
			{
				"q": "What's the largest gap allowed between a bench grinder's work rest and its wheel?",
				"options": [
					"1/8 inch",
					"1/2 inch",
					"1/4 inch",
					"1 inch"
				],
				"answer": 0,
				"explain": "Keep the work rest within 1/8 inch of the wheel, so the work can't jam between them and break the wheel.",
				"ref": "29 CFR 1910.215(a)(4)",
				"refUrl": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.215",
				"core": "grinders",
				"topic": "gaps",
				"image": "/quiz/tools/grinder-work-rest.svg",
				"imageAlt": "A bench grinder seen from the side. The gap between the work rest and the wheel is circled in blue"
			},
			{
				"q": "What's the largest gap allowed between a bench grinder's wheel and the tongue guard above it?",
				"options": [
					"1/4 inch",
					"1/8 inch",
					"1/2 inch",
					"1 inch"
				],
				"answer": 0,
				"explain": "The gap between the wheel and the adjustable tongue at the top of the guard must never exceed 1/4 inch, and is readjusted as the wheel wears.",
				"ref": "29 CFR 1910.215(b)(9)",
				"refUrl": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.215",
				"core": "grinders",
				"topic": "gaps",
				"image": "/quiz/tools/grinder-tongue.svg",
				"imageAlt": "A bench grinder seen from the side. The gap between the tongue guard, at the top front of the wheel guard, and the wheel is circled in blue"
			},
			{
				"q": "Should you adjust a bench grinder's work rest while the wheel is spinning?",
				"options": [
					"No, only with the wheel stopped",
					"Yes, as long as you do it slowly",
					"Yes, as long as you have gloves on",
					"Yes, if it's only a small change"
				],
				"answer": 0,
				"explain": "The work rest adjustment shall not be made with the wheel in motion.",
				"ref": "29 CFR 1910.215(a)(4)",
				"refUrl": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.215",
				"core": "grinders",
				"topic": "gaps",
				"image": "/quiz/tools/grinder-parts.svg",
				"imageAlt": "A bench grinder seen from the side, with its parts labeled: the wheel, the guard over the top and back, the tongue guard at the top front, and the work rest in front of the wheel."
			},
			{
				"q": "A saw blade fits on your angle grinder. Can you use it?",
				"options": [
					"No, only accessories the maker designs or recommends",
					"Yes, as long as it fits snugly on the grinder's spindle",
					"Yes, but only for cutting wood, never metal",
					"Yes, if you take the guard off so it clears"
				],
				"answer": 0,
				"explain": "OSHA prohibits accessories the manufacturer didn't design or recommend. A saw blade that fits can still cause loss of control, cuts and amputations.",
				"ref": "OSHA fact sheet 3950, Safe Use of Portable and Hand-Held Power Tools, page 1",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3950.pdf#page=1",
				"core": "grinders",
				"image": "/quiz/tools/angle-grinder-saw-blade.svg",
				"imageAlt": "A hand-held angle grinder seen from the side, with a toothed saw blade mounted on it where a grinding disc would go."
			}
		]
	},
	{
		"name": "Drill Presses",
		"questions": [
			{
				"q": "How do most drill press amputations happen?",
				"options": [
					"Gloves, loose clothes or jewelry get caught in the bit",
					"The bit snaps and flies off toward the operator's hands",
					"The motor overheats and the chuck comes loose",
					"The table drops when its lock isn't tightened"
				],
				"answer": 0,
				"explain": "Amputations typically happen when the operator's gloves, loose clothing or jewelry get entangled in the rotating drill bit.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 41",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=43",
				"image": "/quiz/tools/drill-press-parts.svg",
				"imageAlt": "A drill press with its parts labeled: the belt and pulleys under the top cover, the chuck that holds the bit, the drill bit, the feed handle that lowers the bit, and the table."
			},
			{
				"q": "Which picture shows the right way to hold a part for drilling on a drill press?",
				"options": [
					"A, clamped to the table",
					"B, held down by hand",
					"Both are fine for small parts",
					"Neither: let the bit hold it"
				],
				"answer": 0,
				"explain": "Clamp the material to the drill press bed so it can't spin and hit you. Don't hold the work by hand while drilling.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 42",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=44",
				"keepOrder": true,
				"image": "/quiz/tools/drill-press-hold.svg",
				"imageAlt": "Two drill presses with a wooden part on the table. In A, a clamp holds the part to the table. In B, a hand reaches in from the right and holds the part down, its fingertips close to the bit."
			},
			{
				"q": "When should you change the drilling depth or move the part?",
				"options": [
					"Only once the bit has stopped",
					"Whenever the bit is raised up",
					"Any time, as long as you're quick",
					"Only at the slowest speed setting"
				],
				"answer": 0,
				"explain": "Don't adjust the drill press while the bit is still rotating.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 42",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=44",
				"image": "/quiz/tools/drill-press-parts.svg",
				"imageAlt": "A drill press with its parts labeled: the belt and pulleys under the top cover, the chuck that holds the bit, the drill bit, the feed handle that lowers the bit, and the table."
			},
			{
				"q": "You need to move the belt to change a drill press's speed. What do you do first?",
				"options": [
					"Unplug it, and keep the plug where only you control it",
					"Switch it off, then move the belt while it's still slowing down",
					"Set it to its slowest speed, then move the belt across",
					"Nothing special: the belt cover keeps your fingers safe"
				],
				"answer": 0,
				"explain": "A cord-and-plug drill press doesn't need a lock if it's unplugged and the plug is in the exclusive control of the person working on it.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 42",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=44",
				"image": "/quiz/tools/drill-press-parts.svg",
				"imageAlt": "A drill press with its parts labeled: the belt and pulleys under the top cover, the chuck that holds the bit, the drill bit, the feed handle that lowers the bit, and the table."
			}
		]
	},
	{
		"name": "Band Saws and Jigsaws",
		"questions": [
			{
				"q": "What's the most common cause of band saw injuries?",
				"options": [
					"Touching the blade",
					"The blade snapping",
					"Kickback of the part",
					"Sawdust in the eyes"
				],
				"answer": 0,
				"explain": "Contact with the blade is the most common cause of injury, and a band saw can't be completely guarded.",
				"ref": "OSHA Machine Guarding eTool, Band Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/band",
				"topic": "band-saw",
				"image": "/quiz/tools/band-saw-parts.svg",
				"imageAlt": "A band saw with its parts labeled: the blade, a continuous band that runs around wheels inside the frame; the adjustable upper blade guard; and the table."
			},
			{
				"q": "Which band saw has its blade guard set the right way?",
				"options": [
					"A, with the guard just above the part",
					"B, with the guard raised high",
					"Both: the height doesn't matter",
					"Neither: take the guard off"
				],
				"answer": 0,
				"explain": "Set the adjustable guard as close as possible to the stock being cut, so as little blade as possible is exposed.",
				"ref": "OSHA Machine Guarding eTool, Band Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/band",
				"topic": "band-saw",
				"keepOrder": true,
				"image": "/quiz/tools/band-saw-guard.svg",
				"imageAlt": "Two band saws cutting the same wooden part. In A, the guard is lowered to just above the part. In B, the blade guard is raised high, leaving a long stretch of blade exposed above the part."
			},
			{
				"q": "When should you reach in for a piece you just cut on the band saw?",
				"options": [
					"Only once the blade has stopped",
					"Right away, while the blade is slowing down",
					"As soon as the cut is finished, blade running",
					"Any time, if you reach around the blade"
				],
				"answer": 0,
				"explain": "Don't retrieve material until the blade has stopped.",
				"ref": "OSHA Machine Guarding eTool, Band Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/band",
				"topic": "band-saw",
				"image": "/quiz/tools/band-saw-parts.svg",
				"imageAlt": "A band saw with its parts labeled: the blade, a continuous band that runs around wheels inside the frame; the adjustable upper blade guard; and the table."
			},
			{
				"q": "You need to cut a tight curve. Which blade should you use?",
				"options": [
					"A narrow blade",
					"A wide blade",
					"A dull blade",
					"A coarse blade"
				],
				"answer": 0,
				"explain": "Don't force a wide blade around a small radius; use a narrow blade for sharp turns.",
				"ref": "OSHA Machine Guarding eTool, Hand-Held Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/handheld",
				"image": "/quiz/tools/blade-widths.svg",
				"imageAlt": "A board with a tight curve drawn on it, next to the cross sections of two band saw blades: a wide blade and a narrow blade."
			},
			{
				"q": "Using a jigsaw, where else can the blade cut you?",
				"options": [
					"Below the part you're cutting",
					"Only at the very tip of the blade",
					"Only above the part you're cutting",
					"Nowhere, since it's fully guarded"
				],
				"answer": 0,
				"explain": "Contact with the blade can also happen below the stock being cut.",
				"ref": "OSHA Machine Guarding eTool, Hand-Held Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/handheld",
				"image": "/quiz/tools/jigsaw-parts.svg",
				"imageAlt": "A jigsaw cutting a board that hangs over the edge of a bench, with its parts labeled: the trigger in the handle, the shoe that rests on the board, and the blade."
			},
			{
				"q": "When should a dull saw blade be replaced?",
				"options": [
					"Before it makes the part stick, jam or kick back",
					"Only once it has actually snapped or broken",
					"Only after it starts to smoke while cutting",
					"Only at the end of each season, all at once"
				],
				"answer": 0,
				"explain": "Dull or badly tensioned saws must be removed before they start to make the material stick, jam or kick back.",
				"ref": "29 CFR 1910.213(s)(1)",
				"refUrl": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.213",
				"image": "/quiz/tools/kickback.svg",
				"imageAlt": "A table saw seen from the side. The spinning blade has caught a board and is throwing it back toward the person feeding it: kickback."
			}
		]
	},
	{
		"name": "Compound Miter Saws",
		"questions": [
			{
				"q": "What is a compound miter saw?",
				"options": [
					"A chop saw that can make bevel cuts as well as miter cuts",
					"A table saw with a sliding fence for cutting angles",
					"A band saw that tilts so it can cut compound curves",
					"A hand-held circular saw clamped onto a miter box"
				],
				"answer": 0,
				"explain": "A chop saw is a circular saw on a spring-loaded pivoting arm. Compound miter saws are chop saws that can also make bevel cuts as well as miter cuts.",
				"ref": "OSHA Machine Guarding eTool, Chop Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/chop",
				"image": "/quiz/tools/miter-bevel.svg",
				"imageAlt": "Two boards. On the left, a miter cut: the end is cut at an angle across the board's wide face, seen from above. On the right, a bevel cut: the end is cut at an angle through the board's thickness, seen from the side."
			},
			{
				"q": "How do most serious miter saw injuries happen?",
				"options": [
					"Your hand slips off the part while you push into the blade",
					"The blade breaks apart and flies out of the guard",
					"The saw tips over when the arm is pulled down",
					"The part shoots out the back of the saw"
				],
				"answer": 0,
				"explain": "The operator's hands may slip off the stock while pushing into the blade, causing severe cuts and amputations. Hands too close to the blade cause them too.",
				"ref": "OSHA Machine Guarding eTool, Miter Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/miter",
				"topic": "miter-hands",
				"image": "/quiz/tools/miter-saw-parts.svg",
				"imageAlt": "A compound miter saw seen from the side, with its parts labeled: the handle with its trigger, the blade guard over the blade, the fence the board rests against, and the base."
			},
			{
				"q": "Which picture shows a safe place for your hand while cutting on a miter saw?",
				"options": [
					"A, right next to the blade",
					"B, far from the blade",
					"Both, if you hold the part tight",
					"Neither: hold the part in the air"
				],
				"answer": 1,
				"explain": "Keep your hands at a safe distance from the blade during the cut.",
				"ref": "OSHA Machine Guarding eTool, Miter Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/miter",
				"topic": "miter-hands",
				"keepOrder": true,
				"image": "/quiz/tools/miter-saw-hands.svg",
				"imageAlt": "Two miter saws seen from the front, each cutting a board, with a hand holding the board down. In A, a hand reaches in from the left and its fingertips are right next to the blade. In B, a hand reaches in from the right and holds the far end of the board, well away from the blade."
			},
			{
				"q": "How should you hold the part on a chop or compound miter saw?",
				"options": [
					"Against the fence with one hand, the other hand on the saw's handle",
					"Up off the base with both hands, while a teammate pulls the saw down",
					"Loose on the base, so it can move out of the blade's way",
					"In one hand, held out past the end of the base for a better view"
				],
				"answer": 0,
				"explain": "Clamp the part to the fence with one hand and work the saw with the other: one hand secures the material, and the other stays firmly on the handle.",
				"ref": "OSHA Machine Guarding eTool, Chop Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/chop",
				"image": "/quiz/tools/miter-saw-parts.svg",
				"imageAlt": "A compound miter saw seen from the side, with its parts labeled: the handle with its trigger, the blade guard over the blade, the fence the board rests against, and the base."
			},
			{
				"q": "Which blades should you put on a chop or compound miter saw?",
				"options": [
					"Only the recommended size, rated for the saw's RPM",
					"Any blade that fits on the saw's arbor",
					"Any blade, if the guard still closes",
					"Only blades a little bigger than stock"
				],
				"answer": 0,
				"explain": "Use only blades of the recommended size and RPM rating.",
				"ref": "OSHA Machine Guarding eTool, Chop Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/chop",
				"image": "/quiz/tools/miter-saw-parts.svg",
				"imageAlt": "A compound miter saw seen from the side, with its parts labeled: the handle with its trigger, the blade guard over the blade, the fence the board rests against, and the base."
			},
			{
				"q": "What should you always wear when using a miter saw?",
				"options": [
					"Eye and face protection",
					"Cut-resistant gloves",
					"A long-sleeved apron",
					"Nothing extra at all"
				],
				"answer": 0,
				"explain": "Always wear eye and face protection at a miter saw.",
				"ref": "OSHA Machine Guarding eTool, Miter Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/miter"
			},
			{
				"q": "What should a miter saw's blade guard do?",
				"options": [
					"Adjust itself to the thickness of the material",
					"Stay locked open for the whole cut, so you can see",
					"Lift off completely for parts that are thin",
					"Stay fixed at one height for every cut you make"
				],
				"answer": 0,
				"explain": "The miter saw's guard must automatically adjust itself to the thickness of the material.",
				"ref": "OSHA Machine Guarding eTool, Miter Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/miter",
				"image": "/quiz/tools/miter-saw-parts.svg",
				"imageAlt": "A compound miter saw seen from the side, with its parts labeled: the handle with its trigger, the blade guard over the blade, the fence the board rests against, and the base."
			},
			{
				"q": "A chop saw's guard is slow to come back down. What do you do?",
				"options": [
					"Adjust or repair it right away",
					"Push it down by hand each cut",
					"Keep using it; it still closes",
					"Tape it in the down position"
				],
				"answer": 0,
				"explain": "If a guard seems slow to return to its normal position, adjust or repair it immediately.",
				"ref": "OSHA Machine Guarding eTool, Chop Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/chop",
				"image": "/quiz/tools/miter-saw-parts.svg",
				"imageAlt": "A compound miter saw seen from the side, with its parts labeled: the handle with its trigger, the blade guard over the blade, the fence the board rests against, and the base."
			}
		]
	},
	{
		"name": "Mills",
		"questions": [
			{
				"q": "When should you measure a part that's still clamped on the mill?",
				"options": [
					"Only once the cutter has stopped",
					"While it spins, if you move slowly",
					"Any time the table isn't moving",
					"While it spins, if you wear gloves"
				],
				"answer": 0,
				"explain": "Measuring the part, or loading and unloading it, while the cutter is still rotating is a frequent cause of milling machine amputations.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 43",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=45",
				"topic": "mill-stopped",
				"image": "/quiz/tools/mill-parts.svg",
				"imageAlt": "A milling machine with its parts labeled: the spindle, the cutter at the end of the spindle, the vise that holds the part, the vise handle, and the table."
			},
			{
				"q": "You switch the mill off to swap a part. When is it safe to reach in?",
				"options": [
					"Only once the cutter has completely stopped turning",
					"As soon as the switch is off, since the power is cut",
					"Once the motor sounds quieter than it did before",
					"Right away, as long as you're quick about it"
				],
				"answer": 0,
				"explain": "In one OSHA case, a worker shut a mill off and started replacing parts while the cutter was still moving, and lost three fingers.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 43",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=45",
				"topic": "mill-stopped",
				"image": "/quiz/tools/mill-parts.svg",
				"imageAlt": "A milling machine with its parts labeled: the spindle, the cutter at the end of the spindle, the vise that holds the part, the vise handle, and the table."
			},
			{
				"q": "Should you wear gloves while running the mill?",
				"options": [
					"No, a glove can catch in the cutter and pull your hand in",
					"Yes, to protect your hands from hot chips",
					"Yes, but only tight-fitting leather ones",
					"Only when you're cutting aluminum parts"
				],
				"answer": 0,
				"explain": "Don't wear gloves, jewelry or loose clothing on a mill, and tie long hair back. In one OSHA case, the cutter caught a glove's tip and pulled the hand in.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 44",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=46",
				"image": "/quiz/tools/mill-parts.svg",
				"imageAlt": "A milling machine with its parts labeled: the spindle, the cutter at the end of the spindle, the vise that holds the part, the vise handle, and the table."
			},
			{
				"q": "How should you clear chips from around the mill's cutter?",
				"options": [
					"With the machine stopped, never reaching around a moving cutter",
					"By hand, while the cutter is still spinning, if you're careful",
					"With a rag held lightly against the moving cutter",
					"By reaching around the cutter from behind it, away from the teeth"
				],
				"answer": 0,
				"explain": "Never reach around the cutter to remove chips while the machine is in motion.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 44",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=46",
				"image": "/quiz/tools/mill-parts.svg",
				"imageAlt": "A milling machine with its parts labeled: the spindle, the cutter at the end of the spindle, the vise that holds the part, the vise handle, and the table."
			},
			{
				"q": "You're tightening the mill vise. Which way should your force on the handle go?",
				"options": [
					"Away from the cutter",
					"Toward the cutter",
					"Straight down on it",
					"Either way is fine"
				],
				"answer": 0,
				"explain": "Set up the vise so you push or pull away from the cutter. If your hand slips, it moves away from the cutter, not into it.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 44",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=46",
				"image": "/quiz/tools/mill-parts.svg",
				"imageAlt": "A milling machine with its parts labeled: the spindle, the cutter at the end of the spindle, the vise that holds the part, the vise handle, and the table."
			}
		]
	},
	{
		"name": "Table Saws",
		"questions": [
			{
				"q": "What is kickback on a table saw?",
				"options": [
					"The blade catches the part and throws it back at you",
					"The saw jumping forward off the bench when it starts",
					"The blade bouncing up out of the cut partway through",
					"The motor stalling and restarting partway through a cut"
				],
				"answer": 0,
				"explain": "Kickback happens when the blade catches the stock and throws it back toward the operator. It's more likely when ripping, with a blade at the wrong height, or with a poorly kept blade.",
				"ref": "OSHA Machine Guarding eTool, Table Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/table",
				"topic": "kickback",
				"image": "/quiz/tools/table-saw-parts.svg",
				"imageAlt": "A table saw seen from above, with its parts labeled: the blade, the spreader right behind the blade, the clear blade guard over them, the rip fence, and a push stick pushing a board past the blade."
			},
			{
				"q": "The picture shows a table saw from above, set up to rip a board. Where should you stand?",
				"options": [
					"A, directly behind the blade, in line with it",
					"B, to the side of the blade",
					"Either spot, as long as you hold the board tight",
					"Neither: stand behind the fence"
				],
				"answer": 1,
				"explain": "Stand to the side of the saw blade, out of the path a kicked-back part would take.",
				"ref": "OSHA Machine Guarding eTool, Table Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/table",
				"keepOrder": true,
				"image": "/quiz/tools/table-saw-stance.svg",
				"imageAlt": "A table saw seen from above, with the blade in the middle of the table, a rip fence on the right, and a board against the fence. Spot A is in front of the saw, directly in line with the blade. Spot B is in front of the saw, to the left of the blade."
			},
			{
				"q": "What does a table saw's spreader do?",
				"options": [
					"Keeps the cut open so the part can't pinch the blade",
					"Spreads the sawdust away from the blade and the fence",
					"Holds the part tight against the fence while you push",
					"Widens the cut so a thicker blade can be used"
				],
				"answer": 0,
				"explain": "On a ripsaw, a spreader keeps the material from squeezing the blade and kicking back. Anti-kickback fingers hold the stock down if it does.",
				"ref": "OSHA Machine Guarding eTool, Table Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/table",
				"topic": "kickback",
				"image": "/quiz/tools/table-saw-parts.svg",
				"imageAlt": "A table saw seen from above, with its parts labeled: the blade, the spreader right behind the blade, the clear blade guard over them, the rip fence, and a push stick pushing a board past the blade."
			},
			{
				"q": "How should you feed a small piece past a table saw blade?",
				"options": [
					"With a push stick",
					"With your fingertips",
					"With a scrap of metal",
					"With your palm flat on it"
				],
				"answer": 0,
				"explain": "Use a push stick for small pieces and for pushing stock past the blade, so your hands stay away from it.",
				"ref": "OSHA Machine Guarding eTool, Table Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/table",
				"image": "/quiz/tools/table-saw-parts.svg",
				"imageAlt": "A table saw seen from above, with its parts labeled: the blade, the spreader right behind the blade, the clear blade guard over them, the rip fence, and a push stick pushing a board past the blade."
			},
			{
				"q": "You switch off the table saw. What do you do until the blade stops?",
				"options": [
					"Stay at the saw until the blade stops turning",
					"Walk away, since it stops on its own",
					"Reach in and clear the scraps right away",
					"Slow the blade down with a piece of wood"
				],
				"answer": 0,
				"explain": "A blade coasts after the power is cut. Unless the saw has a brake, stay at the saw until the blade stops.",
				"ref": "OSHA Machine Guarding eTool, Table Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/table"
			},
			{
				"q": "What should a table saw's blade guard do?",
				"options": [
					"Adjust to the part's thickness and stay touching it",
					"Stay raised high so you can watch the blade",
					"Come off for thin parts, so they slide under",
					"Lock at one height for every cut you make"
				],
				"answer": 0,
				"explain": "The guard over the blade must adjust to the thickness of the material being cut and remain in contact with it.",
				"ref": "OSHA Machine Guarding eTool, Table Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/table",
				"image": "/quiz/tools/table-saw-parts.svg",
				"imageAlt": "A table saw seen from above, with its parts labeled: the blade, the spreader right behind the blade, the clear blade guard over them, the rip fence, and a push stick pushing a board past the blade."
			},
			{
				"q": "Which kind of cut is kickback more likely on?",
				"options": [
					"Ripping, along the length of the board",
					"Crosscutting, across the board",
					"Both are exactly as likely",
					"Neither, with a sharp blade"
				],
				"answer": 0,
				"explain": "Kickbacks are more likely when ripping than when crosscutting. Guide the wood parallel to the rip fence.",
				"ref": "OSHA Machine Guarding eTool, Table Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/table",
				"topic": "kickback",
				"image": "/quiz/tools/rip-crosscut.svg",
				"imageAlt": "A board with its wood grain running along its length. A rip cut runs along the length, with the grain. A crosscut runs across the board, across the grain."
			}
		]
	},
	{
		"name": "Tie-Downs and Travel",
		"questions": [
			{
				"q": "Bob loaded the robot's cart into the box truck. What did he forget?",
				"options": [
					"To chock or lock the wheels, and strap the cart down",
					"To leave the cart's brakes off so it can settle in",
					"To turn the robot on so it can hold itself still",
					"Nothing: the truck's walls will stop the cart for him"
				],
				"answer": 0,
				"explain": "Cargo that can roll must be held by chocks, wedges or a cradle that can't come loose on the road, and tied down. These federal rules are written for commercial trucks, but they're the right standard for any truck carrying your robot.",
				"ref": "49 CFR 393.106, FMCSA cargo securement rules",
				"refUrl": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.106",
				"topic": "box-truck",
				"image": "/quiz/tools/bob-box-truck.svg",
				"imageAlt": "A box truck cut away to show its cargo area. The robot's cart has no chocks and nothing holding it: it has rolled forward and slammed into the front wall. Boxes have tumbled across the floor, and an unused strap hangs on the wall. Bob stands at the open back door giving a thumbs up."
			},
			{
				"q": "How should boxes be packed in a box truck so they can't shift?",
				"options": [
					"Tight against the walls and each other, or tied down",
					"With gaps between them, so air can flow all around them",
					"Loosely, so they slide around instead of breaking",
					"Stacked as high as they'll go, down the middle"
				],
				"answer": 0,
				"explain": "In a truck with strong walls, cargo counts as secured when each piece is touching, or very close to, a wall or other cargo, so it can't shift or tip. Otherwise, tie it down.",
				"ref": "49 CFR 393.102, FMCSA cargo securement rules",
				"refUrl": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.102",
				"topic": "box-truck",
				"image": "/quiz/tools/bob-box-truck.svg",
				"imageAlt": "A box truck cut away to show its cargo area. The robot's cart has no chocks and nothing holding it: it has rolled forward and slammed into the front wall. Boxes have tumbled across the floor, and an unused strap hangs on the wall. Bob stands at the open back door giving a thumbs up."
			},
			{
				"q": "A ratchet strap's webbing is cut partway through. Can you still use it?",
				"options": [
					"No, damaged tie-downs must not be used",
					"Yes, if the cut side faces away from the load",
					"Yes, as long as it holds when you tug on it",
					"Yes, for light loads that weigh under 100 lb"
				],
				"answer": 0,
				"explain": "Tie-downs must be in working order, with no cuts or other damage that weakens them. Replace a damaged strap.",
				"ref": "49 CFR 393.104, FMCSA cargo securement rules",
				"refUrl": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.104",
				"topic": "strap-damage",
				"image": "/quiz/tools/ratchet-strap.svg",
				"imageAlt": "A ratchet strap with its parts labeled: a hook at each end, the webbing (the flat woven strap), the ratchet that tightens it, and a label sewn onto the webbing that reads WLL 1,500 lb, its working load limit."
			},
			{
				"q": "Bob's strap was too long, so he tied a knot in it. Is that OK?",
				"options": [
					"No, tie-downs must never have knots in them",
					"Yes, a knot makes the strap stronger there",
					"Yes, as long as the knot is pulled really tight",
					"Yes, if he tapes the knot so it can't slip"
				],
				"answer": 0,
				"explain": "Tie-downs and securing devices must not contain knots: a knot weakens the strap. Roll up or tie off the extra tail instead, without knotting the part that holds the load.",
				"ref": "49 CFR 393.104, FMCSA cargo securement rules",
				"refUrl": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.104",
				"topic": "strap-damage",
				"image": "/quiz/tools/bob-knot.svg",
				"imageAlt": "Bob gives a thumbs up next to a crate on a truck floor. The yellow strap over the crate was too long, so he tied a big knot in it."
			},
			{
				"q": "A strap's label says 1,500 lb, but it hooks to an anchor rated for 500 lb. What's its working load limit?",
				"options": [
					"500 lb, because it's only as strong as its weakest part",
					"1,500 lb, the number that's printed on the strap's own label",
					"2,000 lb, the strap and the anchor added together",
					"1,000 lb, halfway between the two different ratings"
				],
				"answer": 0,
				"explain": "A tie-down's working load limit is the lowest limit of any of its parts, including the ratchet, or of the anchor points it's hooked to, whichever is less.",
				"ref": "49 CFR 393.108, FMCSA cargo securement rules",
				"refUrl": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-393/subpart-I/section-393.108",
				"image": "/quiz/tools/ratchet-strap.svg",
				"imageAlt": "A ratchet strap with its parts labeled: a hook at each end, the webbing (the flat woven strap), the ratchet that tightens it, and a label sewn onto the webbing that reads WLL 1,500 lb, its working load limit."
			},
			{
				"q": "Bob is hauling the pit gear to the event in a pickup. What should he have done?",
				"options": [
					"Laid tall items flat and strapped everything down",
					"Stacked it higher, so the whole load packs tighter",
					"Driven faster, so he'd get there before it falls",
					"Left the tarp loose, so the wind can't grab it"
				],
				"answer": 0,
				"explain": "Lay tall items flat, and securely fasten all large items directly to the vehicle, including tarps and covers. Nothing you're hauling should be able to slide, shift or fall out.",
				"ref": "Washington State Department of Ecology, Tips for Securing Loads",
				"refUrl": "https://ecology.wa.gov/getattachment/1f183805-c3ab-4d73-850b-332769960b3a/TipsForSecuringLoads-TextOnly.pdf",
				"topic": "pickup",
				"image": "/quiz/tools/bob-pickup.svg",
				"imageAlt": "A pickup truck driving down the road with boxes stacked far above the cab, a loose tarp flapping off the back like a flag, and a box flying off the back. Bob is driving, waving out of the window."
			},
			{
				"q": "How should a tarp over a pickup's load be fastened?",
				"options": [
					"Tightly to the truck, at every one of its corners",
					"By just one corner, so it can flap out of the way of the load",
					"It doesn't need to be: the load holds it down",
					"With one bungee cord across the very middle"
				],
				"answer": 0,
				"explain": "Use tarps or nets for loose material, and fasten covers tightly at all corners. A loose tarp can blow off and become road debris itself.",
				"ref": "Texas Department of Insurance, Cargo Securement safety tips",
				"refUrl": "https://tdi.texas.gov/tips/safety/cargo-securement.html",
				"topic": "pickup",
				"image": "/quiz/tools/bob-pickup.svg",
				"imageAlt": "A pickup truck driving down the road with boxes stacked far above the cab, a loose tarp flapping off the back like a flag, and a box flying off the back. Bob is driving, waving out of the window."
			},
			{
				"q": "Driving to the event, you hear whipping or rattling from your load. What should you do?",
				"options": [
					"Stop and check your cargo",
					"Turn the radio up louder",
					"Speed up to get there sooner",
					"Keep going, it's only wind"
				],
				"answer": 0,
				"explain": "If you hear whipping or rattling sounds while driving, stop and check your cargo.",
				"ref": "Washington State Department of Ecology, Tips for Securing Loads",
				"refUrl": "https://ecology.wa.gov/getattachment/1f183805-c3ab-4d73-850b-332769960b3a/TipsForSecuringLoads-TextOnly.pdf",
				"topic": "recheck"
			},
			{
				"q": "On a long drive to an event, when should you re-check your tie-downs?",
				"options": [
					"After the first few miles, then regularly",
					"Only when you get to the event",
					"Only if something actually falls off the truck",
					"Never, once they're tight they stay tight"
				],
				"answer": 0,
				"explain": "Straps loosen as the load settles. Re-inspect the cargo after driving the first few miles, and regularly on long hauls.",
				"ref": "Texas Department of Insurance, Cargo Securement safety tips",
				"refUrl": "https://tdi.texas.gov/tips/safety/cargo-securement.html",
				"topic": "recheck"
			},
			{
				"q": "Bob tossed the spare robot batteries into his trunk with the tools. What can happen?",
				"options": [
					"A terminal can touch metal and short circuit",
					"The bumps in the road slowly drain all of their charge",
					"The cold trunk ruins the batteries for good",
					"Nothing: robot batteries are sealed and safe"
				],
				"answer": 0,
				"explain": "Take special care with spare batteries in transport: loose batteries, or their terminals, can touch metal items and short circuit. Pack them so they can't move or touch tools.",
				"ref": "FIRST Safety Manual, Rev. Sep. 2026, page 8",
				"refUrl": "https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf#page=8",
				"image": "/quiz/tools/bob-car-batteries.svg",
				"imageAlt": "A car cut away to show its trunk. Two spare robot batteries tumble around loose with a wrench, and a spark flies where a battery's terminal touches the wrench. Bob is driving and whistling."
			}
		]
	},
	{
		"name": "Lifting",
		"questions": [
			{
				"q": "What did Bob do wrong?",
				"options": [
					"He bent at the waist and lifted with his back",
					"He lifted it too slowly, so it got heavier and heavier",
					"He should've held it farther from his body",
					"He forgot to twist around toward the cart"
				],
				"answer": 0,
				"explain": "Lift with your legs, keeping your back straight. Bend your knees, get a good handhold and keep the robot close. Bob bent over with straight legs and a rounded back, and his back paid for it.",
				"ref": "FIRST Safety Manual, Rev. Sep. 2026, page 13",
				"refUrl": "https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf#page=13",
				"topic": "lift-back",
				"image": "/quiz/tools/lift-wrong.svg",
				"imageAlt": "Bob, alone, bends over at the waist with his legs straight and his back rounded to lift a heavy robot off the floor. A red lightning bolt flashes at his lower back, and he says OW."
			},
			{
				"q": "Bob and a teammate are lifting the robot. What are they doing right?",
				"options": [
					"Knees bent, backs straight, robot held close",
					"Lifting fast, to get it over with quickly",
					"Holding it out at arm's length, for balance",
					"Each lifting whenever they're personally ready"
				],
				"answer": 0,
				"explain": "Bend your knees, keep your back straight, and keep the robot close to your body. Two people are preferred, and they lift at the same time.",
				"ref": "FIRST Safety Manual, Rev. Sep. 2026, page 13",
				"refUrl": "https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf#page=13",
				"topic": "lift-back",
				"image": "/quiz/tools/lift-right.svg",
				"imageAlt": "Bob and a teammate lift a robot together, one on each side, counting 1, 2, 3, lift. Both have their knees bent and their backs straight, and they hold the robot close between them."
			},
			{
				"q": "Bob is showing off by holding the robot up over his head. What's wrong with that?",
				"options": [
					"It's far from his body, and it can fall on him",
					"Nothing, as long as he doesn't walk while holding it",
					"He should hold it with one hand, to keep the other free",
					"He should've turned the robot on, so it feels lighter"
				],
				"answer": 0,
				"explain": "Keep the robot close to your body when you lift it, and lift with a partner: two people are preferred. Over your head, the robot is as far from your body as it can get, and if it slips, it lands on you. Bob, please put it down.",
				"ref": "FIRST Safety Manual, Rev. Sep. 2026, page 13",
				"refUrl": "https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf#page=13",
				"topic": "lift-overhead",
				"image": "/quiz/tools/lift-overhead.svg",
				"imageAlt": "Bob holds the whole robot up over his head with his arms straight up, grinning and saying TA-DA. The robot tilts and wobbles, his knees shake, and he's sweating.",
				"imageNote": "Inspired by a real-world act of stupidity at the 2025 Manor district event."
			},
			{
				"q": "How many people should lift a competition robot?",
				"options": [
					"Two, which is preferred",
					"One, so no one trips",
					"Four, one for each corner",
					"As many as can fit"
				],
				"answer": 0,
				"explain": "Before lifting, make sure there are enough people to lift safely. Two people are preferred.",
				"ref": "FIRST Safety Manual, Rev. Sep. 2026, page 13",
				"refUrl": "https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf#page=13",
				"topic": "lift-people",
				"image": "/quiz/tools/lift-right.svg",
				"imageAlt": "Bob and a teammate lift a robot together, one on each side, counting 1, 2, 3, lift. Both have their knees bent and their backs straight, and they hold the robot close between them."
			},
			{
				"q": "You're carrying the robot and need to turn toward the cart. How should you turn?",
				"options": [
					"Move your feet to turn your whole body",
					"Twist at the waist and keep your feet set",
					"Swing the robot around with your arms",
					"Turn your head first, and your back will follow"
				],
				"answer": 0,
				"explain": "Don't twist your body: use your feet to turn your entire frame.",
				"ref": "FIRST Safety Manual, Rev. Sep. 2026, page 13",
				"refUrl": "https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf#page=13"
			},
			{
				"q": "Before you lift the robot, what should you check on it?",
				"options": [
					"That all its parts are secured, so nothing can fall",
					"That the battery is fully charged for the next match",
					"That the bumpers show the right alliance color",
					"That the code on it is the newest version"
				],
				"answer": 0,
				"explain": "Make sure the robot is safe to move: are all parts secured, so an arm won't fall and hit someone? Is anyone still working on it? Are there enough people?",
				"ref": "FIRST Safety Manual, Rev. Sep. 2026, page 13",
				"refUrl": "https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf#page=13"
			},
			{
				"q": "Who should start the lift?",
				"options": [
					"One person who coordinates, so everyone lifts together",
					"Whoever is the strongest, as soon as they're ready to go",
					"Everyone on their own, whenever they each feel ready",
					"The person with the best grip on the robot, alone"
				],
				"answer": 0,
				"explain": "Appoint someone to coordinate the lift, so everyone is ready and lifts at the same time.",
				"ref": "FIRST Safety Manual, Rev. Sep. 2026, page 13",
				"refUrl": "https://www.firstinspires.org/hubfs/web/program/all/safety-manual.pdf#page=13",
				"topic": "lift-people"
			}
		]
	},
	{
		"name": "Water and Heat",
		"questions": [
			{
				"q": "You're working hard in a hot shop or pit. How much water should you drink?",
				"options": [
					"About a cup every 15 to 20 minutes",
					"Only once you start to feel really thirsty",
					"One big bottle at lunch, then one at dinner",
					"An energy drink instead, for the caffeine"
				],
				"answer": 0,
				"explain": "For moderate work in the heat, NIOSH says to drink 1 cup (8 oz.) of water every 15 to 20 minutes, and to avoid alcohol and drinks with high caffeine or sugar, like energy drinks. Don't overdo it either: no more than 6 cups an hour.",
				"ref": "CDC NIOSH, Heat Stress: Workplace Recommendations",
				"refUrl": "https://www.cdc.gov/niosh/heat-stress/recommendations/index.html"
			}
		]
	},
	{
		"name": "Compressed Air",
		"questions": [
			{
				"q": "Compressed air used for cleaning must be below what pressure?",
				"options": [
					"30 psi, with chip guarding and safety glasses",
					"60 psi, with chip guarding and safety glasses",
					"90 psi, as long as you aim away from people",
					"120 psi, as long as you wear hearing protection"
				],
				"answer": 0,
				"explain": "Compressed air may be used for cleaning only below 30 psi, and only with effective chip guarding and PPE.",
				"ref": "29 CFR 1910.242(b)",
				"refUrl": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.242",
				"topic": "air-cleaning",
				"image": "/quiz/tools/air-chip-guard.svg",
				"imageAlt": "An air blow gun with its nozzle fitted with a chip guard, a round shield that stops chips from flying back at you, and its trigger."
			},
			{
				"q": "Should you blow dust off your clothes with an air gun?",
				"options": [
					"No, never point an air gun at anyone, yourself included",
					"Yes, as long as the pressure is turned down low enough",
					"Yes, but only on your clothes, never on your skin",
					"Yes, as long as your safety glasses are on first"
				],
				"answer": 0,
				"explain": "Compressed air guns should never be pointed at anyone, and should never be dead-ended against yourself or anyone else.",
				"ref": "OSHA 3080, Hand and Power Tools, page 9",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=13",
				"topic": "air-cleaning"
			}
		]
	},
	{
		"name": "Eye and Ear Protection",
		"questions": [
			{
				"q": "Do your everyday prescription glasses protect your eyes in the shop?",
				"options": [
					"No, wear prescription safety glasses or goggles over them",
					"Yes, any glasses with real glass lenses are strong enough for the shop",
					"Yes, as long as the frames are made of metal",
					"Yes, for everything except grinding and cutting"
				],
				"answer": 0,
				"explain": "Ordinary prescription lenses won't provide adequate protection. Use safety eyewear made to your prescription, or eyewear that fits over your glasses.",
				"ref": "OSHA 3151, Personal Protective Equipment, page 10",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3151.pdf#page=12",
				"image": "/quiz/tools/glasses.svg",
				"imageAlt": "Two pairs of glasses. On the left, everyday prescription glasses with thin frames and no side protection. On the right, safety glasses with side shields and Z87 marked on the frame."
			},
			{
				"q": "You're grinding with a face shield. Is the shield enough on its own?",
				"options": [
					"No, wear safety glasses or goggles under it",
					"Yes, since it covers your whole face from forehead to chin",
					"Yes, as long as it's a clear shield, not a tinted one",
					"Yes, for short grinding jobs under a minute"
				],
				"answer": 0,
				"explain": "Face shields don't provide adequate protection against impact hazards on their own; wear them with goggles or safety glasses.",
				"ref": "OSHA 3151, Personal Protective Equipment, page 12",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3151.pdf#page=14",
				"image": "/quiz/tools/face-shield.svg",
				"imageAlt": "A face shield: a clear plastic visor hanging from a headband, covering the face from the forehead to below the chin."
			},
			{
				"q": "The louder a noise is, the...",
				"options": [
					"Less time you can be around it before it harms your hearing",
					"More time you can be around it, since your ears adjust",
					"Less it matters, since you'll notice and step away",
					"More hearing protection it takes for the same length of time"
				],
				"answer": 0,
				"explain": "The louder the noise, the shorter the safe exposure time: 90 dB is allowed for 8 hours, but 115 dB for a quarter hour or less.",
				"ref": "OSHA 3151, Personal Protective Equipment, page 31",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3151.pdf#page=33"
			}
		]
	},
	{
		"name": "Pinch Points and Keeping Your Hands Clear",
		"questions": [
			{
				"q": "The belt in the picture moves to the right along the top. Which spot is an in-running nip point?",
				"options": [
					"A, where the belt runs onto the pulley",
					"B, the middle of the belt's top run",
					"C, the outer edge of the left pulley",
					"None: belts and pulleys are safe"
				],
				"answer": 0,
				"explain": "In-running nip points, or pinch points, form where two parts move together and at least one rotates, like a belt running onto a pulley. Robots have them too, so keep fingers clear of moving belts.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 8",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=10",
				"keepOrder": true,
				"image": "/quiz/tools/nip-point.svg",
				"imageAlt": "A belt running around two pulleys. Arrows show the belt moving right along the top. Spot A is where the top of the belt runs onto the right pulley. Spot B is the middle of the top run of belt. Spot C is on the outer edge of the left pulley, away from the belt.",
				"core": "hands"
			},
			{
				"q": "Can a smooth, slowly spinning shaft be dangerous?",
				"options": [
					"Yes, it can grab hair and clothing",
					"No, only parts with teeth can hurt",
					"No, unless it spins very fast",
					"Only if it has a key or setscrew"
				],
				"answer": 0,
				"explain": "Even smooth, slowly rotating shafts can grip hair and clothing.",
				"ref": "OSHA Machine Guarding eTool, Hazardous Motions",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/introduction/hazardous-motions-actions",
				"core": "hands",
				"image": "/quiz/tools/spinning-shaft.svg",
				"imageAlt": "A machine with a smooth, round shaft sticking out of it, spinning, shown by curved arrows around the shaft."
			},
			{
				"q": "Does an emergency stop button count as a machine guard?",
				"options": [
					"No, it doesn't detect or prevent contact",
					"Yes, it's the best guard a machine can have",
					"Yes, if it's red and easy to reach",
					"Yes, if it's within an arm's length"
				],
				"answer": 0,
				"explain": "Emergency stops are not machine safeguarding: they neither detect nor prevent exposure to the hazard.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 18",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=20",
				"core": "hands",
				"image": "/quiz/tools/emergency-stop.svg",
				"imageAlt": "A machine's control panel with a green start button and a big red mushroom-shaped emergency stop button on a yellow background."
			},
			{
				"q": "You switch off a bench grinder. How should the wheel stop?",
				"options": [
					"Let it coast to a stop on its own",
					"Press a scrap of steel against it to slow it",
					"Grab its edge with a rag to stop it faster",
					"Push the work rest up against the wheel"
				],
				"answer": 0,
				"explain": "Trying to stop a rotating wheel by hand causes amputations. In one OSHA case, a worker tried to stop a wheel with scrap steel, slipped, and lost a fingertip.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 45",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=47",
				"core": "hands",
				"image": "/quiz/tools/grinder-parts.svg",
				"imageAlt": "A bench grinder seen from the side, with its parts labeled: the wheel, the guard over the top and back, the tongue guard at the top front, and the work rest in front of the wheel."
			},
			{
				"q": "A machine won't run with its cover open, because of a safety switch. Should you bypass it to clean the machine while it runs?",
				"options": [
					"No, bypassing it to clean a running machine causes amputations",
					"Yes, if you only clean the parts that are far from the blade",
					"Yes, as long as you switch the bypass off again right after",
					"Yes, if a teammate stands at the off switch the whole time"
				],
				"answer": 0,
				"explain": "Bypassing a machine's safety switch to clean it while it's running is a common cause of amputations, on grinders and mills alike.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 45",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=47",
				"core": "hands",
				"image": "/quiz/tools/interlock-switch.svg",
				"imageAlt": "A machine with its hinged cover open. A small safety switch on the frame, where the cover closes, is labeled: the machine won't run unless the cover presses it."
			},
			{
				"q": "A machine jams. You switch it off and take the guard off to clear it. When can you reach in?",
				"options": [
					"Only once the blades have completely stopped",
					"Right away, since the power is already off",
					"Once the motor's sound starts to fade",
					"As soon as the guard is off and out of the way"
				],
				"answer": 0,
				"explain": "Reaching into the danger area before the blades stop turning is a frequent cause of amputations.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 45",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=47",
				"core": "hands"
			},
			{
				"q": "A teammate is using a power tool. Where should everyone else be?",
				"options": [
					"At a safe distance from the work area",
					"Right beside them, to help hold the part",
					"Close behind them, to watch and learn",
					"Anywhere, as long as they're wearing glasses"
				],
				"answer": 0,
				"explain": "Keep everyone not involved with the work at a safe distance from the work area.",
				"ref": "OSHA 3080, Hand and Power Tools, page 4",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=8",
				"core": "hands"
			}
		]
	}
];
