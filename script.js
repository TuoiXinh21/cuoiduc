
// =================================
// HIỆU ỨNG TUYẾT RƠI
// =================================

const snowContainer = document.createElement("div");

snowContainer.id = "snow-container";

document.body.appendChild(snowContainer);


// Tạo một bông tuyết
function createSnowflake() {

    const snow = document.createElement("div");

    snow.className = "snowflake";

    // Ký tự bông tuyết
    snow.innerHTML = Math.random() > 0.5 ? "❄" : "❅";

    // Vị trí ngẫu nhiên
    snow.style.left = Math.random() * 100 + "vw";

    // Kích thước ngẫu nhiên
    snow.style.fontSize =
        (Math.random() * 10 + 7) + "px";

    // Độ trong suốt
    snow.style.opacity =
        Math.random() * 0.6 + 0.3;

    // Tốc độ rơi
    const duration = Math.random() * 6 + 6;

    snow.style.animationDuration = duration + "s";

    // Thêm tuyết vào màn hình
    snowContainer.appendChild(snow);

    // Xóa tuyết sau khi rơi
    setTimeout(() => {
        snow.remove();
    }, duration * 1000);
}


// Tạo tuyết liên tục
setInterval(createSnowflake, 180);

document.addEventListener("DOMContentLoaded", () => {
    /* =========================================================
       1. HIỆU ỨNG TUYẾT RƠI NHẸ NHÀNG
       ========================================================= */
    let snowContainer = document.getElementById("snow-container");
    if (!snowContainer) {
        snowContainer = document.createElement("div");
        snowContainer.id = "snow-container";
        document.body.appendChild(snowContainer);
    }

    const snowChars = ["❄", "❅", "✦", "•"];

    function createSnowflake() {
        const flake = document.createElement("span");
        flake.className = "snowflake";
        flake.textContent = snowChars[Math.floor(Math.random() * snowChars.length)];

        const size = 8 + Math.random() * 10;
        const left = Math.random() * 100;
        const duration = 6 + Math.random() * 6;

        flake.style.left = `${left}vw`;
        flake.style.fontSize = `${size}px`;
        flake.style.animationDuration = `${duration}s`;

        snowContainer.appendChild(flake);

        setTimeout(() => {
            flake.remove();
        }, duration * 1000);
    }

    const snowInterval = setInterval(createSnowflake, 320);

    /* =========================================================
       2. HIỆU ỨNG MỞ THIỆP SANG TRỌNG & KIM TUYẾN BUNG TỎA
       ========================================================= */
    const openBtn = document.querySelector(".open-btn");
    const invitation = document.querySelector(".invitation");

    if (!openBtn || !invitation) return;

    const overlay = document.createElement("div");
    overlay.className = "page-transition";
    document.body.appendChild(overlay);

    function createSparkles(x, y) {
        const colors = ["#fff6d6", "#f7c59f", "#f497a9", "#ffffff", "#e5b887"];
        const count = 42;

        for (let i = 0; i < count; i++) {
            const sparkle = document.createElement("span");
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
            const distance = 95 + Math.random() * 210;
            const size = 4 + Math.random() * 6;

            Object.assign(sparkle.style, {
                position: "fixed",
                left: `${x}px`,
                top: `${y}px`,
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: "50%",
                background: colors[i % colors.length],
                boxShadow: `0 0 12px ${colors[i % colors.length]}`,
                pointerEvents: "none",
                zIndex: "998",
                transition: "transform 1.15s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.15s ease"
            });

            document.body.appendChild(sparkle);

            requestAnimationFrame(() => {
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance - 25;
                sparkle.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(0.2)`;
                sparkle.style.opacity = "0";
            });

            setTimeout(() => sparkle.remove(), 1200);
        }
    }

    let isNavigating = false;

    openBtn.addEventListener("click", (e) => {
        const targetUrl = openBtn.getAttribute("href");
        if (!targetUrl || isNavigating) return;

        // Giữ nguyên thao tác mở tab mới nếu người dùng giữ Ctrl/Cmd/chuột giữa
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
            return;
        }

        e.preventDefault();
        isNavigating = true;
        clearInterval(snowInterval);

        const rect = openBtn.getBoundingClientRect();
        createSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2);

        invitation.classList.add("is-opening");

        setTimeout(() => {
            overlay.classList.add("is-active");
        }, 850);

        setTimeout(() => {
            window.location.href = targetUrl;
        }, 1400);
    });
});

// ===== ÂM THANH MỞ THIỆP =====
(() => {
    const openBtn = document.querySelector(".open-btn");
    let opening = false;

    // Tiếng giấy sột soạt
    function paperSound(ctx, out) {
        const length = Math.floor(ctx.sampleRate * 0.45);
        const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / length);
        }

        const source = ctx.createBufferSource();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        source.buffer = buffer;
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1200, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(5000, ctx.currentTime + 0.45);
        gain.gain.value = 0.25;

        source.connect(filter).connect(gain).connect(out);
        source.start();
    }

    // Một tiếng chuông
    function bell(ctx, out, freq, delay) {
        const start = ctx.currentTime + delay;
        [[1, 0.16], [2, 0.05], [3, 0.02]].forEach(([multi, volume]) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.frequency.value = freq * multi;
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.5);
            osc.connect(gain).connect(out);
            osc.start(start);
            osc.stop(start + 1.6);
        });
    }

    openBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (opening) return;
        opening = true;

        const go = () => { window.location.href = openBtn.href; };
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return go();

        const ctx = new AudioCtx();
        ctx.resume();
        paperSound(ctx, ctx.destination);

        // Đô - Mi - Son - Đố - Mí
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
            bell(ctx, ctx.destination, freq, 0.3 + i * 0.13);
        });

        // Mờ dần trang bìa
        document.body.style.transition = "opacity .7s ease .9s";
        document.body.style.opacity = "0";

        setTimeout(go, 1700);
    });

    // Khi khách bấm "Quay lại" thì hiện lại trang bìa
    window.addEventListener("pageshow", () => {
        opening = false;
        document.body.style.transition = "";
        document.body.style.opacity = "";
    });
})();
