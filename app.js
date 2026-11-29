/* ==========================================================
   KỶ NIỆM 60 NĂM THPT CHÍ LINH — Hành vi trang
   ========================================================== */
(function () {
  "use strict";

  var SITE = window.SITE_INFO;
  var KHOA = window.KHOA_LIST;
  var STORE_KHOA = "selectedKhoa";
  var STORE_SIZE = "fontSize";
  var WELCOME_HASH = "#chon-khoa";

  var $ = function (id) { return document.getElementById(id); };
  var els = {
    welcome: $("welcome"),
    gallery: $("gallery"),
    khoaButtons: $("khoaButtons"),
    galleryTitle: $("galleryTitle"),
    galleryCount: $("galleryCount"),
    photoList: $("photoList"),
    galleryEnd: $("galleryEnd"),
    btnChangeKhoa: $("btnChangeKhoa"),
    btnTop: $("btnTop"),
    lightbox: $("lightbox"),
    lbImage: $("lbImage"),
    lbCounter: $("lbCounter"),
    lbCaption: $("lbCaption"),
    lbPrev: $("lbPrev"),
    lbNext: $("lbNext"),
    lbClose: $("lbClose"),
    lbSave: $("lbSave"),
    lbStage: $("lbStage"),
    iosTip: $("iosTip"),
    iosTipImage: $("iosTipImage"),
    iosTipClose: $("iosTipClose"),
  };

  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  var currentKhoa = null;
  var lbIndex = 0;
  var lbOpen = false;

  function findKhoa(id) {
    for (var i = 0; i < KHOA.length; i++) if (KHOA[i].id === id) return KHOA[i];
    return null;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function fileNameFor(khoa, index) {
    var ext = (khoa.photos[index].src.split(".").pop() || "jpg").toLowerCase();
    return "THPT-Chi-Linh-60-nam-" + khoa.label.replace(/\s+/g, "-")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D") +
      "-anh-" + pad(index + 1) + "." + ext;
  }

  /* ---------- Cỡ chữ ---------- */
  function applySize(size) {
    document.documentElement.classList.toggle("chu-to", size === "large");
    var btns = document.querySelectorAll(".btn-size");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-size") === size ? "true" : "false");
    }
    store.set(STORE_SIZE, size);
  }

  /* ---------- Màn hình chào ---------- */
  function renderWelcome() {
    $("heroLogo").src = SITE.logo;
    $("galleryLogo").src = SITE.logo;
    $("siteTitle").textContent = SITE.title;
    $("siteSchool").textContent = SITE.schoolName;
    $("siteYears").textContent = SITE.years;
    $("siteGreeting").textContent = SITE.greeting;

    els.khoaButtons.innerHTML = "";
    KHOA.forEach(function (k) {
      var b = el("button", "btn-khoa");
      b.type = "button";
      var txt = el("span");
      txt.appendChild(el("span", "btn-khoa-name", k.label));
      var sub = k.photos.length + " ảnh" + (k.years ? " · " + k.years : "");
      txt.appendChild(el("span", "btn-khoa-sub", sub));
      b.appendChild(txt);
      var arrow = el("span", "btn-khoa-arrow", "→");
      arrow.setAttribute("aria-hidden", "true");
      b.appendChild(arrow);
      b.addEventListener("click", function () { goToKhoa(k.id); });
      els.khoaButtons.appendChild(b);
    });
  }

  /* ---------- Trang ảnh ---------- */
  function renderGallery(khoa) {
    currentKhoa = khoa;
    var total = khoa.photos.length;
    els.galleryTitle.textContent = "Ảnh kỷ niệm " + khoa.label;
    els.galleryCount.textContent = total + " ảnh" + (khoa.years ? " · Niên khóa " + khoa.years : "");
    document.title = "Ảnh " + khoa.label + " · Kỷ niệm 60 năm THPT Chí Linh";

    els.photoList.innerHTML = "";
    khoa.photos.forEach(function (p, i) {
      var li = el("li", "photo-card");

      var imgBtn = el("button", "photo-btn");
      imgBtn.type = "button";
      imgBtn.setAttribute("aria-label", "Xem phóng to ảnh " + (i + 1));
      var img = document.createElement("img");
      img.src = p.src;
      img.alt = p.caption || ("Ảnh " + (i + 1) + " " + khoa.label);
      img.loading = i < 2 ? "eager" : "lazy";
      img.decoding = "async";
      imgBtn.appendChild(img);
      imgBtn.addEventListener("click", function () { openLightbox(i); });
      li.appendChild(imgBtn);

      var body = el("div", "photo-body");
      body.appendChild(el("p", "photo-label", "Ảnh " + (i + 1) + " / " + total + " · " + khoa.label));
      if (p.caption) body.appendChild(el("p", "photo-caption", p.caption));

      var actions = el("div", "photo-actions");
      var zoom = el("button", "btn btn-primary btn-block");
      zoom.type = "button";
      zoom.innerHTML = '<span aria-hidden="true">🔍</span> Xem phóng to';
      zoom.addEventListener("click", function () { openLightbox(i); });
      actions.appendChild(zoom);

      var save = el("a", "btn btn-outline btn-block");
      save.href = p.src;
      save.setAttribute("download", fileNameFor(khoa, i));
      save.innerHTML = '<span aria-hidden="true">⬇</span> Lưu ảnh về máy';
      save.addEventListener("click", function (e) { handleSave(e, p.src); });
      actions.appendChild(save);

      body.appendChild(actions);
      li.appendChild(body);
      els.photoList.appendChild(li);
    });

    // Cuối trang: chuyển sang khóa khác + lên đầu trang
    els.galleryEnd.innerHTML = "";
    KHOA.forEach(function (k) {
      if (k.id === khoa.id) return;
      var b = el("button", "btn btn-primary btn-block");
      b.type = "button";
      b.innerHTML = "Xem ảnh " + k.label + ' <span aria-hidden="true">→</span>';
      b.addEventListener("click", function () { goToKhoa(k.id); });
      els.galleryEnd.appendChild(b);
    });
    var up = el("button", "btn btn-outline btn-block");
    up.type = "button";
    up.innerHTML = '<span aria-hidden="true">↑</span> Lên đầu trang';
    up.addEventListener("click", scrollTop);
    els.galleryEnd.appendChild(up);
  }

  /* ---------- Điều hướng ---------- */
  function goToKhoa(id) {
    store.set(STORE_KHOA, id);
    if (location.hash === "#" + id) route();
    else location.hash = id;
  }

  function route() {
    var hash = location.hash.replace(/^#/, "");
    var khoa = findKhoa(hash);

    if (!khoa && location.hash !== WELCOME_HASH) {
      var saved = findKhoa(store.get(STORE_KHOA));
      if (saved) {
        history.replaceState(null, "", "#" + saved.id);
        khoa = saved;
      }
    }

    if (khoa) {
      store.set(STORE_KHOA, khoa.id);
      renderGallery(khoa);
      els.welcome.hidden = true;
      els.gallery.hidden = false;
    } else {
      currentKhoa = null;
      document.title = "Kỷ niệm 60 năm thành lập Trường THPT Chí Linh (1966 – 2026)";
      els.gallery.hidden = true;
      els.welcome.hidden = false;
    }
    window.scrollTo(0, 0);
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- Lưu ảnh ---------- */
  function handleSave(e, src) {
    if (!isIOS) return; // Android / máy tính: tải trực tiếp qua thuộc tính download
    e.preventDefault();
    els.iosTipImage.src = src;
    els.iosTip.hidden = false;
    document.body.classList.add("no-scroll");
    els.iosTipClose.focus();
  }

  function closeIosTip() {
    els.iosTip.hidden = true;
    if (!lbOpen) document.body.classList.remove("no-scroll");
  }

  /* ---------- Xem ảnh phóng to ---------- */
  function showLightboxPhoto(i) {
    var photos = currentKhoa.photos;
    var total = photos.length;
    lbIndex = (i + total) % total;
    var p = photos[lbIndex];

    els.lbImage.src = p.src;
    els.lbImage.alt = p.caption || ("Ảnh " + (lbIndex + 1) + " " + currentKhoa.label);
    els.lbCounter.textContent = "Ảnh " + (lbIndex + 1) + " / " + total;
    els.lbCaption.textContent = p.caption || "";
    els.lbCaption.hidden = !p.caption;
    els.lbSave.href = p.src;
    els.lbSave.setAttribute("download", fileNameFor(currentKhoa, lbIndex));

    var single = total < 2;
    els.lbPrev.hidden = single;
    els.lbNext.hidden = single;

    // Tải trước ảnh kế bên để chuyển ảnh nhanh
    [lbIndex + 1, lbIndex - 1].forEach(function (j) {
      var pre = new Image();
      pre.src = photos[(j + total) % total].src;
    });
  }

  function openLightbox(i) {
    if (!currentKhoa) return;
    showLightboxPhoto(i);
    els.lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    lbOpen = true;
    // Để nút "Quay lại" của điện thoại đóng ảnh thay vì rời trang
    history.pushState({ lightbox: true }, "", location.href);
    els.lbClose.focus();
  }

  function hideLightbox() {
    els.lightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    lbOpen = false;
  }

  function closeLightbox() {
    if (!lbOpen) return;
    if (history.state && history.state.lightbox) history.back(); // popstate sẽ ẩn
    else hideLightbox();
  }

  window.addEventListener("popstate", function () {
    if (lbOpen) hideLightbox();
  });
  window.addEventListener("hashchange", function () {
    if (lbOpen) hideLightbox();
    route();
  });

  els.lbPrev.addEventListener("click", function () { showLightboxPhoto(lbIndex - 1); });
  els.lbNext.addEventListener("click", function () { showLightboxPhoto(lbIndex + 1); });
  els.lbClose.addEventListener("click", closeLightbox);
  els.lbSave.addEventListener("click", function (e) { handleSave(e, els.lbSave.getAttribute("href")); });
  els.iosTipClose.addEventListener("click", closeIosTip);

  document.addEventListener("keydown", function (e) {
    if (!els.iosTip.hidden) { if (e.key === "Escape") closeIosTip(); return; }
    if (!lbOpen) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") showLightboxPhoto(lbIndex - 1);
    else if (e.key === "ArrowRight") showLightboxPhoto(lbIndex + 1);
  });

  // Vuốt trái/phải (phụ trợ, không bắt buộc)
  var touchX = null, touchY = null;
  els.lbStage.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { touchX = null; return; }
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });
  els.lbStage.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    touchX = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      showLightboxPhoto(dx < 0 ? lbIndex + 1 : lbIndex - 1);
    }
  });

  /* ---------- Khởi động ---------- */
  var btns = document.querySelectorAll(".btn-size");
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () { applySize(this.getAttribute("data-size")); });
  }
  applySize(store.get(STORE_SIZE) === "large" ? "large" : "normal");

  els.btnChangeKhoa.addEventListener("click", function () { location.hash = WELCOME_HASH; });
  els.btnTop.addEventListener("click", scrollTop);
  window.addEventListener("scroll", function () {
    els.btnTop.hidden = window.scrollY < 900;
  }, { passive: true });

  renderWelcome();
  route();
})();
