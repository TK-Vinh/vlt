"use client";

import { useState, useCallback } from "react";

interface QuizProps {
    onComplete: () => void;
}

interface Question {
    question: string;
    options: { emoji: string; label: string }[];
}

const questions: Question[] = [
    {
        question: "What's the superior late-night snack? 🌙",
        options: [
            { emoji: "🍕", label: "Pizza — always reliable" },
            { emoji: "🍦", label: "Ice cream — sweet dreams" },
            { emoji: "🍜", label: "Instant noodles — the true comfort" },
        ],
    },
    {
        question: "Pick the perfect movie night vibe 🎬",
        options: [
            { emoji: "👻", label: "Horror & Cuddles" },
            { emoji: "😂", label: "Comedy & Laughs" },
            { emoji: "💕", label: "Romance & Happy Tears" },
        ],
    },
    {
        question: "Your ideal weekend together? ☀️",
        options: [
            { emoji: "🏠", label: "Cozy day at home" },
            { emoji: "🏔️", label: "Adventure outside" },
            { emoji: "🍱", label: "Epic food crawl" },
        ],
    },
    {
        question: "The most important quality in a Valentine? 💝",
        options: [
            { emoji: "😄", label: "Makes you laugh until it hurts" },
            { emoji: "🎵", label: "Has impeccable taste in music" },
            { emoji: "🤗", label: "Always there when it matters" },
        ],
    },
];

export default function Quiz({ onComplete }: QuizProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [animClass, setAnimClass] = useState("slideIn");

    const handleSelect = useCallback(
        (_optionIndex: number) => {
            if (isAnimating) return;

            setIsAnimating(true);
            setAnimClass("slideOut");

            setTimeout(() => {
                if (currentIndex < questions.length - 1) {
                    setCurrentIndex((prev) => prev + 1);
                    setAnimClass("slideIn");
                    setIsAnimating(false);
                } else {
                    onComplete();
                }
            }, 400);
        },
        [currentIndex, isAnimating, onComplete]
    );

    const question = questions[currentIndex];

    return (
        <div className="glass-card">
            <h1 className="page-title">Find Your Perfect Valentine 💘</h1>
            <p className="page-subtitle">Answer a few questions and discover your match...</p>

            {/* Progress Dots */}
            <div className="progress-dots">
                {questions.map((_, i) => (
                    <div
                        key={i}
                        className={`progress-dot ${i === currentIndex ? "active" : i < currentIndex ? "completed" : ""
                            }`}
                    />
                ))}
            </div>

            {/* Question */}
            <div
                className="question-container"
                key={currentIndex}
                style={{
                    animation: `${animClass} 0.5s cubic-bezier(0.16, 1, 0.3, 1) both`,
                }}
            >
                <p className="question-text">
                    <span className="question-number">
                        Question {currentIndex + 1} of {questions.length}
                    </span>
                    {question.question}
                </p>

                <div className="options-grid">
                    {question.options.map((option, i) => (
                        <button
                            key={i}
                            className="option-btn"
                            onClick={() => handleSelect(i)}
                            disabled={isAnimating}
                        >
                            <span className="option-emoji">{option.emoji}</span>
                            <span className="option-label">{option.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
