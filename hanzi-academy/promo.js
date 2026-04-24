document.addEventListener('DOMContentLoaded', () => {
    // 1. Countdown Timer Logic
    const countdown = () => {
        // Set date to 3 days from now for demo purposes
        const countDate = new Date().getTime() + (3 * 24 * 60 * 60 * 1000);
        
        const updateTime = () => {
            const now = new Date().getTime();
            const gap = countDate - now;

            const second = 1000;
            const minute = second * 60;
            const hour = minute * 60;
            const day = hour * 24;

            const d = Math.floor(gap / day);
            const h = Math.floor((gap % day) / hour);
            const m = Math.floor((gap % hour) / minute);
            const s = Math.floor((gap % minute) / second);

            document.getElementById('days').innerText = d < 10 ? '0' + d : d;
            document.getElementById('hours').innerText = h < 10 ? '0' + h : h;
            document.getElementById('minutes').innerText = m < 10 ? '0' + m : m;
            document.getElementById('seconds').innerText = s < 10 ? '0' + s : s;
        };

        setInterval(updateTime, 1000);
        updateTime();
    };
    
    countdown();

    // 2. Dynamic Decorations (Hiasan yang muncul di layar)
    const container = document.getElementById('particles-container');
    const hanziCharacters = ['汉', '字', '学', '习', '中', '文', '🏮', '✨', '🎓'];
    
    const createDecoration = () => {
        const dec = document.createElement('div');
        dec.classList.add('decoration-item');
        
        // Random character
        dec.innerText = hanziCharacters[Math.floor(Math.random() * hanziCharacters.length)];
        
        // Random position, size, and animation duration
        const startPosX = Math.random() * window.innerWidth;
        const fontSize = Math.random() * 40 + 20; // 20px to 60px
        const duration = Math.random() * 10 + 10; // 10s to 20s
        
        dec.style.left = `${startPosX}px`;
        dec.style.fontSize = `${fontSize}px`;
        dec.style.animationDuration = `${duration}s`;
        
        // Set glowing colors conditionally based on character type
        if (dec.innerText === '🏮') {
            dec.style.color = 'rgba(230, 0, 0, 0.6)';
            dec.style.textShadow = '0 0 15px rgba(230, 0, 0, 0.8)';
        } else if (dec.innerText === '✨') {
            dec.style.color = 'rgba(255, 215, 0, 0.8)';
        }
        
        container.appendChild(dec);
        
        // Remove element after animation finishes
        setTimeout(() => {
            dec.remove();
        }, duration * 1000);
    };

    // Create a new decoration every 800ms
    setInterval(createDecoration, 800);
});
