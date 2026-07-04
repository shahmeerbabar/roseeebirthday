document.addEventListener("DOMContentLoaded", () => {
    
    // CONFIG: Testing ke liye date change karein
    const targetDateSTR = "2026-07-05T00:00:00"; 
    const isIST = true;

    const audioSystem = {
        bgm: new Howl({ src: ['assets/music.mp3'], loop: true, volume: 0.6 }),
        firework: new Howl({ src: ['assets/sounds/firework.mp3'] }),
        heart: new Howl({ src: ['assets/sounds/heart.mp3'] }),
        rose: new Howl({ src: ['assets/sounds/rose.mp3'] }),
        click: new Howl({ src: ['assets/sounds/click.mp3'] })
    };

    const loveLetter = [
        "My dearest Rose,",
        "Distance means so little...",
        "when someone means so much.",
        "Today, every star in the sky is celebrating YOU.",
        "I wanted to make this moment special, just like you are.",
        "Now, touch the hearts to see our memories..."
    ];

    const finalLines = [
        "Happy Birthday Rose ❤️",
        "May your smile always stay as beautiful as it is today.",
        "I hope one day I won't have to celebrate your birthday through a screen...",
        "I'll be standing beside you instead.",
        "Distance may separate us, but today I wanted to be there with you.",
        "Until that day comes, let this little surprise carry a piece of my heart to you."
    ];

    function transitionScene(currId, nextId) {
        const curr = document.getElementById(currId);
        const next = document.getElementById(nextId);
        gsap.to(curr, { opacity: 0, duration: 1.2, onComplete: () => {
            curr.style.display = 'none';
            next.style.display = 'flex';
            gsap.to(next, { opacity: 1, duration: 1.2 });
        }});
    }

    // --- Scene 1: Cinematic Intro ---
    document.getElementById("start-experience-btn").onclick = () => {
        audioSystem.click.play();
        document.getElementById("audio-overlay").style.display = "none";
        
        const tl = gsap.timeline();
        tl.to(".intro-msg-1", { opacity: 1, duration: 2 })
          .to(".intro-msg-1", { opacity: 0, duration: 1, delay: 1.5 })
          .to(".intro-msg-2", { opacity: 1, duration: 2 })
          .to(".intro-msg-2", { opacity: 0, duration: 1, delay: 1.5 })
          .to(".intro-msg-3", { opacity: 1, duration: 2 })
          .to(".intro-msg-3", { opacity: 0, duration: 1, delay: 1.5 })
          .call(() => {
              document.getElementById("intro-rose").classList.remove("hidden");
              audioSystem.rose.play();
          })
          .to("#intro-rose", { opacity: 1, scale: 1.2, duration: 3 })
          .to("#intro-rose", { opacity: 0, duration: 1.5, delay: 3, onComplete: () => {
              transitionScene("scene-1", "scene-2");
              startCountdown();
          }});
    };

    // --- Scene 2: Countdown ---
    function startCountdown() {
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const dist = new Date(targetDateSTR).getTime() - now;

            if (dist <= 0) {
                clearInterval(timer);
                triggerClimax();
            } else {
                document.getElementById("days").innerText = Math.floor(dist / 86400000);
                document.getElementById("hours").innerText = Math.floor((dist % 86400000) / 3600000);
                document.getElementById("minutes").innerText = Math.floor((dist % 3600000) / 60000);
                document.getElementById("seconds").innerText = Math.floor((dist % 60000) / 1000);
            }
        }, 1000);
    }

    // --- Scene 4: Sequential Letter ---
    function triggerClimax() {
        transitionScene("scene-2", "scene-4");
        audioSystem.firework.play();
        audioSystem.bgm.play();
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        initPetals(); // Start petals

        const display = document.getElementById("letter-display");
        let i = 0;

        function nextLine() {
            if (i < loveLetter.length) {
                gsap.to(display, { opacity: 0, y: -10, duration: 1, onComplete: () => {
                    display.innerText = loveLetter[i];
                    gsap.fromTo(display, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 1 });
                    i++;
                    setTimeout(nextLine, 4000);
                }});
            } else {
                setTimeout(() => {
                    transitionScene("scene-4", "scene-5");
                    spawnHearts();
                }, 2000);
            }
        }
        nextLine();
    }

    // --- Scene 5: Floating Hearts ---
    function spawnHearts() {
        const boundary = document.getElementById("dynamic-hearts-boundary");
        let found = 0;
        for (let i = 0; i < 5; i++) {
            const h = document.createElement("div");
            h.className = "floating-interactive-heart";
            h.innerText = "❤️";
            h.style.left = `${15 + (i * 17)}%`;
            h.style.top = `${30 + Math.random() * 40}%`;
            h.onclick = () => {
                h.style.display = "none";
                audioSystem.heart.play();
                found++;
                document.getElementById("hearts-counter").innerText = `Memory: ${found} / 5`;
                openGallery(i);
                if (found === 5) {
                    setTimeout(() => transitionScene("scene-5", "scene-6-7"), 3000);
                    setTimeout(showFinalEpilogue, 4500);
                }
            };
            boundary.appendChild(h);
            gsap.to(h, { y: -20, repeat: -1, yoyo: true, duration: 1.5 + Math.random() });
        }
    }

    function openGallery(idx) {
        document.getElementById("swiper-gallery-modal").style.display = "flex";
        const swiper = new Swiper('.swiper-master-container', { navigation: true });
        swiper.slideTo(idx);
    }

    document.querySelector(".modal-close-trigger").onclick = () => {
        document.getElementById("swiper-gallery-modal").style.display = "none";
    };

    // --- Scene 6: End Message Sequence ---
    function showFinalEpilogue() {
        const msgDiv = document.getElementById("final-messages");
        gsap.to(".final-rose-box", { opacity: 1, scale: 1.2, duration: 3 });
        
        let j = 0;
        function finalSequence() {
            if (j < finalLines.length) {
                gsap.to(msgDiv, { opacity: 0, duration: 1, onComplete: () => {
                    msgDiv.innerText = finalLines[j];
                    gsap.to(msgDiv, { opacity: 1, duration: 1 });
                    j++;
                    setTimeout(finalSequence, 5000);
                }});
            } else {
                gsap.to("#signature", { opacity: 1, y: -10, duration: 2 });
                // Fade out to black at the very end
                setTimeout(() => {
                    gsap.to("body", { opacity: 0, duration: 5 });
                }, 10000);
            }
        }
        finalSequence();
    }

    // Petals Logic
    const canvas = document.getElementById("petal-canvas");
    const ctx = canvas.getContext("2d");
    let petals = [];
    function initPetals() {
        canvas.width = window.innerWidth; canvas.height = window.innerHeight;
        for (let i = 0; i < 50; i++) petals.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, s: Math.random() * 3 + 2 });
        updatePetals();
    }
    function updatePetals() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(179, 12, 27, 0.5)";
        petals.forEach(p => {
            p.y += p.s; p.x += Math.sin(p.y / 50);
            if (p.y > canvas.height) p.y = -10;
            ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill();
        });
        requestAnimationFrame(updatePetals);
    }
});