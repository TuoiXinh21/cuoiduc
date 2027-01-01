
document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // ALBUM ẢNH CƯỚI 3D
    // ========================================

    const photos = [
        "image/images.jpg",
        "image/images.jpg",
        "image/images.jpg",
        "image/images.jpg",
        "image/images.jpg",
        "image/images.jpg",
        "image/images.jpg"
    ];

    let currentPhoto = 0;
    let albumTimer = null;
    let isAnimating = false;

    const stage = document.getElementById("albumStage");
    const dots = document.getElementById("photoDots");

    const viewer = document.getElementById("photoViewer");
    const viewerImage = document.getElementById("viewerImage");

    const prevButton = document.getElementById("prevPhoto");
    const nextButton = document.getElementById("nextPhoto");

    if (stage && dots) {

        const cards = [];

        // Tạo 6 thẻ ảnh
        function createAlbum() {

            photos.forEach((src, index) => {

                const img = document.createElement("img");

                img.src = src;
                img.alt = "Ảnh cưới " + (index + 1);
                img.className = "album-card";

                // Bấm vào ảnh chính để phóng to
                img.addEventListener("click", function () {

                    if (index === currentPhoto) {
                        openPhoto();
                    } else {
                        goToPhoto(index);
                    }

                });

                stage.appendChild(img);
                cards.push(img);

                // Tạo dấu chấm
                const dot = document.createElement("span");

                dot.addEventListener("click", function () {
                    goToPhoto(index);
                });

                dots.appendChild(dot);

            });

            updateAlbum();
        }

        // Cập nhật vị trí các ảnh
        function updateAlbum() {

            const total = photos.length;

            cards.forEach((card, index) => {

                let offset = index - currentPhoto;

                // Sắp xếp vòng tròn ảnh
                if (offset > total / 2) {
                    offset -= total;
                }

                if (offset < -total / 2) {
                    offset += total;
                }

                const distance = Math.abs(offset);

                const scale = distance === 0
                    ? 1
                    : Math.max(0.42, 1 - distance * 0.15);

                const opacity = distance === 0
                    ? 1
                    : Math.max(0.3, 1 - distance * 0.2);

                const brightness = distance === 0 ? 1 : 0.85;

                card.style.setProperty("--offset", offset);
                card.style.setProperty("--depth", distance);
                card.style.setProperty("--scale", scale);
                card.style.setProperty("--opacity", opacity);
                card.style.setProperty("--brightness", brightness);
                card.style.setProperty("--z", 10 - distance);

                card.classList.toggle("center", offset === 0);

            });

            // Cập nhật dấu chấm
            [...dots.children].forEach((dot, index) => {

                dot.classList.toggle(
                    "active",
                    index === currentPhoto
                );

            });

        }

        // Chuyển ảnh
        function changePhoto(direction) {

            if (isAnimating) return;

            isAnimating = true;

            currentPhoto =
                (currentPhoto + direction + photos.length) % photos.length;

            updateAlbum();

            setTimeout(() => {
                isAnimating = false;
            }, 1000);

            resetTimer();
        }

        // Chọn ảnh bằng dấu chấm
        function goToPhoto(index) {

            if (isAnimating || index === currentPhoto) return;

            isAnimating = true;

            currentPhoto = index;

            updateAlbum();

            setTimeout(() => {
                isAnimating = false;
            }, 1000);

            resetTimer();
        }

        // Tự động chuyển ảnh mỗi 3,5 giây
        function startTimer() {

            clearInterval(albumTimer);

            albumTimer = setInterval(() => {

                if (!viewer || !viewer.classList.contains("show")) {
                    changePhoto(1);
                }

            }, 3500);

        }

        function resetTimer() {
            startTimer();
        }

        // Phóng to ảnh
        function openPhoto() {

            if (!viewer || !viewerImage) return;

            viewerImage.src = photos[currentPhoto];

            viewer.classList.add("show");

            clearInterval(albumTimer);

        }

        // Đóng ảnh
        function closePhoto() {

            if (!viewer) return;

            viewer.classList.remove("show");

            startTimer();

        }

        // Chuyển ảnh khi đang phóng to
        function changeViewerPhoto(direction) {

            currentPhoto =
                (currentPhoto + direction + photos.length) % photos.length;

            updateAlbum();

            viewerImage.src = photos[currentPhoto];

        }

        // Gắn sự kiện nút
        if (prevButton) {
            prevButton.addEventListener("click", () => {
                changePhoto(-1);
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                changePhoto(1);
            });
        }

        // Bàn phím khi xem ảnh lớn
        document.addEventListener("keydown", function (event) {

            if (!viewer || !viewer.classList.contains("show")) return;

            if (event.key === "Escape") {
                closePhoto();
            }

            if (event.key === "ArrowLeft") {
                changeViewerPhoto(-1);
            }

            if (event.key === "ArrowRight") {
                changeViewerPhoto(1);
            }

        });

        // Bấm nền tối để đóng ảnh
        if (viewer) {

            viewer.addEventListener("click", function (event) {

                if (event.target === viewer) {
                    closePhoto();
                }

            });

        }

        createAlbum();
        startTimer();

        // Hàm dùng từ HTML
        window.openPhoto = openPhoto;
        window.closePhoto = closePhoto;
        window.changeViewerPhoto = changeViewerPhoto;

    }


    // ========================================
    // LỊCH CƯỚI THÁNG 01/2027
    // ========================================

    function createCalendar() {

        const calendar = document.getElementById("calendar");

        if (!calendar) return;

        const year = 2027;
        const month = 0;
        const weddingDay = 17;

        calendar.innerHTML = `
            <span>T2</span>
            <span>T3</span>
            <span>T4</span>
            <span>T5</span>
            <span>T6</span>
            <span>T7</span>
            <span>CN</span>
        `;

        const firstDay = new Date(year, month, 1).getDay();

        const totalDays = new Date(
            year,
            month + 1,
            0
        ).getDate();

        const offset = (firstDay + 6) % 7;

        // Ô trống trước ngày đầu tháng
        for (let i = 0; i < offset; i++) {

            const empty = document.createElement("span");

            calendar.appendChild(empty);

        }

        // Các ngày trong tháng
        for (let day = 1; day <= totalDays; day++) {

            const item = document.createElement("span");

            item.textContent = day;
            item.classList.add("day");

            if (day === weddingDay) {
                item.classList.add("wedding-day");
            }

            calendar.appendChild(item);

        }

    }

    createCalendar();

    // ===== ĐẾM NGƯỢC NGÀY =====
