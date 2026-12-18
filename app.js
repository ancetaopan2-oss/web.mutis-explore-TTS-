/* =====================================================
   MUTIS EXPLORE - INTERAKSI WEBSITE
   Navigasi halaman, pilihan rute, peta, grafik, asisten.
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupRouteSelector();
  setupMap();
  setupElevation();
  setupAssistant();
  setupMobileMenu();

  // Render awal hanya jika elemen target tersedia (mencegah crash di halaman Leaflet/custom)
  if (typeof ROUTE_DATA !== "undefined") {
    renderRoute("A");
    renderMap("A");
  }
  if (typeof ELEVATION_DATA !== "undefined" && document.getElementById("routePath")) {
    renderElevation("A");
  }
});

/* ---------- 1. NAVIGASI ANTAR-HALAMAN ---------- */
function showPage(pageName) {
  if (!pageName) return;

  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));

  const targetPage = document.getElementById(`page-${pageName}`);
  const targetLink = document.querySelector(`.nav-link[data-page="${pageName}"]`);

  if (targetPage) targetPage.classList.add("active");
  if (targetLink) targetLink.classList.add("active");

  const titles = {
    beranda: "Jelajahi Keindahan Gunung Mutis",
    profil: "Profil Gunung Mutis",
    jalur: "Jalur Pendakian",
    peta: "Peta Navigasi GPS",
    elevasi: "Profil Elevasi",
    persiapan: "Persiapan Pendakian",
    galeri: "Galeri Gunung Mutis",
    "virtual-lab": "Virtual Lab Multimedia",
    "simulasi-3d": "Simulasi 3D: Jalur, Persiapan & Evakuasi",
    asisten: "Asisten Digital",
    "tentang-kelompok": "Tentang Kelompok"
  };

  const pageTitleEl = document.getElementById("pageTitle");
  if (pageTitleEl) {
    pageTitleEl.textContent = titles[pageName] || "Mutis Explore";
  }

  const sidebarEl = document.getElementById("sidebar");
  if (sidebarEl) sidebarEl.classList.remove("open");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupNavigation() {
  document.querySelectorAll(".nav-link").forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.page));
  });

  document.querySelectorAll("[data-go]").forEach(element => {
    element.addEventListener("click", () => showPage(element.dataset.go));
  });

  const brandEl = document.querySelector(".brand");
  if (brandEl) {
    brandEl.addEventListener("click", event => {
      event.preventDefault();
      showPage("beranda");
    });
  }
}

/* ---------- 2. PILIHAN DAN INFORMASI RUTE ---------- */
function setupRouteSelector() {
  const selectEl = document.getElementById("routeSelect");
  if (!selectEl) return;

  selectEl.addEventListener("change", event => {
    renderRoute(event.target.value);
  });
}

function renderRoute(routeKey) {
  if (typeof ROUTE_DATA === "undefined") return;
  const route = ROUTE_DATA[routeKey];
  if (!route) return;

  const nameEl = document.getElementById("routeName");
  const descEl = document.getElementById("routeDescription");
  const statsEl = document.getElementById("routeStats");
  const stopsEl = document.getElementById("routeStops");
  const safetyEl = document.getElementById("routeSafety");

  if (nameEl) nameEl.textContent = route.name;
  if (descEl) descEl.textContent = route.description;

  if (statsEl) {
    statsEl.innerHTML = `
      <div class="stat-card"><span>JARAK</span><strong>${escapeHTML(route.distance)}</strong></div>
      <div class="stat-card"><span>ESTIMASI WAKTU</span><strong>${escapeHTML(route.duration)}</strong></div>
      <div class="stat-card"><span>ELEVASI</span><strong>${escapeHTML(route.elevation)}</strong></div>
    `;
  }

  if (stopsEl) {
    stopsEl.innerHTML = route.stops
      .map(stop => `<li><strong>${escapeHTML(stop.name)}</strong><br>${escapeHTML(stop.detail)}</li>`)
      .join("");
  }

  if (safetyEl) {
    safetyEl.innerHTML = route.safety
      .map(note => `<li>${escapeHTML(note)}</li>`)
      .join("");
  }
}

