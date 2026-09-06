/* ============ Nextree — script 2026 ============ */
(function () {
  "use strict";

  /* ---------- i18n dictionary (EN is default in HTML) ---------- */
  var ZH = {
    brandSub: "光伏储能逆变器",
    navHome: "首页", navAbout: "关于我们", navProducts: "产品中心",
    navWhy: "为何选择", navContact: "联系我们",
    heroBadge: "研发 · 制造 · 销售",
    heroTitle: "家庭能源解决方案，服务全球客户，<br><em>实现用电自由。</em>",
    heroSub: "Nextree 研发制造混合光伏逆变器与并网逆变器，帮助 30 多个国家和地区的家庭与企业存储、管理并拥有自己的能源。",
    heroCta1: "了解产品", heroCta2: "联系我们",
    chipYears: "年行业经验", chipPatents: "专利技术", chipPartners: "合作伙伴", chipCountries: "国家地区",
    aboutEyebrow: "关于我们",
    aboutTitle: "每一瓦电力背后的高科技制造商",
    aboutP1: "苏州大树电源科技有限公司（Nextree）是一家专注于光伏储能逆变器研发、生产、销售的高新技术企业。秉承技术创新、品质至上、服务客户的理念，致力于为全球客户提供高效、可靠的新能源解决方案。",
    aboutP2: "公司拥有专业的研发团队和先进的生产设备，产品广泛应用于家庭、商业等领域。我们持续投入研发，不断推出符合市场需求的高品质产品，为推动全球能源转型贡献力量。",
    aboutCaption: "Nextree 产品系列",
    statYears: "年行业经验", statPatents: "专利技术", statPartners: "合作伙伴", statCountries: "国家地区",
    prodEyebrow: "产品中心", prodTitle: "光伏储能逆变器产品线",
    prodSub: "覆盖单相家庭、三相商业场景，并网与混合储能。",
    tagSingle: "单相 · 混合", tagThree: "三相 · 混合", tagGrid: "并网 · 1–100kW",
    p1Name: "Blue 系列单相 Hybrid 逆变器",
    p1f1: "彩色 LCD 触摸屏，IP66 防护等级",
    p1f2: "CT 安装线序自动校正",
    p1f3: "支持多机并联",
    p1f4: "高精度防逆流技术",
    p2Name: "Green 系列三相 Hybrid 逆变器",
    p2f1: "CT 安装线序自动校正",
    p2f2: "相间能量转移技术",
    p2f3: "支持三相不平衡输出",
    p2f4: "BMS 自适应通信技术",
    p3Name: "光伏并网逆变器",
    p3f1: "功率范围：1–100kW",
    p3f2: "MPPT 最大功率点跟踪",
    p3f3: "智能电网交互",
    p3f4: "高防护等级",
    whyEyebrow: "为何选择", whyTitle: "一个伙伴，全程覆盖",
    w1Title: "研发驱动产品",
    w1Text: "50+ 项专利技术的自主研发体系，覆盖功率拓扑到 BMS 通信。",
    w2Title: "制造品质",
    w2Text: "先进生产设备与严格质量管控，产品达到 IP66 级防护设计。",
    w3Title: "全球布局",
    w3Text: "产品经 100+ 合作伙伴销往 30 多个国家和地区。",
    w4Title: "全产品线覆盖",
    w4Text: "单相、三相混合及 1–100kW 并网机型，一个供应商覆盖全部场景。",
    ctEyebrow: "联系我们", ctTitle: "为你的下一个项目供电",
    ctSub: "告诉我们你的应用场景——家庭、工商业或渠道分销，团队将在 1 个工作日内回复。",
    ctEmail: "电子邮箱", ctPhone: "联系电话",
    ftTagline: "家庭能源解决方案，服务全球客户，实现用电自由。",
    ftCompany: "苏州大树电源科技有限公司",
    ftAddr: "中国 江苏 苏州"
  };

  var EN_TITLE = "Nextree | Hybrid Solar Inverter Manufacturer in China";
  var ZH_TITLE = "Nextree | 苏州大树电源科技有限公司 · 光伏储能逆变器";

  var langToggle = document.getElementById("langToggle");
  var htmlEl = document.documentElement;

  function setLang(lang) {
    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (lang === "zh" && ZH[key]) {
        node.innerHTML = ZH[key];
      } else if (lang === "en" && node.dataset.en) {
        node.innerHTML = node.dataset.en;
      }
    });
    if (lang === "zh") {
      nodes.forEach(function (node) {
        if (!node.dataset.en) node.dataset.en = node.innerHTML;
      });
      htmlEl.lang = "zh-CN";
      document.title = ZH_TITLE;
      langToggle.textContent = "EN";
    } else {
      htmlEl.lang = "en";
      document.title = EN_TITLE;
      langToggle.textContent = "中文";
    }
    try { localStorage.setItem("nextree-lang", lang); } catch (e) { /* private mode */ }
  }

  /* cache original EN on load */
  document.querySelectorAll("[data-i18n]").forEach(function (node) {
    node.dataset.en = node.innerHTML;
  });

  var saved = "en";
  try { saved = localStorage.getItem("nextree-lang") || "en"; } catch (e) { /* private mode */ }
  if (saved === "zh") setLang("zh");
  langToggle.addEventListener("click", function () {
    setLang(htmlEl.lang === "zh-CN" ? "en" : "zh");
  });

  /* ---------- navbar shadow ---------- */
  var navbar = document.getElementById("navbar");
  window.addEventListener("scroll", function () {
    navbar.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  /* ---------- mobile menu ---------- */
  var hamburger = document.getElementById("hamburger");
  var navMenu = document.getElementById("navMenu");
  hamburger.addEventListener("click", function () {
    var open = navMenu.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  navMenu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      navMenu.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- scroll reveal ---------- */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });

  /* ---------- animated counters ---------- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var statObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".stat-num").forEach(animateCount);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  var statsEl = document.querySelector(".stats");
  if (statsEl) statObserver.observe(statsEl);

  /* ---------- year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
