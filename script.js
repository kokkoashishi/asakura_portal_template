// モバイル用ナビゲーション
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// メニューを選んだら閉じる
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Gallery：写真をクリックして拡大し、前後の写真へ移動する
const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const galleryModal = document.getElementById("galleryModal");
const galleryModalImage = document.getElementById("galleryModalImage");
const galleryCaption = document.getElementById("galleryCaption");
const galleryClose = document.getElementById("galleryClose");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");
let currentGalleryIndex = 0;

function showGalleryImage(index) {
  // 配列の最後・最初を越えたときに、反対側へ戻る
  currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentGalleryIndex];
  galleryModalImage.src = item.dataset.full;
  galleryModalImage.alt = item.querySelector("img").alt;
  galleryCaption.textContent = item.dataset.caption;
}

function openGallery(index) {
  showGalleryImage(index);
  galleryModal.classList.add("open");
  galleryModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeGallery() {
  galleryModal.classList.remove("open");
  galleryModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => openGallery(index));
});
galleryClose.addEventListener("click", closeGallery);
galleryPrev.addEventListener("click", () => showGalleryImage(currentGalleryIndex - 1));
galleryNext.addEventListener("click", () => showGalleryImage(currentGalleryIndex + 1));

// 写真の外側（暗い背景）をクリックして閉じる
galleryModal.addEventListener("click", (event) => {
  if (event.target === galleryModal) closeGallery();
});

// キーボードの左右キー・Escapeキーにも対応
document.addEventListener("keydown", (event) => {
  if (!galleryModal.classList.contains("open")) return;
  if (event.key === "Escape") closeGallery();
  if (event.key === "ArrowLeft") showGalleryImage(currentGalleryIndex - 1);
  if (event.key === "ArrowRight") showGalleryImage(currentGalleryIndex + 1);
});
