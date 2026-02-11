const answers = [
    "是的",
    "絕不",
    "毫無疑問",
    "現在不是時候",
    "專注於你的目標",
    "你需要更多的資訊",
    "這是不確定的",
    "保持耐心",
    "你會得到你想要的",
    "不要放棄",
    "重新考慮",
    "這是在浪費時間",
    "這很有可能",
    "相信你的直覺",
    "放下過去",
    "你需要放鬆",
    "這將會發生",
    "不要猶豫",
    "這值得去冒險",
    "等待更好的時機",
    "你心裡已經有答案了",
    "尋求他人的建議",
    "這將帶來好運",
    "不要強求",
    "結果會讓你驚喜",
    "這是一個好主意",
    "你正走在正確的道路上",
    "好事即將發生",
    "你比你想像的還要強大",
    "宇宙正在為你安排一切",
    "這是屬於你的時刻",
    "一切都會順利的",
    "你值得擁有最好的",
    "機會就在眼前",
    "勇敢去做吧",
    "你的努力不會白費",
    "幸運之神站在你這邊",
    "前方一片光明",
    "你會找到出路的",
    "這是最好的決定",
    "成功就在不遠處",
    "你的堅持終將開花結果",
    "全力以赴吧",
    "美好的事正在靠近你",
    "放心去追求吧",
    "你的未來充滿無限可能",
    "相信自己，你做得到",
    "每一步都在靠近夢想",
    "你散發著好運的光芒",
    "大膽嘗試，不會讓你失望",
    "你的選擇是對的",
    "今天是你的幸運日",
    "所有的等待都是值得的",
    "你注定會成功",
    "好運正在向你招手",
    "這件事會比你預期的更好",
    "你已經準備好了",
    "答案就在你心中",
    "你的決定會帶來好結果",
    "勝利屬於堅持到底的人",
    "這條路會越走越寬",
    "天時地利人和都站在你這邊",
    "相信過程，結果不會讓你失望",
    "你會迎來意想不到的驚喜",
    "命運正在眷顧你",
    "你需要一個新的計劃",
    "這不是你現在該擔心的",
    "答案是肯定的",
    "這不太可能",
    "別做夢了",
    "絕對不行",
    "你會後悔的",
    "放棄吧",
    "這是一個餿主意",
    "不要抱太大希望",
    "結果會讓你失望",
    "現在停止為妙",
    "情況不樂觀",
    "面對現實吧",
    "根本沒門",
    "想都別想",
    "這是不可能的",
    "最好不要",
    "結果很糟",
    "對此保持懷疑",
    "不要浪費力氣",
    "這是錯誤的方向",
    "遲早會失敗",
    "不要指望",
    "這會帶來麻煩"
];

const book = document.getElementById('book');
const answerDisplay = document.getElementById('answer-display');
const answerText = document.getElementById('answer-text');

const container = document.querySelector('.container');

// Sound effects (optional, not implemented without files, but structure is here)
// const clickSound = new Audio('click.mp3'); 

let isAnimating = false;

let autoResetTimer;

function generateAnswer() {
    if (isAnimating) return;
    isAnimating = true;

    // Clear any existing timer to prevent weird overlaps
    if (autoResetTimer) clearTimeout(autoResetTimer);

    // Trigger shake animation
    book.classList.add('shaking');

    // After shake duration, reveal answer
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * answers.length);
        answerText.textContent = answers[randomIndex];

        book.classList.add('hidden');
        answerDisplay.classList.add('visible');

        // Stop shaking class logic cleanup (though element is hidden)
        book.classList.remove('shaking');

        // Auto-reset after 5 seconds
        autoResetTimer = setTimeout(() => {
            if (answerDisplay.classList.contains('visible')) {
                resetBook();
            }
        }, 5000);

    }, 800); // 0.8s shake
}

function resetBook() {
    if (autoResetTimer) clearTimeout(autoResetTimer);
    answerDisplay.classList.remove('visible');

    setTimeout(() => {
        book.classList.remove('hidden');
        answerText.textContent = '';
        isAnimating = false;
    }, 300); // Wait for fade out
}

book.addEventListener('click', generateAnswer);


// Allow pressing Space to trigger if book is visible
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !isAnimating && !answerDisplay.classList.contains('visible')) {
        generateAnswer();
    }
});
