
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


    // ========================================
    // XÁC NHẬN THAM DỰ
    // ========================================

    const rsvpForm = document.getElementById("rsvpForm");

    if (rsvpForm) {

        rsvpForm.addEventListener("submit", function (e) {

            e.preventDefault();

            document.getElementById("rsvpMessage").textContent =
                "Cảm ơn bạn đã gửi lời chúc đến chúng mình! ♥";

            this.reset();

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