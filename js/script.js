// CK Creatives interactions: mobile navigation, portfolio filters, artwork preview and current year.
(() => {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");

  // Mobile navigation
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Portfolio filters
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const show = category === "All" || card.dataset.category === category;
        card.classList.toggle("is-hidden", !show);
      });
    });

    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  });

  // Portfolio image preview
  const preview = document.getElementById("artworkPreview");
  const previewImage = document.getElementById("artworkPreviewImage");
  const previewClose = document.getElementById("artworkPreviewClose");

  if (preview && previewImage) {
    const closePreview = () => {
      preview.style.display = "none";
      preview.classList.remove("open", "active");
      preview.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      previewImage.removeAttribute("src");
    };

    const openPreview = (image) => {
      previewImage.src = image.currentSrc || image.src;
      previewImage.alt = image.alt || "Portfolio artwork preview";
      preview.style.display = "flex";
      preview.classList.add("open", "active");
      preview.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";

      if (previewClose) previewClose.focus();
    };

    document.querySelectorAll(".project-image img").forEach((image) => {
      image.style.cursor = "zoom-in";
      image.setAttribute("tabindex", "0");

      image.addEventListener("click", () => openPreview(image));

      image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openPreview(image);
        }
      });
    });

    if (previewClose) {
      previewClose.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        closePreview();
      });
    }

    preview.addEventListener("click", (event) => {
      if (event.target === preview) closePreview();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && preview.getAttribute("aria-hidden") !== "true") {
        closePreview();
      }
    });

    closePreview();
  }

  // Current year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Showreel fullscreen button
  const showreelFrame = document.getElementById("showreelFrame");
  const showreelFullscreen = document.getElementById("showreelFullscreen");

  if (showreelFrame && showreelFullscreen) {
    showreelFullscreen.addEventListener("click", async () => {
      try {
        const isFullscreen =
          document.fullscreenElement ||
          document.webkitFullscreenElement;

        if (isFullscreen) {
          if (document.exitFullscreen) {
            await document.exitFullscreen();
          } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
          }
        } else if (showreelFrame.requestFullscreen) {
          await showreelFrame.requestFullscreen();
        } else if (showreelFrame.webkitRequestFullscreen) {
          showreelFrame.webkitRequestFullscreen();
        }
      } catch (error) {
        console.log("Fullscreen unavailable:", error);
      }
    });
  }

})();