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
                            <p className="letter-greeting">Em à,</p>
                            <p>
                                Hôm nay là Valentine, và có lẽ là một trong những ngày đặc biệt nhất mà chúng ta từng có. Sau tất cả những sóng gió, những lần block, những dòng Story đầy ẩn ý và cả những đêm anh tưởng chừng đã phải học cách buông tay em mãi mãi, thì thật may mắn khi hôm nay chúng ta được cho nhau 1 cơ hội nữa.
                            </p>
                            <br />
                            <p>
                                Anh không muốn nhắc lại những nỗi đau đã qua để làm chúng ta buồn thêm, nhưng anh muốn em hiểu rằng: Anh chọn muốn quay lại thêm lần nữa không phải vì anh không có nơi để đi, mà vì trái tim anh vẫn chọn em là bến đỗ. Gần một năm qua, mỗi kỷ niệm, mỗi lần tay trong tay, anh đều đặt trọn vẹn sự chân thành vào đó. Dù anh có đôi lúc khô khan, dùng lý trí quá nhiều khi em cần sự cảm thông, nhưng chưa bao giờ anh ngừng nỗ lực vì chúng ta.
                            </p>
                            <br />
                            <p>
                                Từ ngày cầm tờ lệnh nhập ngũ trên tay, thời gian của anh không còn tính bằng tháng bằng năm nữa, mà tính bằng từng ngày, từng giờ được ở bên em. Anh hy vọng lần quay lại này không phải là một cuộc 'rebound' tạm thời, mà là sự trân trọng thực sự từ cả hai phía. Anh cần em hiểu rằng, niềm tin là thứ khó xây dựng nhưng lại rất dễ vỡ. Anh sắp bước vào một môi trường mới, đầy thử thách và kỷ luật, điều duy nhất anh muốn mang theo là sự yên tâm và tin tưởng tuyệt đối vào người con gái anh yêu.
                            </p>
                            <br />
                            <p>
                                Hãy để Valentine này là cột mốc đóng lại những sai lầm cũ và mở ra một chương mới — nơi mà sự tôn trọng và chân thành được đặt lên hàng đầu. Anh sẽ đi, sẽ rèn luyện để trở thành một người đàn ông bản lĩnh hơn, có thể bảo vệ và là chỗ dựa vững chắc cho em. Chỉ mong ở lại, em hãy giữ gìn tình yêu này bằng tất cả sự trân trọng nhất.
                            </p>
                            <br />
                            <p>
                                Yêu em, vì em là nốt nhạc duy nhất hoàn thiện lời ca trong anh.
                            </p>
                            <p className="letter-signature">Hyun</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
