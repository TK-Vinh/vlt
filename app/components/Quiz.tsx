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
        question: "Đồ ăn khuya tuyệt nhất là gì? 🌙",
        options: [
            { emoji: "🍕", label: "Pizza" },
            { emoji: "🍦", label: "Kem" },
            { emoji: "🍜", label: "Mì cay" },
        ],
    },
    {
        question: "Loại phim ta hay coi? 🎬",
        options: [
            { emoji: "👻", label: "Kinh dị" },
            { emoji: "😂", label: "Hài hước" },
            { emoji: "💕", label: "Lãng mạn & Drama" },
        ],
    },
    {
        question: "Cuối tuần lý tưởng bên nhau? ☀️",
        options: [
            { emoji: "🏠", label: "Ở nhà chill" },
            { emoji: "🏔️", label: "Đi khắp phố phường" },
            { emoji: "🍱", label: "Đi tìm chỗ đớp" },
        ],
    },
    {
        question: "Phẩm chất quan trọng nhất của nửa kia? 💝",
        options: [
            { emoji: "😄", label: "Làm em cười đến híp mắt" },
            { emoji: "🎵", label: "Gu nhạc hợp gu" },
            { emoji: "🤗", label: "Luôn ở bên em khi cần" },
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
            <h1 className="page-title">Tìm Nửa Kia Hoàn Hảo 💘</h1>
            <p className="page-subtitle">Trả lời vài câu hỏi và khám phá người ấy của bạn...</p>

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
                        Câu hỏi {currentIndex + 1} / {questions.length}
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
