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

// 地域の声：デモ用の画面内追加機能（サーバーへの保存はしません）
const voiceForm = document.getElementById("voiceForm");
const newVoices = document.getElementById("newVoices");

voiceForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("voiceName");
  const messageInput = document.getElementById("voiceMessage");
  const message = messageInput.value.trim();
  const name = nameInput.value.trim() || "地域の方";

  if (!message) return;

  const post = document.createElement("p");
  post.textContent = `「${message}」 — ${name}（投稿プレビュー）`;
  newVoices.prepend(post);

  voiceForm.reset();
});