(() => {
    // 10:00 ngày 17/01/2027, giờ Việt Nam
    const wedding = new Date("2027-01-17T10:00:00+07:00").getTime();
    const text = document.getElementById("countdown");
    if (!text) return;
    const two = (n) => String(n).padStart(2, "0");

    const update = () => {
        const left = Math.floor((wedding - Date.now()) / 1000);   // số giây còn lại

        if (left <= 0) {
            text.textContent = "Ngày vui của chúng mình đã đến ♥";
            clearInterval(timer);
            return;
        }

        const days = Math.floor(left / 86400);
        const hours = Math.floor(left / 3600) % 24;
        const minutes = Math.floor(left / 60) % 60;
        const seconds = left % 60;

        text.textContent =
            `Còn ${days} ngày ${two(hours)} giờ ${two(minutes)} phút ${two(seconds)} giây`;
    };

    const timer = setInterval(update, 1000);
    update();
})();


    // ========================================
    // XÁC NHẬN THAM DỰ + DANH SÁCH LỜI CHÚC
    // ========================================

    // Dán link Web App của Google Apps Script vào giữa 2 dấu ngoặc kép
    const WISH_URL = "https://script.google.com/macros/s/AKfycbx1X5VnwKf54dLg6B6Tt8bPkCcJKWzx5yonvVNXTLhdH0Kj_rNPcMwrno9gCeXC9_wx/exec";

    const rsvpForm = document.getElementById("rsvpForm");
    const rsvpMessage = document.getElementById("rsvpMessage");

    if (rsvpForm && rsvpMessage) {

        const wishList = document.createElement("div");
        wishList.className = "wish-list";
        rsvpMessage.after(wishList);

        // Chưa có link: lưu tạm trên máy để xem thử
        const readLocal = () => {
            try {
                return JSON.parse(localStorage.getItem("wishes")) || [];
            } catch (err) {
                return [];
            }
        };

        const showWishes = (wishes) => {
            wishList.textContent = "";

            // Lời chúc mới nhất nằm trên cùng
            wishes.slice().reverse().forEach((wish) => {
                const item = document.createElement("div");
                const name = document.createElement("strong");
                const message = document.createElement("p");

                item.className = "wish-item";
                name.textContent = "♥ " + wish.name;
                message.textContent = wish.message || "Gửi lời chúc mừng hạnh phúc!";

                item.append(name, message);
                wishList.appendChild(item);
            });
        };

        const loadWishes = async () => {
            if (!WISH_URL) return showWishes(readLocal());

            const response = await fetch(WISH_URL);
            showWishes(await response.json());
        };

        rsvpForm.addEventListener("submit", async (e) => {

            e.preventDefault();

            const button = rsvpForm.querySelector("button");
            const wish = {
                name: rsvpForm.querySelector("input").value.trim(),
                attend: rsvpForm.querySelector("select").value,
                message: rsvpForm.querySelector("textarea").value.trim()
            };

            button.disabled = true;
            rsvpMessage.textContent = "Đang gửi...";

            try {
                if (WISH_URL) {
                    const response = await fetch(WISH_URL, {
                        method: "POST",
                        body: JSON.stringify(wish)
                    });
                    const result = await response.json();
                    if (!result.ok) throw new Error("Không lưu được");
                } else {
                    try {
                        localStorage.setItem("wishes", JSON.stringify([...readLocal(), wish]));
                    } catch (err) {}
                }

                rsvpForm.reset();
                rsvpMessage.textContent = "Cảm ơn bạn đã gửi lời chúc đến chúng mình! ♥";
                await loadWishes().catch(() => {});

            } catch (err) {
                rsvpMessage.textContent = "Chưa gửi được, bạn thử lại giúp chúng mình nhé.";
            } finally {
                button.disabled = false;
            }

        });

    }

});

