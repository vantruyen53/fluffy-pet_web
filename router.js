// Import các functions
import { renderShopCards } from "./js/spas/createShopCard.js";
import { renderFItem } from "./js/spas/createShopFav.js";
import { renderCard } from "./js/spas/createServiceCard.js";

class Router {
  constructor(routes) {
    this.routes = routes;
    this.init();
  }

  init() {
    // Lắng nghe click trên navigation links
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const page = e.target.getAttribute("data-page");
        this.navigateTo(page);
      });
    });

    // Lắng nghe sự kiện browser back/forward
    window.addEventListener("popstate", (e) => {
      const page = e.state?.page || "home";
      this.navigateTo(page, false);
    });
  }

  navigateTo(page, pushState = true) {
    // Ẩn tất cả các trang
    document.querySelectorAll(".page").forEach((p) => {
      p.classList.remove("active");
    });

    // Hiện trang được chọn
    const targetPage = document.getElementById(page);
    if (targetPage) {
      targetPage.classList.add("active");
      this.currentPage = page;

      // Cập nhật navigation active state
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active");
      });
      document.querySelector(`[data-page="${page}"]`).classList.add("active");

      // Cập nhật URL và history (nếu cần)
      if (pushState) {
        history.pushState({ page }, "", `#${page}`);
      }

      // Cập nhật title
      this.updateTitle(page);
    }
  }

  updateTitle(page) {
    const titles = {
      home: "Trang Chủ - Demo SPA",
      about: "Giới Thiệu - Demo SPA",
      services: "Dịch Vụ - Demo SPA",
      contact: "Liên Hệ - Demo SPA",
    };
    document.title = titles[page] || "Demo SPA";
  }
}
