// ==========================================
// INITIALIZE AOS (Animate On Scroll)
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: false,
        mirror: true,
        offset: 100,
        anchorPlacement: 'top-bottom'
    });
});

// ==========================================
// MUSIC TOGGLE FUNCTIONALITY
// ==========================================
const musicToggle = document.getElementById('music-toggle');
let isPlaying = false;
let audioContext = null;
let audioElement = null;

// Note: You'll need to add an actual audio file later
// For now, this sets up the toggle functionality
musicToggle.addEventListener('click', function () {
    isPlaying = !isPlaying;

    if (isPlaying) {
        musicToggle.classList.add('playing');
        playBackgroundMusic();
    } else {
        musicToggle.classList.remove('playing');
        pauseBackgroundMusic();
    }

    // Add haptic feedback (if supported)
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
});

function playBackgroundMusic() {
    // 실제 음악 파일이 있으면 사용, 없으면 부드러운 톤 생성
    if (!audioElement) {
        // 먼저 실제 음악 파일 시도
        audioElement = new Audio('background-music.mp3');
        audioElement.loop = true;
        audioElement.volume = 0.3;

        // 음악 파일 로드 실패 시 Web Audio API로 부드러운 톤 생성
        audioElement.addEventListener('error', function () {
            console.log('음악 파일을 찾을 수 없어 샘플 톤을 재생합니다.');
            playGeneratedTone();
        });
    }

    audioElement.play().catch(err => {
        console.log('오디오 재생 실패:', err);
        playGeneratedTone();
    });
}

function pauseBackgroundMusic() {
    if (audioElement) {
        audioElement.pause();
    }
    if (audioContext) {
        audioContext.suspend();
    }
}

// Web Audio API를 사용한 부드러운 배경음 생성
function playGeneratedTone() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();

        // 부드러운 화음 생성 (C major chord - 평화로운 느낌)
        const frequencies = [261.63, 329.63, 392.00]; // C, E, G
        const gainNode = audioContext.createGain();
        gainNode.gain.value = 0.1; // 매우 부드럽게
        gainNode.connect(audioContext.destination);

        frequencies.forEach((freq, index) => {
            const oscillator = audioContext.createOscillator();
            oscillator.type = 'sine'; // 부드러운 사인파
            oscillator.frequency.value = freq;

            const oscGain = audioContext.createGain();
            oscGain.gain.value = 0.3 / frequencies.length;

            oscillator.connect(oscGain);
            oscGain.connect(gainNode);
            oscillator.start();
        });

        // LFO로 볼륨 변조 (숨쉬는 듯한 효과)
        const lfo = audioContext.createOscillator();
        lfo.frequency.value = 0.5; // 2초 주기
        const lfoGain = audioContext.createGain();
        lfoGain.gain.value = 0.03;
        lfo.connect(lfoGain);
        lfoGain.connect(gainNode.gain);
        lfo.start();
    } else {
        audioContext.resume();
    }
}

// ==========================================
// SCROLL PROGRESS INDICATOR
// ==========================================
function updateScrollProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;

    // You can use this to change colors or add effects based on scroll position
    if (scrollPercent < 33) {
        // Part 1 - Pixar style
        document.body.style.setProperty('--current-theme', 'pixar');
    } else if (scrollPercent < 66) {
        // Part 2 - Egypt style
        document.body.style.setProperty('--current-theme', 'egypt');
    } else {
        // Part 3 - Pixar finale
        document.body.style.setProperty('--current-theme', 'finale');
    }
}

window.addEventListener('scroll', updateScrollProgress);

// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// PARALLAX EFFECT FOR EMOJIS
// ==========================================
function addParallaxEffect() {
    const bananaEmoji = document.querySelector('.banana-emoji');

    if (bananaEmoji) {
        window.addEventListener('scroll', function () {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;

            bananaEmoji.style.transform = `translateY(${rate}px) rotate(${scrolled * 0.05}deg)`;
        });
    }
}

addParallaxEffect();

// ==========================================
// INTERACTIVE CARD TILT EFFECT (Mobile-friendly)
// ==========================================
const cards = document.querySelectorAll('.story-card, .message-box');

cards.forEach(card => {
    card.addEventListener('touchstart', function (e) {
        this.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('touchend', function (e) {
        this.style.transition = 'transform 0.3s ease';
        this.style.transform = '';
    });
});

// ==========================================
// LAZY LOADING OPTIMIZATION
// ==========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                element.classList.add('loaded');
                observer.unobserve(element);
            }
        });
    });

    // Observe all story sections for performance
    document.querySelectorAll('.story-section').forEach(section => {
        imageObserver.observe(section);
    });
}

// ==========================================
// GREETING ANIMATION TRIGGER
// ==========================================
const greetingBubble = document.querySelector('.greeting-bubble');

if (greetingBubble) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                greetingBubble.style.animation = 'bubble-pop 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            }
        });
    }, { threshold: 0.5 });

    observer.observe(greetingBubble);
}

// Add the bubble-pop animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes bubble-pop {
        0% {
            transform: scale(0) rotate(-5deg);
            opacity: 0;
        }
        50% {
            transform: scale(1.1) rotate(2deg);
        }
        100% {
            transform: scale(1) rotate(-1deg);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// PERFORMANCE MONITORING
// ==========================================
window.addEventListener('load', function () {
    // Log page load performance
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page loaded in ${pageLoadTime}ms`);
    }
});

// ==========================================
// PREVENT ZOOM ON DOUBLE TAP (iOS)
// ==========================================
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// ==========================================
// CONSOLE EASTER EGG
// ==========================================
console.log('%c🍌 불안해 하지 말고, 불 안에 있어줘 🔥',
    'font-size: 20px; font-weight: bold; color: #FFE135; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%c너는 꽤 괜찮은 작품이야!',
    'font-size: 16px; color: #FBBF24; font-style: italic;');
