/* =========================================================
   1) البيانات
   عشان تضيف مطعم جديد: انسخ سطر واحد وغيّر بياناته.
   وعشان تضيف تصنيف جديد: ضيفه في categories تحت.
   ========================================================= */
const categories = [
  { key: "all",     label: "الكل" },
  { key: "grills",  label: "مشويات" },
  { key: "chicken", label: "فرايد تشيكن" },
  { key: "crepe",   label: "كريب" },
  { key: "pizza",   label: "بيتزا" },
];

// menuImages: مصفوفة بمسارات صور المنيو (تقدر تحط أكتر من صورة للمطعم الواحد)
// مثال: menuImages: ["images/menus/amir-1.jpg", "images/menus/amir-2.jpg"]
const restaurants = [
  { id: 1,  name: "pak pak🐔",  img:"445707173_778963777659625_6236563415329810826_n.jpg" ,  category: "chicken",  phone1: "01012786883",phone2: "01104187272", address: "ش عاطف بركات", rating: 4.5, menuImages: ["642790481_1231286525760679_6902190202632386770_n.jpg","642790481_1231286525760679_6902190202632386770_n.jpg"] },
  { id: 2,  name: "chicken gold🐔",img:"chicken gold/777396568_1049996568003175_318760252930595502_n.jpg"  ,  category: "chicken",  phone1: "01271155140",phone2: "01043060718", address: "شارع الصابحة",   rating: 4.2, menuImages: ["chicken gold/776627924_1051707307832101_8773365597123344263_n.jpg"] },
  { id: 3,  name: "كريسبي تشيكن",    category: "chicken", phone1: "01000000003", address: "شارع النيل",      rating: 4.0, menuImages: ["images/menus/menu-3.svg"] },
  { id: 4,  name: "دجاجة الريف",     category: "chicken", phone1: "01000000004", address: "شارع الجامعة",    rating: 3.8, menuImages: ["images/menus/menu-4.svg"] },
  { id: 5,  name: "كريب لاند",       category: "crepe",   phone1: "01000000005", address: "الكورنيش",        rating: 4.6, menuImages: ["images/menus/menu-5.svg"] },
  { id: 6,  name: "سويت كريب",       category: "crepe",   phone1: "01000000006", address: "شارع الجمهورية", rating: 4.1, menuImages: ["images/menus/menu-6.svg"] },
  { id: 7,  name: "بيتزا هوم",       category: "pizza",   phone1: "01000000007", address: "شارع المحافظة",  rating: 4.3, menuImages: ["images/menus/menu-7.svg"] },
  { id: 8,  name: "بيتزا الإيطالي",  category: "pizza",   phone1: "01000000008", address: "ميدان المحطة",   rating: 4.7, menuImages: ["images/menus/menu-8.svg"] },
];

/* =========================================================
   2) الحالة (State)
   دول المتغيرين اللي بيتحكموا في اللي بيظهر على الشاشة.
   ========================================================= */
let activeCategory = "all";
let searchText = "";

/* =========================================================
   3) عناصر الصفحة
   ========================================================= */
const filtersEl = document.getElementById("filters");
const listEl = document.getElementById("restaurantList");
const countEl = document.getElementById("resultCount");
const searchEl = document.getElementById("searchInput");
const modalEl = document.getElementById("detailsModal");
const modalContentEl = document.getElementById("modalContent");

/* =========================================================
   4) الدوال
   ========================================================= */

// تجيب اسم التصنيف بالعربي من الـ key
function getCategoryLabel(key) {
  const found = categories.find(c => c.key === key);
  return found ? found.label : key;
}

// تفلتر المطاعم حسب التصنيف المختار + كلمة البحث
function getFilteredRestaurants() {
  return restaurants.filter(r => {
    const matchCategory = activeCategory === "all" || r.category === activeCategory;
    const matchSearch = r.name.includes(searchText.trim());
    return matchCategory && matchSearch;
  });
}

// ترسم أزرار التصنيفات
function renderFilters() {
  filtersEl.innerHTML = categories.map(c => `
    <button class="filter-btn ${c.key === activeCategory ? "active" : ""}" data-category="${c.key}">
      ${c.label}
    </button>
  `).join("");
}

// ترسم كروت المطاعم
function renderRestaurants() {
  const list = getFilteredRestaurants();

  countEl.textContent = `عدد النتائج: ${list.length}`;

  if (list.length === 0) {
    listEl.innerHTML = `<p class="empty">مفيش مطاعم مطابقة. جرّب تصنيف تاني أو كلمة بحث مختلفة.</p>`;
    return;
  }

  listEl.innerHTML = list.map(r => `
    <article class="card" data-id="${r.id}" tabindex="0" role="button">
      <h3>${r.name}</h3>
      <img class="restaurant-img" src="${r.img}" alt="صورة ${r.name}" loading="lazy"
      <span class="tag">${getCategoryLabel(r.category)}</span>
      <p>${r.address}</p>
      <p class="rating">★ ${r.rating}</p>
      <p class="more">شوف المنيو والرقم</p>
    </article>
  `).join("");
}

// بتفتح نافذة التفاصيل لمطعم معين
function openDetails(id) {
  const r = restaurants.find(item => item.id === id);
  if (!r) return;

  modalContentEl.innerHTML = `
    <div class="modal-head">
      <button class="close-btn" aria-label="إغلاق">×</button>
      <h2>${r.name}</h2>
      <p>${getCategoryLabel(r.category)} · ${r.address}</p>
    </div>
    <div class="modal-body">
      <h3>المنيو</h3>
      <div class="menu-images">
        ${
          r.menuImages && r.menuImages.length
            ? r.menuImages.map((src, i) => `
                <img src="${src}" alt="منيو ${r.name} - صفحة ${i + 1}" loading="lazy"
                     onerror="this.replaceWith(Object.assign(document.createElement('p'), { className: 'img-missing', textContent: 'صورة المنيو غير موجودة: ${src}' }))">
              `).join("")
            : `<p class="img-missing">المنيو هيتضاف قريباً.</p>`
        }
      </div>
      <a class="call-btn" href="tel:${r.phone1}">اتصل بالمطعم: ${r.phone1}</a>
      <a class="call-btn" href="tel:${r.phone2}">اتصل بالمطعم: ${r.phone2}</a>
    </div>
  `;

  modalEl.showModal(); // دي بتفتح الـ dialog، والزرار Esc بيقفله لوحده
}

// بتحدّث الصفحة كلها
function updateUI() {
  renderFilters();
  renderRestaurants();
}

/* =========================================================
   5) الأحداث (Events)
   ========================================================= */

// ضغطة على زرار تصنيف
filtersEl.addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  updateUI();
});

// الكتابة في خانة البحث
searchEl.addEventListener("input", e => {
  searchText = e.target.value;
  renderRestaurants();
});

// ضغطة على كارت مطعم (أو Enter لو واقف عليه بالكيبورد)
listEl.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (card) openDetails(Number(card.dataset.id));
});
listEl.addEventListener("keydown", e => {
  const card = e.target.closest(".card");
  if (card && e.key === "Enter") openDetails(Number(card.dataset.id));
});

// قفل النافذة: زرار × أو الضغط على الخلفية
modalEl.addEventListener("click", e => {
  if (e.target === modalEl || e.target.closest(".close-btn")) modalEl.close();
});

/* =========================================================
   6) التشغيل أول مرة
   ========================================================= */
updateUI();