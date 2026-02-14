"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import FloatingHearts from "../components/FloatingHearts";

const noTexts = ["No 💔", "Are you sure? 🤔", "Think again! 😅", "Please? 🥺", "Pretty please? 😢", "Don't do this 😭"];

export default function ProposalPage() {
    const router = useRouter();
    const [noIndex, setNoIndex] = useState(0);
    const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const noRef = useRef<HTMLButtonElement>(null);

    // Initialize No button position after mount
    useEffect(() => {
        if (containerRef.current && !noPos) {
            const rect = containerRef.current.getBoundingClientRect();
            setNoPos({ x: rect.width / 2 + 80, y: rect.height / 2 });
        }
    }, [noPos]);

    const handleNoHover = useCallback(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;
        const rect = container.getBoundingClientRect();
        const btnWidth = noRef.current?.offsetWidth || 120;
        const btnHeight = noRef.current?.offsetHeight || 50;

        // Generate random position within container bounds
        const maxX = rect.width - btnWidth - 20;
        const maxY = rect.height - btnHeight - 20;
        const newX = 20 + Math.random() * maxX;
        const newY = 20 + Math.random() * maxY;

        setNoPos({ x: newX, y: newY });
        setNoIndex((prev) => Math.min(prev + 1, noTexts.length - 1));
    }, []);

    const handleYes = useCallback(() => {
        router.push("/celebration");
    }, [router]);

    return (
        <>
            <FloatingHearts />
            <div className="page-container">
                <h1 className="proposal-title">
                    Will you be my<br />Valentine? 💝
                </h1>

                <div
                    ref={containerRef}
                    className="proposal-buttons"
                    style={{
                        width: "100%",
                        maxWidth: "500px",
                        minHeight: "280px",
                        position: "relative",
                    }}
                >
                    {/* Yes Button - centered and prominent */}
                    <button className="btn-yes" onClick={handleYes}>
                        Yes ❤️
                    </button>

                    {/* No Button - runs away! */}
                    <button
                        ref={noRef}
                        className={`btn-no ${noIndex > 2 ? "shrinking" : ""}`}
                        onMouseEnter={handleNoHover}
                        onTouchStart={handleNoHover}
                        style={
                            noPos
                                ? {
                                    left: `${noPos.x}px`,
                                    top: `${noPos.y}px`,
                                    transition: "all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)",
                                }
                                : {
                                    right: "0",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                }
                        }
                    >
                        {noTexts[noIndex]}
                    </button>
                </div>
            </div>
        </>
    );
}