function openGift() {
    const qrPopup = document.getElementById("qrPopup");

    if (qrPopup) {
        qrPopup.classList.add("show");
    }
}
const confettiContainer = document.getElementById("confettiContainer");

const colors = [
    "#ff4d6d",
    "#ffd166",
    "#06d6a0",
    "#4cc9f0",
    "#c77dff",
    "#ff9f1c",
    "#ffffff",
    "#f72585"
];

const shapes = ["circle", "cylinder", "square"];

for (let i = 0; i < 45; i++) {
    const particle = document.createElement("span");

    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.className = `confetti ${shape}`;

    particle.style.setProperty("--confetti-color", color);
    particle.style.setProperty("--drift", `${Math.random() * 50 - 25}px`);
    particle.style.setProperty("--rotate", `${Math.random() * 360}deg`);

    particle.style.left = `${Math.random() * 70 - 35}px`;
    particle.style.animationDelay = `${i * 0.07}s`;

    confettiContainer.appendChild(particle);
}
// MỞ HỘP QUÀ
function openGift() {
    const popup = document.getElementById("qrPopup");

    if (popup) {
        popup.classList.add("show");
        document.body.style.overflow = "hidden";
    }
}

// ĐÓNG HỘP QUÀ
function closeGift() {
    const popup = document.getElementById("qrPopup");

    if (popup) {
        popup.classList.remove("show");
        document.body.style.overflow = "";
    }
}

// Nhấn ra ngoài popup để đóng
document.getElementById("qrPopup").addEventListener("click", function(e) {
    if (e.target === this) {
        closeGift();
    }
});

// Nhấn ESC để đóng
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeGift();
    }
});

// ===== NÚT NHẠC =====
(() => {
    const btn = document.getElementById("musicBtn");
    const music = document.getElementById("bgMusic");

    const sync = () => {
        btn.classList.toggle("playing", !music.paused);
        btn.setAttribute("aria-pressed", String(!music.paused));
    };
    music.addEventListener("play", sync);
    music.addEventListener("pause", sync);

    const play = () => music.play().catch(() => {});

    btn.addEventListener("click", () => {
        music.paused ? play() : music.pause();
    });

    // Tự phát khi khách chạm vào trang lần đầu
    const firstTouch = (e) => {
        document.removeEventListener("click", firstTouch);
        if (!btn.contains(e.target)) play();
    };
    document.addEventListener("click", firstTouch);
})();

// ===== TỰ ĐỘNG CUỘN TRANG =====
(() => {
    const DURATION = 60000;   // thời gian cuộn hết trang: 60000 = 1 phút
    const DELAY = 1500;       // chờ 1,5 giây rồi mới cuộn

    let stopped = false;
    let lastTime = null;
    let position = 0;

    const stop = (e) => {
        // Bấm nút nhạc thì không dừng cuộn
        if (e.target.closest && e.target.closest("#musicBtn")) return;
        stopped = true;
        document.documentElement.style.scrollBehavior = "";
    };

    // Chạm, bấm chuột, lăn chuột hoặc bấm phím đều dừng
    ["pointerdown", "touchstart", "wheel", "keydown"].forEach((name) => {
        window.addEventListener(name, stop, { passive: true });
    });

    const step = (time) => {
        if (stopped) return;

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

        if (lastTime !== null) {
            const passed = Math.min(time - lastTime, 100);
            position += maxScroll * passed / DURATION;
            window.scrollTo(0, position);
        }
        lastTime = time;

        if (position < maxScroll) requestAnimationFrame(step);
    };

    // Luôn bắt đầu từ đầu trang
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    window.addEventListener("load", () => {
        window.scrollTo(0, 0);
        setTimeout(() => {
            if (stopped) return;
            document.documentElement.style.scrollBehavior = "auto";
            requestAnimationFrame(step);
        }, DELAY);
    });
})();

// ===== VUỐT ĐỂ CHUYỂN ẢNH PHÓNG TO =====
(() => {
    const viewer = document.getElementById("photoViewer");
    if (!viewer) return;

    let startX = 0;

    viewer.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    viewer.addEventListener("touchend", (e) => {
        const move = e.changedTouches[0].clientX - startX;
        if (Math.abs(move) > 50) changeViewerPhoto(move < 0 ? 1 : -1);
    }, { passive: true });
})();