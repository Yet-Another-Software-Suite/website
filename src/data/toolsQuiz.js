// Questions for /tools-quiz, from OSHA's own publications,
// its Machine Guarding eTool and its regulations (29 CFR 1910). Every cited phrase was checked against
// OSHA's text, and each link opens the source at the page it cites. The fields are described on
// QuizQuestion in src/components/Quiz.astro.
// `core` groups ("grinders", "saws"): every quick round asks one grinder and one saw question.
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
				"q": "What can happen if you use a chisel as a screwdriver?",
				"options": [
					"Its tip can break off and fly at you",
					"It works fine, just slower than a screwdriver",
					"It only strips the screw head, nothing worse",
					"It dulls the chisel's edge, but nothing else"
				],
				"answer": 0,
				"explain": "Using the wrong tool is misuse: a chisel's tip can break and fly off, hitting you or someone nearby.",
				"ref": "OSHA 3080, Hand and Power Tools, page 3",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=7",
				"topic": "misuse"
			},
			{
				"q": "A hammer's wooden handle is cracked. What's the danger?",
				"options": [
					"The head can fly off",
					"It may leave dents",
					"It will feel heavier",
					"Nothing, if you hit softly"
				],
				"answer": 0,
				"explain": "If a wooden handle is loose, splintered or cracked, the head of the tool may fly off.",
				"ref": "OSHA 3080, Hand and Power Tools, page 3",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=7"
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
				"q": "A chisel's struck end has mushroomed out. Why does that matter?",
				"options": [
					"It can shatter when hit and throw sharp pieces",
					"It grips the hammer better, so it's actually safer to use",
					"It only matters when cutting very hard steel",
					"It makes the chisel cut a little less deep"
				],
				"answer": 0,
				"explain": "Impact tools with mushroomed heads might shatter on impact, sending sharp fragments flying. Keep them free of mushroomed heads.",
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
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=7"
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
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=8"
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
				"q": "May you take a tool's guard off to see the cut better?",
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
				"q": "What should a portable circular saw's lower blade guard do?",
				"options": [
					"Cover the blade on its own when the saw leaves the cut",
					"Stay up out of the way, so you can see where the blade will cut",
					"Lock open once the cut starts, until you reset it by hand",
					"Nothing: it's only there to protect the blade in storage"
				],
				"answer": 0,
				"explain": "The lower guard must automatically return to the covering position when the tool is withdrawn from the work.",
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
		"name": "Electricity and Cords",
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
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=10"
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
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=10"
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
				"q": "Working in a damp area, what should your tools be plugged into?",
				"options": [
					"A GFCI (ground-fault circuit interrupter)",
					"A surge protector power strip on the floor",
					"A long, heavy-duty outdoor extension cord",
					"Any outlet that has a cover plate on it"
				],
				"answer": 0,
				"explain": "In damp locations, inspect cords and equipment and use a ground-fault circuit interrupter (GFCI).",
				"ref": "OSHA 3294, Electrical Safety QuickCard, page 1",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3294.pdf#page=1"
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
				"topic": "cord-check"
			},
			{
				"q": "May you plug in or unplug a cord with wet hands?",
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
				"q": "How do you ring test a grinding wheel before mounting it?",
				"options": [
					"Tap it gently with a non-metal tool and listen",
					"Spin it on the grinder and listen for rattles",
					"Drop it flat on the floor and listen for cracks",
					"Strike it hard with a steel hammer and listen"
				],
				"answer": 0,
				"explain": "Tap the wheel gently with a light, non-metallic instrument. A good wheel gives a clear metallic tone, or ring.",
				"ref": "OSHA 3080, Hand and Power Tools, page 7",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=11",
				"core": "grinders",
				"topic": "ring-test"
			},
			{
				"q": "A grinding wheel sounds dead, not ringing, when you tap it. What do you do?",
				"options": [
					"Don't use it: it could fly apart",
					"Use it, but only at a slow speed",
					"Use it for light grinding only",
					"Tighten its nut, then use it"
				],
				"answer": 0,
				"explain": "If the wheel sounds cracked or dead, it could fly apart in operation and must not be used.",
				"ref": "OSHA 3080, Hand and Power Tools, page 7",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=11",
				"core": "grinders",
				"topic": "ring-test"
			},
			{
				"q": "Where should you stand when you switch on a grinder?",
				"options": [
					"Out of line with the wheel, never in its plane of rotation",
					"Directly in front of the wheel, so you can watch it closely",
					"Close behind the guard, with your face near the wheel",
					"Anywhere, since wheels only break while you're grinding"
				],
				"answer": 0,
				"explain": "An abrasive wheel may disintegrate or explode during start-up. Let it come up to speed, and never stand in the plane of rotation as it accelerates.",
				"ref": "OSHA 3080, Hand and Power Tools, page 7",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=11",
				"core": "grinders"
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
				"core": "grinders"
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
				"core": "grinders"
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
				"topic": "gaps"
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
				"topic": "gaps"
			},
			{
				"q": "May you adjust a bench grinder's work rest while the wheel is spinning?",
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
				"topic": "gaps"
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
				"core": "grinders"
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
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=43"
			},
			{
				"q": "How should you hold a part on a drill press table?",
				"options": [
					"Clamp it down, never hold it by hand while drilling",
					"Hold it firmly with both hands, wearing gloves for grip",
					"Press it flat with your palm, away from the bit",
					"Let it sit loose, since the bit will hold it in place"
				],
				"answer": 0,
				"explain": "Clamp the material to the drill press bed so it can't spin and hit you. Don't hold the work by hand while drilling.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 42",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=44"
			},
			{
				"q": "When may you change the drilling depth or move the part?",
				"options": [
					"Only once the bit has stopped",
					"Whenever the bit is raised up",
					"Any time, as long as you're quick",
					"Only at the slowest speed setting"
				],
				"answer": 0,
				"explain": "Don't adjust the drill press while the bit is still rotating.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 42",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=44"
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
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=44"
			}
		]
	},
	{
		"name": "Saws",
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
				"core": "saws",
				"topic": "band-saw"
			},
			{
				"q": "Where should a band saw's adjustable blade guard be set?",
				"options": [
					"As close as possible to the part",
					"All the way up, out of the way of the part",
					"Halfway up, the same for every single cut",
					"Removed completely for thick parts"
				],
				"answer": 0,
				"explain": "Set the adjustable guard as close as possible to the stock being cut.",
				"ref": "OSHA Machine Guarding eTool, Band Saws",
				"refUrl": "https://www.osha.gov/etools/machine-guarding/saws/band",
				"core": "saws",
				"topic": "band-saw"
			},
			{
				"q": "When may you reach in for a piece you just cut on the band saw?",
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
				"core": "saws",
				"topic": "band-saw"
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
				"core": "saws"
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
				"core": "saws"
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
				"core": "saws"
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
				"core": "saws"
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
				"core": "saws"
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
				"topic": "air-cleaning"
			},
			{
				"q": "May you blow dust off your clothes with an air gun?",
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
			},
			{
				"q": "What's the main danger of pneumatic (air) tools?",
				"options": [
					"Being hit by an attachment or a fastener",
					"Running out of air in the middle of a job",
					"The air hose getting warm when it's used",
					"The tool getting too cold to hold safely"
				],
				"answer": 0,
				"explain": "The main danger is getting hit by one of the tool's attachments or by a fastener it drives.",
				"ref": "OSHA 3080, Hand and Power Tools, page 8",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=12"
			},
			{
				"q": "How should an air tool be attached to its hose?",
				"options": [
					"Fastened securely, with a clip or wire as backup",
					"Pushed on loosely, so it pops off if the tool ever jams",
					"Held on by hand, so you can let go of it quickly",
					"Taped on, so it's quick and easy to swap tools"
				],
				"answer": 0,
				"explain": "Pneumatic tools must be fastened securely to the hose, with a short wire or positive locking device as an added safeguard.",
				"ref": "OSHA 3080, Hand and Power Tools, page 8",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf#page=12"
			}
		]
	},
	{
		"name": "Guards and Protective Equipment",
		"questions": [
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
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=20"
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
				"refUrl": "https://www.osha.gov/etools/machine-guarding/introduction/hazardous-motions-actions"
			},
			{
				"q": "What is an in-running nip point?",
				"options": [
					"Where two parts turn toward each other, like gears or a belt and pulley",
					"The spot where the cutting edge first touches the part you're cutting into",
					"The point on a cord where it plugs into the tool's handle",
					"The tip of a drill bit as it starts into the material"
				],
				"answer": 0,
				"explain": "In-running nip points, or pinch points, form where two parts move together and at least one rotates, like gears, rollers, belts and pulleys.",
				"ref": "OSHA 3170, Safeguarding Equipment and Protecting Employees from Amputations, page 8",
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3170.pdf#page=10"
			},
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
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3151.pdf#page=12"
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
				"refUrl": "https://www.osha.gov/sites/default/files/publications/OSHA3151.pdf#page=14"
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
			},
			{
				"q": "Who may remove a lock that keeps a machine shut off for repair?",
				"options": [
					"Only the person who put it on",
					"Anyone who needs to use the machine",
					"Any mentor who's in the shop at the time",
					"The next person scheduled to use it"
				],
				"answer": 0,
				"explain": "Each lockout or tagout device is removed by the person who applied it.",
				"ref": "29 CFR 1910.147(e)(3)",
				"refUrl": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147"
			}
		]
	}
];
