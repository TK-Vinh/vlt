"use client";

import { useState } from "react";

export default function LoveLetter() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="love-letter-wrapper">
            {!isOpen && (
                <div className="envelope-container" onClick={() => setIsOpen(true)}>
                    <div className="envelope">
                        <div className="letter-preview"></div>
                        <div className="envelope-flap"></div>
                        <div className="envelope-pocket"></div>
                        <div className="heart-seal">❤️</div>
                    </div>
                    <p className="click-instruction">Nhấn để mở thư 💌</p>
                </div>
            )}

            {isOpen && (
                <div className="letter-modal-overlay" onClick={() => setIsOpen(false)}>
                    <div className="letter-card" onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsOpen(false)}>
                            &times;
                        </button>

                        <div className="letter-content">
                            <p className="letter-greeting">Gửi em yêu dấu,</p>
                            <p>
                                Cảm ơn em đã chọn anh. Anh hứa sẽ lấp đầy mỗi ngày bằng
                                tình yêu, tiếng cười, và tất cả đồ ăn khuya em muốn. 💕
                            </p>
                            <p className="letter-signature">Yêu em,</p>
                            <p className="letter-signer">Hyun</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
