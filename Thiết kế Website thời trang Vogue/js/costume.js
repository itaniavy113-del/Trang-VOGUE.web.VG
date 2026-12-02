document.addEventListener("DOMContentLoaded", function () {
    const bdTrack = document.getElementById("bd-sliderTrack");
    const bdPrev = document.getElementById("bd-prev");
    const bdNext = document.getElementById("bd-next");
    const bdPageNumber = document.getElementById("bd-page-number");
    const bdPages = document.querySelectorAll(".bd-page");

    if (bdTrack && bdPrev && bdNext) {
        let bdCurrentPage = 0;
        const bdTotalPages = bdPages.length;

        function updateBdSlider() {
            bdTrack.style.setProperty("transform", "translateX(-" + (bdCurrentPage * 100) + "%)", "important");
            if (bdPageNumber) {
                bdPageNumber.textContent = (bdCurrentPage + 1) + " / " + bdTotalPages;
            }
            bdPrev.disabled = bdCurrentPage === 0;
            bdNext.disabled = bdCurrentPage === bdTotalPages - 1;
        }

        bdNext.addEventListener("click", function () {
            if (bdCurrentPage < bdTotalPages - 1) {
                bdCurrentPage++;
                updateBdSlider();
            }
        });

        bdPrev.addEventListener("click", function () {
            if (bdCurrentPage > 0) {
                bdCurrentPage--;
                updateBdSlider();
            }
        });

        updateBdSlider();
    }
});
/*phan costumer*/
const menuBtn = document.getElementById('menuToggleBtn');
const dropdown = document.getElementById('cleanDropdown');

