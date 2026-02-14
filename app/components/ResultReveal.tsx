"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

type Phase = "loading" | "reveal";

const loadingMessages = [
    "Đang quét câu trả lời...",
    "Phân tích độ tương hợp...",
    "Đối chiếu dữ liệu tình yêu...",
    "Tính toán nhịp đập trái tim...",
    "Sắp xong rồi...",
    "Hoàn tất kết quả...",
];

export default function ResultReveal() {
    const router = useRouter();
    const [phase, setPhase] = useState<Phase>("loading");
    const [percentage, setPercentage] = useState(0);
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        if (phase !== "loading") return;

        const duration = 3500; // total loading time in ms
        const interval = 30;
        const steps = duration / interval;
        let step = 0;

        const timer = setInterval(() => {
            step++;
            const progress = Math.min(100, Math.round((step / steps) * 100));
            setPercentage(progress);

            // Update message at certain thresholds
            const msgIdx = Math.min(
                Math.floor((progress / 100) * loadingMessages.length),
                loadingMessages.length - 1
            );
            setMessageIndex(msgIdx);

            if (progress >= 100) {
                clearInterval(timer);
                setTimeout(() => {
                    setPhase("reveal");
                }, 600);
            }
        }, interval);

        return () => clearInterval(timer);
    }, [phase]);

    const handleAccept = useCallback(() => {
        router.push("/proposal");
    }, [router]);

    return (
        <div className="glass-card result-container">
            {phase === "loading" && (
                <>
                    <h2 className="page-title" style={{ fontSize: "1.8rem", marginBottom: "1.5rem" }}>
                        Đang Phân Tích Kết Quả... 🔮
                    </h2>

                    <div className="loading-percentage">{percentage}%</div>

                    <div className="loading-bar-wrapper">
                        <div className="loading-bar-fill" style={{ width: `${percentage}%` }} />
                    </div>

                    <p className="loading-text">{loadingMessages[messageIndex]}</p>
                </>
            )}

            {phase === "reveal" && (
                <div className="match-result">
                    <span className="match-heart">💖</span>
                    <div className="loading-percentage" style={{ fontSize: "3.5rem" }}>100%</div>
                    <h2 className="page-title" style={{ fontSize: "1.6rem", marginBottom: "0.5rem" }}>
                        Tìm Thấy Đối Tượng Hoàn Hảo!
                    </h2>
                    <p className="page-subtitle" style={{ marginBottom: "1rem", fontSize: "1rem" }}>
                        Các vì sao đã sắp đặt. Dữ liệu không bao giờ nói dối. 💫
                    </p>
                    <button className="btn-primary" onClick={handleAccept}>
                        Bạn có muốn xem không? 💝
                    </button>
                </div>
            )}
        </div>
    );
}
