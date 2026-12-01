let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function toggleElementById(elementId, toastText) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.style.display = (el.style.display === "none" || el.style.display === "") ? "block" : "none";
  if (toastText) {
    showToast(toastText);
  }
}

// Fungsi Pop-up Hover untuk Image Map Keluarga
const familyPopup = document.getElementById("familyHoverPopup");

function showFamilyPopup(e, text) {
  if (!familyPopup) return;
  familyPopup.textContent = text;
  familyPopup.classList.add("visible");
  moveFamilyPopup(e);
}

function moveFamilyPopup(e) {
  if (!familyPopup) return;
  familyPopup.style.left = e.clientX + "px";
  familyPopup.style.top = e.clientY + "px";
}

function hideFamilyPopup() {
  if (!familyPopup) return;
  familyPopup.classList.remove("visible");
}

// Fungsi Melaraskan Koordinat Image Map Secara Automatik Mengikut Saiz Skrin
function resizeFamilyImageMap() {
  const img = document.getElementById("familyBannerImg");
  const map = document.getElementById("familyMap");
  if (!img || !map) return;

  const baseWidth = 1000;
  const baseHeight = 562;
  const currentWidth = img.clientWidth;
  const currentHeight = img.clientHeight;

  if (!currentWidth || !currentHeight) return;

  const scaleX = currentWidth / baseWidth;
  const scaleY = currentHeight / baseHeight;

  const areas = map.getElementsByTagName("area");
  for (let area of areas) {
    if (!area.dataset.origCoords) {
      area.dataset.origCoords = area.getAttribute("coords");
    }
    const orig = area.dataset.origCoords.split(",").map(Number);
    const scaled = [
      Math.round(orig[0] * scaleX),
      Math.round(orig[1] * scaleY),
      Math.round(orig[2] * scaleX),
      Math.round(orig[3] * scaleY)
    ];
    area.setAttribute("coords", scaled.join(","));
  }
}

function navigateTo(pageId, pageName) {
  const pages = document.querySelectorAll('.page-content');
  pages.forEach(page => {
    page.classList.remove('active-page');
  });

  const targetPage = document.getElementById('page-' + pageId);
  if (targetPage) {
    targetPage.classList.add('active-page');
  }

  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.classList.remove('active');
  });

  const activeNav = document.getElementById('nav-' + pageId);
  if (activeNav) {
    activeNav.classList.add('active');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });

  const navList = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  if (navList && menuToggle) {
    navList.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (pageId === 'family') {
    setTimeout(resizeFamilyImageMap, 50);
  }

  if (pageName) {
    showToast("Viewing: " + pageName + " ✦");
  }
}

function filterCategory(category, clickedBtn) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  if (clickedBtn) {
    clickedBtn.classList.add('active');
  }

  const groups = document.querySelectorAll('.gallery-category-group');
  groups.forEach(group => {
    const groupName = group.getAttribute('data-group');
    if (category === 'all' || groupName === category) {
      group.classList.remove('hide-group');
    } else {
      group.classList.add('hide-group');
    }
  });
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function updateClockAndDate() {
  const dateEl = document.getElementById("currentDate");
  const timeEl = document.getElementById("currentTime");
  if (!dateEl || !timeEl) return;

  const now = new Date();
  const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  dateEl.textContent = now.toLocaleDateString('en-GB', options);
  timeEl.textContent = now.toLocaleTimeString();
}
updateClockAndDate();
setInterval(updateClockAndDate, 1000);

window.addEventListener("load", () => {
  resizeFamilyImageMap();
  const hour = new Date().getHours();
  let greeting = "Welcome to Dayana's Space! ✨";
  if (hour < 12) greeting = "Good Morning! Welcome to Dayana's Website ☀️";
  else if (hour < 18) greeting = "Good Afternoon! Enjoy exploring my space 🌸";
  else greeting = "Good Evening! Thanks for visiting my website 🌙";

  setTimeout(() => showToast(greeting), 600);
});

window.addEventListener("resize", resizeFamilyImageMap);

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
