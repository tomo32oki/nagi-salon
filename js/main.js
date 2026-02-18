
// =========================
//  NAGI SALON site.js 全体
// =========================
document.addEventListener("DOMContentLoaded", () => {

  // ===== ヘッダー縮小 =====
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("is-small", window.scrollY > 50);
    });
  }

  // ===== ハンバーガー =====
  const toggle = document.querySelector(".menu-toggle");
  const navList = document.querySelector(".nav-list");

  const closeMenu = () => {
    if (!toggle || !navList) return;
    toggle.classList.remove("active");
    navList.classList.remove("show");
  };

  if (toggle && navList) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      toggle.classList.toggle("active");
      navList.classList.toggle("show");
    });

    navList.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => closeMenu());
    });

    document.addEventListener("click", () => {
      if (navList.classList.contains("show")) closeMenu();
    });

    navList.addEventListener("click", (e) => e.stopPropagation());
  }

  // ===== reveal（順番にふわっと表示）=====
  const revealTargets = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    // 未対応環境は全部表示
    revealTargets.forEach(el => el.classList.add("is-show"));
  } else {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry, index) => {
          if (!entry.isIntersecting) return;

          setTimeout(() => {
            entry.target.classList.add("is-show");
          }, 150 + index * 150); // ←順番に遅らせる

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -15% 0px"
      }
    );

    revealTargets.forEach((el) => io.observe(el));
  }

  // ===== FAQ（アコーディオン） =====
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wrap = btn.closest(".faq-item"); // ★親を固定
      if (wrap) wrap.classList.toggle("open");
    });
  });

  // =========================
  //  Modal（メニュー）
  // =========================
  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    // open
    const card = e.target.closest(".menu-card[data-modal]");
    if (card) {
      const id = card.getAttribute("data-modal");
      const modal = document.getElementById(id);
      openModal(modal);
      return;
    }

    // close（背景、×、閉じるボタン）
    if (e.target.closest("[data-close]")) {
      const modal = e.target.closest(".nagi-modal");
      closeModal(modal);
      return;
    }
  });

  // ESCで閉じる（ここに統一）
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;

    const modal = document.querySelector(".nagi-modal.is-open");
    if (modal) {
      closeModal(modal);
      return;
    }

    closeMenu();
  });

  console.log("reveal count:", revealTargets.length);
});

// ===== 丸カーソル =====
const cursor = document.querySelector(".cursor");
if (cursor) {
  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    cursor.style.opacity = "1";
  });

  const hoverTargets = "a, button, .menu-card, .nagi-modal__cta, [data-close]";
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(hoverTargets)) cursor.classList.add("is-hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(hoverTargets)) cursor.classList.remove("is-hover");
  });
}