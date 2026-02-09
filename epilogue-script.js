// ===== Background Music =====
let audioContext;
let isPlaying = false;
let oscillators = [];
let gainNodes = [];

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function createAmbientMusic() {
    if (!audioContext) return;

    // Stop any existing music
    stopMusic();

    // Create a subtle lo-fi music soundscape
    const now = audioContext.currentTime;

    // Lo-fi chord progression (C - Am - F - G)
    const chordProgression = [
        [261.63, 329.63, 392.00], // C major (C, E, G)
        [220.00, 261.63, 329.63], // A minor (A, C, E)
        [174.61, 220.00, 261.63], // F major (F, A, C)
        [196.00, 246.94, 293.66]  // G major (G, B, D)
    ];

    let chordIndex = 0;

    function playChord(startTime, duration) {
        const chord = chordProgression[chordIndex % chordProgression.length];

        chord.forEach((freq, noteIndex) => {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();

            // Use triangle wave for warmer, piano-like sound
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, startTime);

            // Gentle envelope for lo-fi feel
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(0.03, startTime + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.015, startTime + duration - 0.2);
            gain.gain.linearRampToValueAtTime(0.001, startTime + duration);

            osc.connect(gain);
            gain.connect(audioContext.destination);
            osc.start(startTime);
            osc.stop(startTime + duration);

            oscillators.push(osc);
            gainNodes.push(gain);
        });

        chordIndex++;
    }

    // Play chord progression (each chord lasts 2 seconds)
    for (let i = 0; i < 8; i++) {
        playChord(now + i * 2, 2.2);
    }

    // Add subtle bass note
    const bass = audioContext.createOscillator();
    const bassGain = audioContext.createGain();
    bass.type = 'sine';
    bass.frequency.setValueAtTime(130.81, now); // C2
    bassGain.gain.setValueAtTime(0.08, now);
    bass.connect(bassGain);
    bassGain.connect(audioContext.destination);
    bass.start(now);
    bass.stop(now + 16);

    oscillators.push(bass);
    gainNodes.push(bassGain);

    isPlaying = true;
    document.getElementById('musicToggle').classList.add('playing');

    // Loop the music
    setTimeout(() => {
        if (isPlaying) {
            createAmbientMusic();
        }
    }, 15500);
}

function stopMusic() {
    oscillators.forEach(osc => {
        try {
            osc.stop();
        } catch (e) {
            // Oscillator already stopped
        }
    });
    oscillators = [];
    gainNodes = [];
    isPlaying = false;
    document.getElementById('musicToggle').classList.remove('playing');
}

// Music toggle button
document.getElementById('musicToggle').addEventListener('click', () => {
    initAudio();

    if (isPlaying) {
        stopMusic();
    } else {
        createAmbientMusic();
    }
});

// ===== Story Carousel =====
let currentSlide = 0;
const slides = document.querySelectorAll('.story-slide');
const totalSlides = slides.length;
const dotsContainer = document.getElementById('carouselDots');

// Create dots
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('carousel-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.carousel-dot');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

// Auto-advance carousel
let carouselInterval = setInterval(nextSlide, 4000);

// Pause on hover
const carousel = document.querySelector('.story-carousel');
carousel.addEventListener('mouseenter', () => {
    clearInterval(carouselInterval);
});

carousel.addEventListener('mouseleave', () => {
    carouselInterval = setInterval(nextSlide, 4000);
});

// Touch swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    clearInterval(carouselInterval);
});

carousel.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
    carouselInterval = setInterval(nextSlide, 4000);
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swipe left
        nextSlide();
    }
    if (touchEndX > touchStartX + 50) {
        // Swipe right
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }
}

// Initialize first slide
showSlide(0);

// ===== Toast Notification =====
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== Share Button =====
document.getElementById('shareBtn').addEventListener('click', async () => {
    const shareData = {
        title: '드라마 에필로그 | 불안해 하지 말고, 불 안에 있어줘',
        text: '송천교회 고등부 설교 에필로그 - 오늘의 설교 요약, 식탁 질문, 축복 기도가 담겨 있습니다.',
        url: window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
            showToast('공유되었습니다!');
        } catch (err) {
            if (err.name !== 'AbortError') {
                fallbackShare();
            }
        }
    } else {
        fallbackShare();
    }
});

function fallbackShare() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        showToast('링크가 복사되었습니다!');
    }).catch(() => {
        showToast('공유 기능을 사용할 수 없습니다.');
    });
}

// ===== Copy Button =====
document.getElementById('copyBtn').addEventListener('click', () => {
    const summaryText = document.querySelector('.summary-text').textContent;
    const keyMessage = document.querySelector('.message-text').textContent;
    const questionText = document.querySelector('.question-text').textContent;
    const prayerTexts = Array.from(document.querySelectorAll('.prayer-text p'))
        .map(p => p.textContent.trim())
        .join('\n\n');
    const commitmentText = document.querySelector('.commitment-text').textContent;

    const fullText = `
📖 오늘의 설교 요약
${summaryText.trim()}

💡 ${keyMessage.trim()}

💬 오늘의 식탁 질문
${questionText.trim()}

🙏 자녀(친구) 축복 기도문
${prayerTexts}

✍️ 나의 다짐
${commitmentText.trim()}

---
송천교회 고등부 | 드라마 에필로그
    `.trim();

    navigator.clipboard.writeText(fullText).then(() => {
        showToast('내용이 복사되었습니다!');
    }).catch(() => {
        showToast('복사에 실패했습니다.');
    });
});

// ===== Smooth Scroll =====
document.documentElement.style.scrollBehavior = 'smooth';

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards
document.querySelectorAll('.summary-card, .question-card, .prayer-card, .commitment-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});
