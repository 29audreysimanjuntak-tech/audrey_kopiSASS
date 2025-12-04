// DATA 15 KOPI: setiap item punya nama, emoji, bahan, kandungan (ringkas), personality (deskripsi panjang)
const coffees = [
  {
    id: "espresso",
    name: "Espresso",
    emoji: "☕️",
    ingredients: ["Biji kopi sangrai", "Air panas (ekstraksi singkat)"],
    content: "Kafein tinggi per volume, antioksidan, rasa pekat dan penuh body.",
    personality: "Tegas, fokus, tidak suka basa-basi. Kamu efisien dan suka hasil yang cepat."
  },
  {
    id: "americano",
    name: "Americano",
    emoji: "💧",
    ingredients: ["Espresso", "Air panas ditambahkan"],
    content: "Rasa kopi yang ringan dengan kafein sedang, rendah kalori jika tanpa gula.",
    personality: "Praktis, simpel, dan tenang. Kamu suka hal yang straightforward."
  },
  {
    id: "latte",
    name: "Latte",
    emoji: "🥛",
    ingredients: ["Espresso", "Susu steamed", "Sedikit busa"],
    content: "Sumber kalsium dari susu; rasa creamy dan lembut.",
    personality: "Hangat, penyayang, dan mudah bergaul. Kamu menghargai kenyamanan."
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    emoji: "☁️",
    ingredients: ["Espresso", "Susu steamed", "Busa tebal"],
    content: "Rasa seimbang antara kopi & susu; cocok untuk suasana santai.",
    personality: "Kreatif, ekspresif, dan suka tampilan estetik."
  },
  {
    id: "macchiato",
    name: "Macchiato",
    emoji: "🔖",
    ingredients: ["Espresso", "Tetesan susu"],
    content: "Kaya aroma, kafein terasa kuat; porsi kecil tapi tajam.",
    personality: "Berani, spontan, dan percaya diri — suka tantangan kecil."
  },
  {
    id: "mocha",
    name: "Mocha",
    emoji: "🍫",
    ingredients: ["Espresso", "Cokelat", "Susu"],
    content: "Mengandung kafein + antioksidan dari cokelat; mood booster.",
    personality: "Ceria, playful, dan suka hal manis dalam hidup."
  },
  {
    id: "flatwhite",
    name: "Flat White",
    emoji: "🎯",
    ingredients: ["Espresso", "Microfoam susu"],
    content: "Tekstur halus dengan kafein moderat; rasa lebih pekat dari latte.",
    personality: "Rapi, elegan, detail-oriented. Kamu menghargai kualitas."
  },
  {
    id: "affogato",
    name: "Affogato",
    emoji: "🍨",
    ingredients: ["Espresso panas", "Es krim vanilla"],
    content: "Perpaduan panas-dingin; lebih dessert daripada minuman biasa.",
    personality: "Unik, spontan, dan romantis — penuh kejutan manis."
  },
  {
    id: "coldbrew",
    name: "Cold Brew",
    emoji: "❄️",
    ingredients: ["Bubuk kopi", "Air dingin (seduhan lama)"],
    content: "Asam rendah, rasa halus, kafein stabil tergantung takaran.",
    personality: "Kalem, modern, dan effortless. Kamu mengikuti tren dengan santai."
  },
  {
    id: "frappuccino",
    name: "Frappuccino",
    emoji: "🧊",
    ingredients: ["Espresso/kopi instan", "Es", "Susu", "Syrup"],
    content: "Cenderung manis & tinggi gula; cocok jadi treat.",
    personality: "Enerjik, sosial, suka tampil dan bersenang-senang."
  },
  {
    id: "vietnamdrip",
    name: "Vietnam Drip",
    emoji: "🇻🇳",
    ingredients: ["Biji kopi kuat", "Susu kental manis", "Alat dripper Vietnam"],
    content: "Rasa manis & kuat; kafein tinggi jika takaran kuat.",
    personality: "Misterius, penuh karakter, dan punya selera unik."
  },
  {
    id: "kopitubruk",
    name: "Kopi Tubruk",
    emoji: "🫖",
    ingredients: ["Bubuk kopi kasar", "Air panas (langsung diseduh)"],
    content: "Tradisional, terkesan kuat & kental; natural tanpa filter.",
    personality: "Apa adanya, jujur, dan menghargai akar budaya."
  },
  {
    id: "caramellatte",
    name: "Caramel Latte",
    emoji: "🍯",
    ingredients: ["Espresso", "Susu", "Sirup caramel"],
    content: "Manis, creamy; mood booster, pilih yang balance agar tak berlebihan gula.",
    personality: "Ramah, hangat, optimis — suka membuat suasana manis."
  },
  {
    id: "hazelnut",
    name: "Hazelnut Coffee",
    emoji: "🌰",
    ingredients: ["Espresso", "Syrup hazelnut", "Susu"],
    content: "Aroma kacang yang menenangkan; cocok untuk relaksasi.",
    personality: "Friendly, easy-going, dan hangat dalam pergaulan."
  },
  {
    id: "matchalatte",
    name: "Matcha Latte",
    emoji: "🍵",
    ingredients: ["Bubuk matcha", "Susu", "Air panas"],
    content: "Bukan kopi — kaya antioksidan, L-theanine untuk fokus & ketenangan.",
    personality: "Tenang, terpusat, suka keseimbangan dan kesehatan."
  }
];

