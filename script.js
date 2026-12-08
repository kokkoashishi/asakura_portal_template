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


// Map：Leafletを使って、おすすめのお店・観光スポットを地図に表示する
// 店名・場所を変更するときは、この locations の配列を編集します。
const locations = [
  {
    name: "喫茶 こもれび",
    category: "カフェ・飲食店",
    coordinates: [33.4230, 130.6650],
    description: "季節の飲みものを楽しめる小さな喫茶店。",
    type: "cafe"
  },
  {
    name: "まちかどベーカリー",
    category: "カフェ・飲食店",
    coordinates: [33.4185, 130.6575],
    description: "焼きたてパンが人気のお店。",
    type: "cafe"
  },
  {
    name: "花と暮らし みどり",
    category: "カフェ・飲食店",
    coordinates: [33.4280, 130.6720],
    description: "花や雑貨を扱う、町の小さなお店。",
    type: "cafe"
  },
  {
    name: "秋月の町並み",
    category: "観光・おでかけスポット",
    coordinates: [33.4630, 130.6880],
    description: "歴史ある町並みを散策できるスポット。",
    type: "spot"
  },
  {
    name: "三連水車の里",
    category: "観光・おでかけスポット",
    coordinates: [33.3650, 130.7350],
    description: "水車や周辺の風景を楽しめるスポット。",
    type: "spot"
  }
];

const mapElement = document.getElementById("map");
if (mapElement && typeof L !== "undefined") {
  const map = L.map("map");

  // OpenStreetMapの地図タイルを表示
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  // お店と観光スポットでマーカーの色を分ける
  locations.forEach((location) => {
    const markerColor = location.type === "cafe" ? "#c58b54" : "#6f8b68";

    L.circleMarker(location.coordinates, {
      radius: 9,
      color: "#ffffff",
      weight: 3,
      fillColor: markerColor,
      fillOpacity: 1
    })
      .addTo(map)
      .bindPopup(
        `<strong>${location.name}</strong><br>${location.category}<br>${location.description}`
      );
  });

  // 登録した場所がすべて見える範囲に地図を調整
  map.fitBounds(locations.map((location) => location.coordinates), {
    padding: [35, 35]
  });
}


// Weather：Open-Meteo APIから現在の天気を取得する
// 緯度・経度は朝倉エリアのサンプル。別の町にする場合はここを変更します。
const latitude = 33.423;
const longitude = 130.665;
const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=Asia%2FTokyo`;

const weatherButton = document.getElementById("get-weather-btn");
const iconElem = document.getElementById("weather-icon");
const textElem = document.getElementById("weather-text");
const tempElem = document.getElementById("temperature");
const updatedElem = document.getElementById("weather-updated");

const weatherCodes = {
  0: { text: "快晴", icon: "☀️" },
  1: { text: "晴れ", icon: "🌤️" },
  2: { text: "一部曇り", icon: "⛅" },
  3: { text: "曇り", icon: "☁️" },
  45: { text: "霧", icon: "🌫️" },
  48: { text: "着氷性の霧", icon: "🌫️" },
  51: { text: "弱い霧雨", icon: "🌦️" },
  53: { text: "霧雨", icon: "🌦️" },
  55: { text: "強い霧雨", icon: "🌧️" },
  56: { text: "弱い着氷性霧雨", icon: "🌧️" },
  57: { text: "強い着氷性霧雨", icon: "🌧️" },
  61: { text: "小雨", icon: "🌧️" },
  63: { text: "雨", icon: "🌧️" },
  65: { text: "大雨", icon: "🌧️" },
  66: { text: "弱い着氷性の雨", icon: "🌧️" },
  67: { text: "強い着氷性の雨", icon: "🌧️" },
  71: { text: "弱い雪", icon: "🌨️" },
  73: { text: "雪", icon: "🌨️" },
  75: { text: "大雪", icon: "🌨️" },
  77: { text: "雪粒", icon: "🌨️" },
  80: { text: "弱いにわか雨", icon: "🌦️" },
  81: { text: "にわか雨", icon: "🌧️" },
  82: { text: "激しいにわか雨", icon: "⛈️" },
  85: { text: "弱いにわか雪", icon: "🌨️" },
  86: { text: "強いにわか雪", icon: "🌨️" },
  95: { text: "雷雨", icon: "⛈️" },
  96: { text: "ひょうを伴う雷雨", icon: "⛈️" },
  99: { text: "激しいひょうを伴う雷雨", icon: "⛈️" }
};

async function fetchWeather() {
  iconElem.textContent = "⏳";
  textElem.textContent = "天気情報を取得中...";
  tempElem.textContent = "--℃";
  updatedElem.textContent = "しばらくお待ちください。";
  weatherButton.disabled = true;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error("天気情報を取得できませんでした。");
    }

    const data = await response.json();
    const current = data.current;
    const weatherInfo = weatherCodes[current.weather_code] || {
      text: "不明",
      icon: "?"
    };

    iconElem.textContent = weatherInfo.icon;
    textElem.textContent = weatherInfo.text;
    tempElem.textContent = `${current.temperature_2m}℃`;
    updatedElem.textContent = `更新時刻：${current.time.replace("T", " ")}`;
  } catch (error) {
    console.error("天気情報の取得に失敗しました:", error);
    iconElem.textContent = "⚠️";
    textElem.textContent = "天気情報を取得できませんでした";
    updatedElem.textContent = "通信環境を確認して、もう一度お試しください。";
  } finally {
    weatherButton.disabled = false;
  }
}

if (weatherButton) {
  weatherButton.addEventListener("click", fetchWeather);
}