/* ---------- 3. PETA SVG INTERAKTIF (AMAN JIKA PAKAI LEAFLET) ---------- */
function setupMap() {
  const mapSelect = document.getElementById("mapRouteSelect");
  if (!mapSelect) return;

  mapSelect.addEventListener("change", event => {
    renderMap(event.target.value);
  });
}

function renderMap(routeKey) {
  if (typeof ROUTE_DATA === "undefined") return;
  const route = ROUTE_DATA[routeKey];
  const pointsGroup = document.getElementById("routePoints");
  const routePathEl = document.getElementById("routePath");

  // Jika index.html memakai Leaflet (#mutisGpsMap) tanpa #routePath, lewati renderer SVG
  if (!route || !pointsGroup || !routePathEl) return;

  const path = route.stops.map((point, index) =>
    `${index === 0 ? "M" : "L"}${point.x} ${point.y}`
  ).join(" ");

  routePathEl.setAttribute("d", path);

  pointsGroup.innerHTML = route.stops.map((point, index) => `
    <g class="map-point ${index === 0 ? "selected" : ""}" data-index="${index}" tabindex="0" role="button" aria-label="${escapeHTML(point.name)}">
      <circle cx="${point.x}" cy="${point.y}" r="13"></circle>
      <text x="${point.x + 17}" y="${point.y - 15}">${index + 1}. ${escapeHTML(point.name)}</text>
    </g>
  `).join("");

  pointsGroup.querySelectorAll(".map-point").forEach(pointElement => {
    const selectPoint = () => {
      pointsGroup.querySelectorAll(".map-point").forEach(item => item.classList.remove("selected"));
      pointElement.classList.add("selected");
      showPointInfo(route, Number(pointElement.dataset.index));
    };
    pointElement.addEventListener("click", selectPoint);
    pointElement.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectPoint();
      }
    });
  });

  showPointInfo(route, 0);
}

function showPointInfo(route, index) {
  const point = route.stops[index];
  if (!point) return;

  const nameEl = document.getElementById("pointName");
  const descEl = document.getElementById("pointDescription");
  const metaEl = document.getElementById("pointMeta");

  if (nameEl) nameEl.textContent = point.name;
  if (descEl) descEl.textContent = point.detail;
  if (metaEl) {
    metaEl.textContent = `Jarak: ${point.distance} · Elevasi: ${point.elevation}`;
  }
}

/* ---------- 4. GRAFIK PROFIL ELEVASI ---------- */
function setupElevation() {
  const elevSelect = document.getElementById("elevationRouteSelect");
  if (!elevSelect) return;

  elevSelect.addEventListener("change", event => {
    renderElevation(event.target.value);
  });
}

