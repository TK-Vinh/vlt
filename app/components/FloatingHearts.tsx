"use client";

import { useEffect, useState } from "react";

const heartEmojis = ["💕", "💗", "💖", "💘", "💝", "❤️", "🩷", "✨"];

export default function FloatingHearts() {
    const [hearts, setHearts] = useState<
        { id: number; emoji: string; left: number; duration: number; delay: number; size: number }[]
    >([]);

    useEffect(() => {
        const generated = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
            left: Math.random() * 100,
            duration: 8 + Math.random() * 12,
            delay: Math.random() * 10,
            size: 0.8 + Math.random() * 1.2,
        }));
        setHearts(generated);
    }, []);

    return (
        <div className="hearts-bg">
            {hearts.map((h) => (
                <span
                    key={h.id}
                    className="floating-heart"
                    style={{
                        left: `${h.left}%`,
                        animationDuration: `${h.duration}s`,
                        animationDelay: `${h.delay}s`,
                        fontSize: `${h.size}rem`,
                    }}
                >
                    {h.emoji}
                </span>
            ))}
        </div>
    );
}
