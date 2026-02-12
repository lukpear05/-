function moveButton() {
    const btn = document.getElementById('noBtn');
    const container = document.getElementById('mainContainer');
    
    btn.style.position = "absolute";

    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    
    const btnWidth = btn.offsetWidth;
    const btnHeight = btn.offsetHeight;
    
    const gap = 20;
    
    const maxX = containerWidth - btnWidth - gap;
    const maxY = containerHeight - btnHeight - gap;

    const randomX = Math.max(0, Math.random() * maxX);
    const randomY = Math.max(0, Math.random() * maxY);

    btn.style.left = randomX + "px";
    btn.style.top = randomY + "px";

    const textOptions = [
        "ไม่รักจริงดิ?",
        "แน่ใจหรอ?",
        "คิดดีๆ นะ!",
        "เสียใจนะเนี่ย T_T",
        "อย่ากดนะ!",
        "รักเค้าเถอะน่า"
    ];
    const randomText = textOptions[Math.floor(Math.random() * textOptions.length)];
    document.getElementById('noBtn').innerText = randomText;
}

function createHeart() {
    const container = document.getElementById('heartContainer');
    if (!container) return;
    const heart = document.createElement('div');
    heart.className = 'heart-item';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}
function celebrate() {
    // ยิงพลุ
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });

    // รอ 1.5 วินาทีค่อยเปลี่ยนหน้า เพื่อให้ดูพลุก่อน
    setTimeout(() => {
        location.href = 'letter.html';
    }, 1500);
}