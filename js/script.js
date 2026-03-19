let musicPlayed = false;
let music = document.getElementById("bgMusic");
let autoBtn = document.getElementById("audioToggle");

function goToStep(step) {
    if (!musicPlayed) {
        music.volume = 0.5;
        music.play().then(() => {
            autoBtn.style.display = "block";
        }).catch(e => console.log("تم حجب الصوت التلقائي من المتصفح", e));
        musicPlayed = true;
        
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    }

    document.querySelectorAll('.glass-card').forEach(card => {
        card.classList.remove('active');
        setTimeout(() => {
            card.style.display = 'none';
        }, 800);
    });

    let nextCard = document.getElementById('step' + step);
    
    setTimeout(() => {
        nextCard.style.display = 'block';
        setTimeout(() => {
            nextCard.classList.add('active');
        }, 50);
    }, 800);
}

function toggleAudio() {
    if (music.paused) {
        music.play();
        autoBtn.innerHTML = "🔊";
    } else {
        music.pause();
        autoBtn.innerHTML = "🔇";
    }
}

function showSurprise() {
    goToStep(4);
    
    setTimeout(() => {
        var duration = 5 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#d4af37', '#fde047', '#ffffff']
            }));
            confetti(Object.assign({}, defaults, { particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#d4af37', '#fde047', '#ffffff']
            }));
        }, 250);
    }, 800);
}
