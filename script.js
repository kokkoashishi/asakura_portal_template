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


// Object：お店の情報をオブジェクトの配列で管理する
// お店を追加・変更するときは、この shops の中を編集します。
const shops = [
  {
    name: "だんごあん",
    category: "food",
    categoryLabel: "飲食店・和食",
    address: "〒838-0011 福岡県朝倉市秋月野鳥196-2",
    phone: "0946-25-0506",
    link: "https://instagram.com/dangoan0506?igshid=YmMyMTA2M2Y=",
    linkLabel: "Instagramを見る",
    description: "秋月の風景にふれる散策のあとに立ち寄れる和食のお店。",
    mapId: "shop-map-1",
    coordinates: [33.4778052, 130.7028843]
  },
  {
    name: "満月食堂",
    category: "food",
    categoryLabel: "飲食店・定食",
    address: "〒838-0065 福岡県朝倉市一木880",
    phone: "0946-24-5051",
    link: "https://mizuki-shokudo.com/",
    linkLabel: "公式サイトを見る",
    description: "朝倉市一木で、地域の人に親しまれる定食屋。",
    mapId: "shop-map-2",
    coordinates: [33.4027232, 130.6646849]
  },
  {
    name: "Café＆photo haco.",
    category: "cafe",
    categoryLabel: "カフェ・喫茶",
    address: "〒838-0011 福岡県朝倉市秋月野鳥685-1",
    phone: "090-2516-8048",
    link: "https://www.instagram.com/haco_cafephoto?igsh=MWF1bjg1bWNmamg5NA==",
    linkLabel: "Instagramを見る",
    description: "秋月城下町の歴史ある町並みで味わうカフェタイム。",
    mapId: "shop-map-3",
    coordinates: [33.4682766, 130.693753]
  },
  {
    name: "焚間珈琲 TAKUMA COFFEE",
    category: "cafe",
    categoryLabel: "カフェ・喫茶",
    address: "〒838-1303 福岡県朝倉市比良松485-7",
    phone: "0946-23-8696",
    link: "https://www.instagram.com/takuma.coffee_asakura/profilecard/?igsh=MTRtaXZndHhjZGhpOQ==",
    linkLabel: "Instagramを見る",
    description: "比良松エリアでゆっくり過ごせるカフェとドッグラン。",
    mapId: "shop-map-4",
    coordinates: [33.3848746, 130.7262919]
  }
];

// Objectの配列から、お店の紹介カードを作る
const shopList = document.getElementById("shop-list");
const shopFilters = document.querySelectorAll(".shop-filter");

function showShops(category = "all") {
  const filteredShops = category === "all"
    ? shops
    : shops.filter((shop) => shop.category === category);

  shopList.innerHTML = "";

  filteredShops.forEach((shop) => {
    const card = document.createElement("article");
    card.className = "info-card shop-card";

    card.innerHTML = `
      <div class="shop-card-top">
        <span class="photo-tag">${shop.category === "food" ? "FOOD" : "CAFE"}</span>
        <span class="shop-category">${shop.categoryLabel}</span>
      </div>
      <div class="card-body">
        <p class="card-meta">朝倉市のお店</p>
        <h3>${shop.name}</h3>
        <p class="shop-description">${shop.description}</p>
        <p class="shop-detail"><span>住所</span>${shop.address}</p>
        <p class="shop-detail"><span>電話</span><a href="tel:${shop.phone}">${shop.phone}</a></p>
        <a class="text-link shop-external-link" href="${shop.link}" target="_blank" rel="noopener noreferrer">${shop.linkLabel} ↗</a>
        <div class="shop-map-heading">お店の場所</div>
        <div class="shop-map" id="${shop.mapId}" aria-label="${shop.name}の地図"></div>
        <a class="shop-map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.address)}" target="_blank" rel="noopener noreferrer">Googleマップで開く ↗</a>
      </div>
    `;
    shopList.appendChild(card);
  });

  // 表示中のカードに合わせて、個別の地図を順番に作成する
  loadShopMaps(filteredShops);
}

async function loadShopMaps(filteredShops) {
  for (const shop of filteredShops) {
    await createShopMap(shop);
    // 公開住所検索サービスに連続アクセスしすぎないよう少し待つ
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}

// ジャンルボタンを押すと、Objectの配列をfilter()で絞り込む
shopFilters.forEach((button) => {
  button.addEventListener("click", () => {
    shopFilters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    showShops(button.dataset.filter);
  });
});

// 住所または登録済み座標から、各店舗専用のLeaflet地図にピンを表示
async function createShopMap(shop) {
  const mapElement = document.getElementById(shop.mapId);
  if (!mapElement || typeof L === "undefined") return;

  const initialPosition = shop.coordinates || [33.42, 130.66];
  const map = L.map(mapElement).setView(initialPosition, shop.coordinates ? 16 : 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  if (shop.coordinates) {
    L.marker(initialPosition)
      .addTo(map)
      .bindPopup(`<strong>${shop.name}</strong><br>${shop.address}`)
      .openPopup();
    setTimeout(() => map.invalidateSize(), 100);
    return;
  }

  try {
    const query = encodeURIComponent(shop.address.replace(/^〒\d{3}-\d{4}\s*/, ""));
    const response = await fetch(`https://photon.komoot.io/api/?q=${query}&limit=1`);
    if (!response.ok) throw new Error("住所検索に失敗しました");
    const result = await response.json();
    const feature = result.features && result.features[0];

    if (!feature) {
      mapElement.insertAdjacentHTML("afterend", '<p class="map-status">地図上の位置を取得できませんでした。</p>');
      return;
    }

    const [longitude, latitude] = feature.geometry.coordinates;
    map.setView([latitude, longitude], 16);
    L.marker([latitude, longitude])
      .addTo(map)
      .bindPopup(`<strong>${shop.name}</strong><br>${shop.address}`)
      .openPopup();
    setTimeout(() => map.invalidateSize(), 100);
  } catch (error) {
    console.error(`${shop.name}の地図を読み込めませんでした:`, error);
    mapElement.insertAdjacentHTML("afterend", '<p class="map-status">地図上の位置を取得できませんでした。</p>');
  }
}

// 最初は4店舗すべてを表示
showShops();

// Weather：Open-Meteo APIから現在の天気を取得する
// 緯度・経度は朝倉市エリアの位置情報です。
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