// ---------- RENDERING HALAMAN MENU ----------
const grid = document.getElementById("coffeeGrid");
function renderMenu(){
  if(!grid) return;
  grid.innerHTML = "";
  coffees.forEach(co => {
    const tile = document.createElement("div");
    tile.className = "coffee-tile";
    tile.innerHTML = `
      <div class="coffee-emoji">${co.emoji}</div>
      <div class="coffee-name">${co.name}</div>
      <div class="coffee-sub muted">Klik untuk lihat detail</div>
    `;
    tile.addEventListener("click", ()=> openDetail(co.id));
    grid.appendChild(tile);
  });
}

// ---------- NAVIGATION (simple SPA) ----------
function showOnly(sectionId){
  document.querySelectorAll(".page").forEach(p=> p.classList.add("hidden"));
  const el = document.getElementById(sectionId);
  if(el) el.classList.remove("hidden");
  // scroll top a bit for UX
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function navigateTo(id){
  showOnly(id);
  history.pushState({ page:id }, "", id === "home" ? "/" : "/#"+id );
}
function goHome(){ navigateTo('home'); }
function toggleMobileNav(){ // small mobile quick open
  const nav = document.querySelector(".nav");
  if(!nav) return;
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

// ---------- DETAIL PAGE: render & pushState ----------
const detailContent = document.getElementById("detailContent");
function openDetail(id){
  const item = coffees.find(c => c.id === id);
  if(!item) return;
  // build HTML
  detailContent.innerHTML = `
    <div class="detail-header">
      <div class="detail-emoji">${item.emoji}</div>
      <div>
        <div class="detail-title">${item.name}</div>
        <div class="muted">Pilihan kopi & interpretasi kepribadian</div>
      </div>
    </div>

    <div class="detail-section">
      <div class="box">
        <h4>Bahan / Resep Singkat</h4>
        <ul>
          ${item.ingredients.map(i=>`<li>${i}</li>`).join("")}
        </ul>
      </div>

      <div class="box">
        <h4>Kandungan & Manfaat</h4>
        <p>${item.content}</p>
      </div>

      <div class="box">
        <h4>Kepribadian Jika Kamu Suka ${item.name}</h4>
        <p class="personality">${item.personality}</p>
      </div>

      <div class="box">
        <h4>Tips Singkat</h4>
        <p class="muted">Cobalah variasi, nikmati tanpa gula dulu untuk memahami rasa dasar. Interpretasi kepribadian di sini untuk seru-seruan — jangan terlalu serius 🤗</p>
      </div>
    </div>
  `;
  // show detail page
  showOnly('detail');
  // push state with query-like path so terasa seperti pindah halaman
  const url = `/?coffee=${encodeURIComponent(item.id)}`;
  history.pushState({ coffee: item.id }, `${item.name}`, url);
  // scroll top
  window.scrollTo({ top:0, behavior:"smooth" });
}

// go back to previous (or to menu)
function goBack(){
  // prefer history.back if there's history
  if(history.state && history.state.coffee){
    // if came from previous, go to menu
    navigateTo('menu');
    history.replaceState({ page:'menu' }, "", "/#menu");
  } else {
    window.history.back();
  }
}

// handle direct-linking on load (if url has ?coffee=...)
function handleInitialLoad(){
  renderMenu();
  // check hash or query
  const q = new URL(location.href);
  const coffeeParam = q.searchParams.get("coffee");
  if(coffeeParam){
    // open that coffee if exists
    const exists = coffees.some(c=>c.id === coffeeParam);
    if(exists) openDetail(coffeeParam);
    else navigateTo('home');
    return;
  }
  // use hash fallback
  const hash = location.hash.replace("#","");
  if(hash && document.getElementById(hash)) {
    showOnly(hash);
    return;
  }
  // default home
  navigateTo('home');
}

// handle popstate (back/forward)
window.addEventListener("popstate", (e)=>{
  // if popstate has coffee data -> show detail
  if(e.state && e.state.coffee){
    openDetail(e.state.coffee);
  } else if(e.state && e.state.page){
    showOnly(e.state.page);
  } else {
    // fallback to hash or home
    const hash = location.hash.replace("#","");
    if(hash && document.getElementById(hash)) showOnly(hash);
    else showOnly('home');
  }
});

// init
document.addEventListener("DOMContentLoaded", handleInitialLoad);