if (menuBtn && dropdown) {
    menuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        dropdown.classList.toggle('show');
    });

    document.addEventListener('click', function () {
        dropdown.classList.remove('show');
    });
}
/*phan tieu de cua tap chi tung phan*/
const articlesData = {
    "autumn-2026": {
        kicker: "FRONT-PAGE CHARACTER • SEPTEMBER ISSUE",
        headline: "Vogue Korea September 2026: The New Era of Icons",
        lead: "Khám phá câu chuyện hậu trường đằng sau ấn phẩm đặc biệt mùa Thu – nơi thời trang cao cấp, nghệ thuật thị giác và tuyên ngôn cá nhân giao thoa trọn vẹn.",
        credits: [
            "NHIẾP ẢNH gia (Photographer): Yoon Ji-yong (윤지용)",
            "GIÁM ĐỐC thời trang (Fashion Director): Sohn Eun-young (손은영) ",
            "TRANG PHỤC: LOUIS VUITTON",
        ],
        coverImg: "./hình/tapchimuathu.webp"
    },
    "summer-2026": {
        kicker: "FRONT-PAGE CHARACTER • JUNE ISSUE",
        headline: '"The One & Only" – Vogue Korea (June 2026)',
        lead: "Góc nhìn mùa Hè nổi bật với tinh thần thử nghiệm táo bạo, kết hợp phom dáng phóng khoáng và điểm nhấn phụ kiện mang đậm dấu ấn cá nhân.",
        credits: [
            "NHIẾP ẢNH: VOGUE KOREA ARCHIVE",
            "GIÁM ĐỐC SÁNG TẠO: EUNYOUNG SOHN",
            "TRANG PHỤC: Chanel Métiers d'Art 2026 & Seasonal Editorial Selection ",
        ],
        coverImg: "./hình/tapchimuaha.jpg"
    },
    "spring-2022": {
        kicker: "FRONT-PAGE CHARACTER • OCTOBER ISSUE",
        headline: "'V being V'- Vogue Korea (October 2022)",
        lead: "Dấu ấn đặc biệt của V trên Vogue Korea với phong thái điềm tĩnh, chiều sâu biểu cảm và sức hút lan tỏa mạnh mẽ.",
        credits: [
            "NHIẾP ẢNH:AHN JOO-YOUNG ",
            "GIÁM ĐỐC SÁNG TẠO: EUNYOUNG SOHN ",
            "TRANG PHỤC & TRANG SỨC: CARTIER, MIU MIU & RALPH LAUREN"
        ],
        coverImg: "./hình/tapchimuaxuan.jpg"
    },
    "winter-2026": {
        kicker: "FRONT-PAGE CHARACTER • DECEMBER ISSUE",
        headline: "Jungkook (BTS) in 46 Frames - Vogue Korea (December 2026)",
        lead: "• Kỷ niệm tròn một năm đồng hành cùng Chanel Beauty trên cương vị Đại sứ toàn cầu, Jungkook mang đến một chương mới đầy tự do, gai góc và tinh tế giữa lòng Paris.",
        credits: [
            "NHIẾP ẢNH: VOGUE KOREA STUDIO",
            "GIÁM ĐỐC SÁNG TẠO: EUNYOUNG SOHN",
            "THƯƠNG HIỆU ĐỒNG HÀNH: CHANEL BEAUTY (BLEU DE CHANEL, N°5 L'EAU & 1957)"
        ],
        coverImg: "./hình/tapchimuadong.jpg"
    }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id") || "autumn-2026";
const data = articlesData[id] || articlesData["autumn-2026"];

const kickerEl = document.getElementById("kickerText");
const headlineEl = document.getElementById("headlineText");
const leadEl = document.getElementById("leadText");
const coverEl = document.getElementById("coverImg");
const creditsEl = document.getElementById("creditsList");

if (kickerEl && headlineEl) {
    document.title = data.headline + " - VOGUE";
    kickerEl.textContent = data.kicker;
    headlineEl.textContent = data.headline;
    if (leadEl) leadEl.textContent = data.lead;
    if (coverEl) {
        coverEl.src = data.coverImg;
        coverEl.alt = data.headline;
    }
    if (creditsEl) {
        creditsEl.innerHTML = data.credits.map(c => `<li>${c}</li>`).join("");
    }
}
/*phan hinh anh tap chi(gallery V)*/
document.addEventListener("DOMContentLoaded", function () {
    const pages = Array.from(document.querySelectorAll("#magazineSpread .spread-page"));
    const pagesPerSpread = 2;
    const totalSpreads = Math.max(1, Math.ceil(pages.length / pagesPerSpread));
    let currentSpread = 0;

    const indicator = document.getElementById("pageIndicator");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    function updateSpread() {
        const start = currentSpread * pagesPerSpread;
        const end = start + pagesPerSpread;

        pages.forEach((page, index) => {
            if (index >= start && index < end) {
                page.style.removeProperty("display");
                page.style.display = "block";
            } else {
                page.style.setProperty("display", "none", "important");
            }
        });

        if (indicator) indicator.textContent = `Trang ${currentSpread + 1} / ${totalSpreads}`;
        if (prevBtn) prevBtn.disabled = currentSpread === 0;
        if (nextBtn) nextBtn.disabled = currentSpread === totalSpreads - 1;
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (currentSpread > 0) {
                currentSpread--;
                updateSpread();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            if (currentSpread < totalSpreads - 1) {
                currentSpread++;
                updateSpread();
            }
        });
    }

    updateSpread();
});
// Mảng dữ liệu 4 sản phẩm (dễ sửa tên, giá, ảnh, mô tả)//
const items = [
    {
        title: "CRESCENT SHOULDER BAG",
        desc: "Túi đeo vai da trơn màu đen dáng bán nguyệt phong cách Y2K, khóa kim loại bạc.",
        price: "2.450.000₫",
        meta: "Mã SP: #ASA-01 | Kích thước: 24 × 13 × 6 cm",       
    },
    {
        title: "SILVER-HARDWARE MINI BOX",
        desc: "Túi hộp mini phom cứng cáp phối chi tiết kim loại bạc, đi kèm dây xích đeo chéo.",
        price: "2.890.000₫",
        meta: "Mã SP: #ASA-02 | Kích thước: 18 × 12 × 7 cm",
    },
    {
        title: "CROPPED JACKET & PLEATED SKIRT",
        desc: "Set áo khoác dáng ngắn tôn eo phối chân váy xếp ly kiểu Preppy pha Hip-hop.",
        price: "3.150.000₫",
        meta: "Mã SP: #ASA-03 | Kích cỡ: S / M / L",
    },
    {
        title: "RIBBED TOP & CARGO PANTS",
        desc: "Áo thun gân ôm dáng phối cùng quần túi hộp ống rộng đậm chất trình diễn.",
        price: "2.650.000₫",
        meta: "Mã SP: #ASA-04 | Kích cỡ: S / M / L",
    }
];

