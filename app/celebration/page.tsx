"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import FloatingHearts from "../components/FloatingHearts";

const heartShapes = ["💕", "💗", "💖", "💘", "💝", "❤️", "🩷", "🌹", "✨", "💐"];

export default function CelebrationPage() {
    const hasConfettiFired = useRef(false);
    const [rainHearts, setRainHearts] = useState<
        { id: number; emoji: string; left: number; duration: number; delay: number; size: number }[]
    >([]);

    useEffect(() => {
        // Generate heart rain
        const hearts = Array.from({ length: 30 }, (_, i) => ({
            id: i,
            emoji: heartShapes[Math.floor(Math.random() * heartShapes.length)],
            left: Math.random() * 100,
            duration: 3 + Math.random() * 4,
            delay: Math.random() * 5,
            size: 0.8 + Math.random() * 1.5,
        }));
        setRainHearts(hearts);
    }, []);

    useEffect(() => {
        if (hasConfettiFired.current) return;
        hasConfettiFired.current = true;

        // Initial big burst
        const fire = (particleRatio: number, opts: confetti.Options) => {
            confetti({
                origin: { y: 0.7 },
                ...opts,
                particleCount: Math.floor(200 * particleRatio),
            });
        };

        // Fire confetti sequence
        setTimeout(() => {
            fire(0.25, { spread: 26, startVelocity: 55, colors: ["#e11d48", "#f43f5e", "#ec4899"] });
            fire(0.2, { spread: 60, colors: ["#fda4af", "#f472b6", "#fbbf24"] });
            fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, colors: ["#e11d48", "#ec4899", "#f59e0b"] });
            fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2, colors: ["#fff1f2", "#fda4af"] });
            fire(0.1, { spread: 120, startVelocity: 45, colors: ["#fbbf24", "#f59e0b"] });
        }, 300);

        // Side cannons
        setTimeout(() => {
            confetti({
                particleCount: 80,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.6 },
                colors: ["#e11d48", "#f43f5e", "#fda4af", "#fbbf24"],
            });
            confetti({
                particleCount: 80,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.6 },
                colors: ["#e11d48", "#f43f5e", "#fda4af", "#fbbf24"],
            });
        }, 800);

        // Continuous gentle confetti
        const interval = setInterval(() => {
            confetti({
                particleCount: 3,
                angle: 60,
                spread: 30,
                origin: { x: 0, y: 0.5 },
                colors: ["#e11d48", "#fda4af", "#fbbf24"],
                gravity: 0.6,
            });
            confetti({
                particleCount: 3,
                angle: 120,
                spread: 30,
                origin: { x: 1, y: 0.5 },
                colors: ["#e11d48", "#fda4af", "#fbbf24"],
                gravity: 0.6,
            });
        }, 400);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <FloatingHearts />

            {/* Heart Rain */}
            <div className="heart-rain">
                {rainHearts.map((h) => (
                    <span
                        key={h.id}
                        className="rain-heart"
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

            <div className="page-container">
                <div className="celebration-container">
                    <span className="celebration-emoji">🎉</span>

                    <h1 className="celebration-title">
                        Yay! I knew you&apos;d<br />say yes!
                    </h1>

                    <p className="celebration-message">
                        You just made me the <strong>happiest person</strong> in the whole world.
                        <br /><br />
                        Thank you for choosing me. I promise to fill every day with
                        love, laughter, and all the late-night snacks you could ever want. 💕
                    </p>

                    <div className="celebration-date">
                        💌 Valentine&apos;s Day 2026 💌
                    </div>
                </div>
            </div>
        </>
    );
}
