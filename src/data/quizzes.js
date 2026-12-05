// The quizzes listed under Quizzes in the top bar and in the footer, in menu order.
export const quizzes = [
	{ href: "/guidebook-quiz", label: "REV FRC Guidebook Quiz" },
	{ href: "/safety-quiz", label: "FIRST Safety Quiz" },
	{ href: "/events-quiz", label: "FRC Events Quiz" },
	{ href: "/tools-quiz", label: "Shop Tools Quiz" },
];

// The quiz acknowledgment at /quiz-acknowledgment. Every quiz page sends readers there until they accept it.
// Change the version when the terms change, so everyone reads and accepts them again.
export const acknowledgment = {
	href: "/quiz-acknowledgment",
	label: "Quiz Acknowledgment",
	storageKey: "quizAcknowledgment",
	version: "2026-12-04b",
};