function renderElevation(routeKey) {
  if (typeof ELEVATION_DATA === "undefined") return;
  const values = ELEVATION_DATA[routeKey];
  const svg = document.getElementById("elevationChart");
  if (!values || !svg) return;

  const titleEl = document.getElementById("elevationTitle");
  if (titleEl) titleEl.textContent = `Profil Elevasi Jalur ${routeKey} (Simulasi)`;

  const min = Math.min(...values) - 100;
  const max = Math.max(...values) + 100;
  const left = 55, right = 675, top = 25, bottom = 245;

  const points = values.map((value, index) => {
    const x = left + (index / (values.length - 1)) * (right - left);
    const y = bottom - ((value - min) / (max - min)) * (bottom - top);
    return { x, y, value };
  });

  const linePath = points.map((point, index) =>
    `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
  ).join(" ");
  const areaPath = `${linePath} L ${right} ${bottom} L ${left} ${bottom} Z`;

  const gridLines = [0, 1, 2, 3].map(index => {
    const y = top + index * ((bottom - top) / 3);
    return `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#dfe8dd" stroke-dasharray="4 5"/>
            <text x="8" y="${y + 4}" fill="#718076" font-size="11">${Math.round(max - index * ((max - min) / 3))} m*</text>`;
  }).join("");

  const circles = points.map((point, index) =>
    `<circle cx="${point.x}" cy="${point.y}" r="5" fill="#39734b" stroke="white" stroke-width="2"/>
     <text x="${point.x}" y="${point.y - 13}" text-anchor="middle" fill="#294d35" font-size="11">${point.value}*</text>
     <text x="${point.x}" y="270" text-anchor="middle" fill="#718076" font-size="10">Titik ${index + 1}</text>`
  ).join("");

  svg.innerHTML = `
    ${gridLines}
    <path d="${areaPath}" fill="#b8d89c" opacity=".38"/>
    <path d="${linePath}" fill="none" stroke="#39734b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    ${circles}
    <text x="350" y="296" text-anchor="middle" fill="#718076" font-size="11">Urutan titik perjalanan (simulasi)</text>
  `;
}

/* ---------- 5. ASISTEN DIGITAL MODE DEMO ---------- */
function setupAssistant() {
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  if (!form || !input) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    sendMessage(input.value);
    input.value = "";
  });

  document.querySelectorAll("[data-prompt]").forEach(button => {
    button.addEventListener("click", () => sendMessage(button.dataset.prompt));
  });
}

function sendMessage(message) {
  const cleanMessage = String(message || "").trim();
  if (!cleanMessage) return;

  addChatBubble(cleanMessage, "user");
  const text = cleanMessage.toLowerCase();
  let answer = "";

  if (text.includes("perlengkapan")) {
    answer = "Perlengkapan umum antara lain tas, alas kaki yang sesuai, pakaian hangat, jas hujan, air minum, makanan, lampu senter, dan P3K. Sesuaikan dengan kondisi dan arahan pengelola.";
  } else if (text.includes("peta")) {
    answer = "Buka menu Peta Navigasi. Pilih Jalur A atau Jalur B yang masih berupa simulasi, kemudian klik titik pada peta untuk melihat keterangannya.";
  } else if (text.includes("keselamatan") || text.includes("aman")) {
    answer = "Periksa cuaca, ikuti jalur dan aturan pengelola, jangan berpisah dari kelompok, bawa perlengkapan darurat, serta batalkan perjalanan jika kondisi tidak aman.";
  } else if (text.includes("jalur") || text.includes("rute")) {
    answer = "Buka menu Jalur Pendakian untuk melihat contoh pilihan rute. Informasi jarak, waktu, dan titik jalur belum merupakan data resmi.";
  } else if (text.includes("elevasi") || text.includes("ketinggian")) {
    answer = "Buka menu Profil Elevasi untuk melihat grafik simulasi perubahan ketinggian. Angka pada grafik bukan hasil pengukuran lapangan.";
  } else if (text.includes("adat") || text.includes("etika")) {
    answer = "Hormati aturan adat setempat, melapor ke pengelola atau pemandu lokal, tetap di jalur resmi, serta bawa turun seluruh sampah (zero waste).";
  } else {
    answer = "Maaf, saya belum memiliki informasi untuk pertanyaan tersebut. Coba tanyakan tentang jalur, peta, elevasi, perlengkapan, adat, atau keselamatan. Informasi lapangan terkini harus diperiksa melalui sumber resmi.";
  }

  window.setTimeout(() => addChatBubble(answer, "bot"), 250);
}

function addChatBubble(message, type) {
  const chatArea = document.getElementById("chatArea");
  if (!chatArea) return;

  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${type}`;
  bubble.textContent = message;
  chatArea.appendChild(bubble);
  chatArea.scrollTop = chatArea.scrollHeight;
}

/* ---------- 6. MENU UNTUK LAYAR HP ---------- */
function setupMobileMenu() {
  const menuBtn = document.getElementById("mobileMenu");
  const sidebarEl = document.getElementById("sidebar");
  if (!menuBtn || !sidebarEl) return;

  menuBtn.addEventListener("click", event => {
    event.stopPropagation();
    sidebarEl.classList.toggle("open");
  });

  // Tutup sidebar saat klik di luar menu pada layar kecil
  document.addEventListener("click", event => {
    if (!sidebarEl.classList.contains("open")) return;
    if (!sidebarEl.contains(event.target) && !menuBtn.contains(event.target)) {
      sidebarEl.classList.remove("open");
    }
  });
}

/* ---------- 7. FUNGSI BANTU KEAMANAN TEKS ---------- */
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}