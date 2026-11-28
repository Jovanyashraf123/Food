/* =========================================================
   1) البيانات
   عشان تضيف مطعم جديد: انسخ سطر واحد وغيّر بياناته.
   وعشان تضيف تصنيف جديد: ضيفه في categories تحت.
   ========================================================= */
const categories = [
  { key: "all",     label: "الكل🍔" },
  { key: "offers", label: "العروض🔥" },
  { key: "chicken", label: "فرايد تشيكن🍗" },
  { key: "crepe",   label: "كريب و بيتزا🍕" },
  { key: "tk",  label: "كبده وسجق🌭" },
];



// menuImages: مصفوفة بمسارات صور المنيو (تقدر تحط أكتر من صورة للمطعم الواحد)
// مثال: menuImages: ["images/menus/amir-1.jpg", "images/menus/amir-2.jpg"]
const restaurants = [
  { id: 1,  name: "pak pak🐔",  img:"pak pak/445707173_778963777659625_6236563415329810826_n.jpg" ,  category: "chicken",  phone1: "01012786883",phone2: "01104187272", address: "ش عاطف بركات", rating: 4.5, menuImages: ["pak pak/642790481_1231286525760679_6902190202632386770_n.jpg","pak pak/642790481_1231286525760679_6902190202632386770_n.jpg"] ,offerImages: ["pak pak/3ard.jpg"]},
  { id: 2,  name: "chicken gold🐔",img:"chicken gold/777396568_1049996568003175_318760252930595502_n.jpg"  ,  category: "chicken",  phone1: "01271155140",phone2: "01043060718", address: "شارع الصابحة",   rating: 4.2, menuImages: ["chicken gold/776627924_1051707307832101_8773365597123344263_n.jpg"] },
  { id: 3,  name: "groza🐔",  img:"Groza/profile.jpg"  ,  category: "chicken", phone1: "01014010556", phone2: "01284111012",address: "امام جامع المجيدي",      rating: 4.0, menuImages: ["Groza/1.jpg","Groza/2.jpg"] },
  { id: 4,  name: "أيمن🍔", img:"ايمن/Gemini_Generated_Image_ucom1bucom1bucom.jfif"  ,    category: "crepe", phone1: "01090751710",phone2: "01140008535", address: "ميدان الثانويه بنات",    rating: 3.8, menuImages: ["ايمن/1.jpg","ايمن/2.jpg"] },
  { id: 5,  name: "ابو يوسف🍔",  img:"abo yousef/profile.jpg"  ,     category: "crepe",   phone1: "01004067743",phone2: "01286610995", address: "شارع الصابحه",        rating: 4.6, menuImages: ["abo yousef/671876787_1459403192312602_5963475134774213872_n.jpg"] },
  { id: 6,  name: "ياسين🍔",  img:"yassen/profile.jpg"  ,      category: "crepe",   phone1: "01152200201",  phone2: "01203139394",address: "شارع خمسة", rating: 4.1, menuImages: ["yassen/1.jpg"],offerImages: ["elshar2awy/3ard.jpg"] },
  { id: 7,  name: "الشرقاوي🌭", img:"elshar2awy/Gemini_Generated_Image_cjtvp6cjtvp6cjtv.jfif"  ,      category: "tk",   phone1: "0115320266", address: "شارع خمسة",  rating: 4.3, menuImages: ["elshar2awy/1.jpg"] },
  { id: 8,  name: " تاكل كبده🌭", img:"tk/profile.jpg"  , category: "tk",   phone1: "01119575787", phone2: "01095579998",address: "قبل كافيه منديلا",   rating: 4.7, menuImages: ["tk/1.jpg"] },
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
    let matchCategory;

    if (activeCategory === "all") {
      matchCategory = true;
    } else if (activeCategory === "offers") {
      // في تبويب العروض: بس المطاعم اللي عندها offerImages
      matchCategory = Boolean(r.offerImages && r.offerImages.length);
    } else {
      matchCategory = r.category === activeCategory;
    }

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
      <img class="restaurant-img" src="${r.img}" alt="صورة ${r.name}" loading="lazy">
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

  // ===== جديد: نحدد هنعرض عرض ولا منيو =====
  const isOffers = activeCategory === "offers";
  const images = isOffers ? r.offerImages : r.menuImages;
  const title = isOffers ? "العرض" : "المنيو";

  modalContentEl.innerHTML = `
    <div class="modal-head">
      <button class="close-btn" aria-label="إغلاق">×</button>
      <h2>${r.name}</h2>
      <p>${getCategoryLabel(r.category)} · ${r.address}</p>
    </div>
    <div class="modal-body">
      <h3>${title}</h3>
      <div class="menu-images">
        ${
          images && images.length
            ? images.map((src, i) => `
                <img src="${src}" alt="${title} ${r.name} - صفحة ${i + 1}" loading="lazy"
                     onerror="this.replaceWith(Object.assign(document.createElement('p'), { className: 'img-missing', textContent: 'الصورة غير موجودة: ${src}' }))">
              `).join("")
            : `<p class="img-missing">${title} هيتضاف قريباً.</p>`
        }
      </div>
      <a class="call-btn" href="tel:${r.phone1}">اتصل بالمطعم: ${r.phone1}</a>
      ${r.phone2 ? `<a class="call-btn" href="tel:${r.phone2}">اتصل بالمطعم: ${r.phone2}</a>` : ""}
    </div>
  `;

  modalEl.showModal();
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

	let btn = document.getElementById("btn");

window.onscroll = function(){
    if (window.scrollY >= 600){
        btn.style.display="block";
        
    }
    else{
        btn.style.display="none";
    }
};
btn.onclick = function(){
    window.scrollTo({
        left:0,
        top: 0,
        behavior:"smooth"
    })
}