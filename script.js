(() => {
  const page = document.body.dataset.page || "home";
  const rootPrefix = page === "detail" ? "../" : "";
  const products = window.SUMINAGI_PRODUCTS || [];
  const categories = window.SUMINAGI_CATEGORIES || [];

  const translations = {
    zh: {
      brandHan: "墨凪",
      navHome: "首頁",
      navProducts: "產品",
      navBefore: "待入窯",
      navBrand: "品牌介紹",
      navChannels: "通路",
      heroTitle: "墨，是時間留下的重量。\n凪，是內心回歸的平靜。",
      heroSub: "真正留下來的，是時間。",
      homeEyebrow: "墨凪 Suminagi",
      homeTitle: "所有產品",
      homeIntro: "從已完成柴燒、整理中的釉燒，到等待入窯的素胚，依器形與火候進入墨凪目前的產品。",
      homeCtaProducts: "進入產品總覽",
      homeFeatureLabel: "產品總覽",
      homeFeatureWood: "已完成燒成，火痕與灰落形成唯一表情。",
      homeFeatureBefore: "保留器形、比例與手工修整的原始狀態。",
      homeFeatureGlazed: "釉色與質地整理中，完成後陸續上架。",
      productsEyebrow: "產品",
      productsTitle: "產品分類",
      productsIntro: "選擇燒成狀態，進入對應的產品總覽。",
      filterAll: "全部",
      catalogTitle: "產品總覽",
      catWood: "柴燒",
      catGlazed: "釉燒",
      catBefore: "待入窯",
      brandEyebrow: "品牌介紹",
      storyLineOne: "我們不塑造完美，",
      storyLineTwo: "而是收藏時間。",
      storyLineThree: "墨，是時間留下的重量。",
      storyLineFour: "凪，是內心回歸的平靜。",
      identityEyebrow: "品牌識別",
      identityBody: "SN. 是 Suminagi 的縮寫。品牌紋以一滴墨落下為起點，向下沉積的層次象徵墨色滲透、時間累積與陶土成器的重量。",
      channelsEyebrow: "Channels",
      channelsTitle: "網路通路",
      onlineChannelEyebrow: "Online",
      onlineChannelTitle: "網路通路",
      onlineChannelIntro: "未來會放線上購買方式、詢問表單、社群連結或購物平台。",
      detailBack: "回到產品總覽",
      detailSpecs: "尺寸（約）",
      detailPrev: "上一件產品",
      detailNext: "下一件產品",
      productMissing: "產品不存在",
      noProducts: "目前尚未上架。"
    },
    en: {
      brandHan: "Suminagi",
      navHome: "Home",
      navProducts: "Products",
      navBefore: "Before Kiln",
      navBrand: "Brand",
      navChannels: "Channels",
      heroTitle: "The weight of ink.\nThe calm of stillness.",
      heroSub: "What truly remains is time.",
      homeEyebrow: "Suminagi",
      homeTitle: "All Products",
      homeIntro: "Browse Suminagi through completed wood-fired products, glazed pieces in preparation, and unfired forms waiting for the kiln.",
      homeCtaProducts: "Enter Product Catalog",
      homeFeatureLabel: "Product Catalog",
      homeFeatureWood: "Finished by fire, each product keeps its own ash and flame marks.",
      homeFeatureBefore: "Unfired forms showing proportion, trimming, and hand-built lines.",
      homeFeatureGlazed: "Glazed products are being prepared and will be added after finishing.",
      productsEyebrow: "Products",
      productsTitle: "Product Categories",
      productsIntro: "Choose a firing state and enter the matching product catalog.",
      filterAll: "All",
      catalogTitle: "Product Catalog",
      catWood: "Wood-fired",
      catGlazed: "Glazed",
      catBefore: "Before Kiln",
      brandEyebrow: "Brand Story",
      storyLineOne: "We do not create perfection.",
      storyLineTwo: "We preserve time.",
      storyLineThree: "Ink is the weight left by time.",
      storyLineFour: "Nagi is the calm that returns inward.",
      identityEyebrow: "Brand Identity",
      identityBody: "SN. abbreviates Suminagi. The mon begins with a single falling drop of ink; the descending layers suggest permeation, accumulated time, and the grounded weight of clay.",
      channelsEyebrow: "Channels",
      channelsTitle: "Online Channels",
      onlineChannelEyebrow: "Online",
      onlineChannelTitle: "Online Channels",
      onlineChannelIntro: "Future online purchase options, inquiry forms, social links, or shop platforms can live here.",
      detailBack: "Back to Product Catalog",
      detailSpecs: "Approx. Dimensions",
      detailPrev: "Previous Product",
      detailNext: "Next Product",
      productMissing: "Product not found",
      noProducts: "No products listed yet."
    },
    ja: {
      brandHan: "墨凪",
      navHome: "ホーム",
      navProducts: "製品",
      navBefore: "焼成前",
      navBrand: "ブランド",
      navChannels: "販売場所",
      heroTitle: "墨の重さ。\n凪の静けさ。",
      heroSub: "残るのは、時だけ。",
      homeEyebrow: "墨凪 Suminagi",
      homeTitle: "すべての製品",
      homeIntro: "焼成済みの薪窯製品、準備中の釉焼、窯を待つ素地まで、形と火の状態から墨凪の製品をたどれます。",
      homeCtaProducts: "製品一覧へ",
      homeFeatureLabel: "製品一覧",
      homeFeatureWood: "焼成済み。火跡と灰が一点だけの表情を残します。",
      homeFeatureBefore: "器形、比率、手で整えた線が残る焼成前の状態です。",
      homeFeatureGlazed: "釉色と質感を準備中です。完成後、順次掲載します。",
      productsEyebrow: "Products",
      productsTitle: "製品分類",
      productsIntro: "焼成の状態を選び、対応する製品一覧へ進みます。",
      filterAll: "すべて",
      catalogTitle: "製品一覧",
      catWood: "薪窯",
      catGlazed: "釉焼",
      catBefore: "焼成前",
      brandEyebrow: "Brand Story",
      storyLineOne: "完璧をつくるのではなく、",
      storyLineTwo: "時を宿す。",
      storyLineThree: "墨は、時間が残した重さ。",
      storyLineFour: "凪は、内側へ戻る静けさ。",
      identityEyebrow: "Brand Identity",
      identityBody: "SN. は Suminagi の略称です。ブランド紋は一滴の墨が落ちる瞬間を起点に、下へ重なる層で浸透、時間の蓄積、土が器になる重みを表しています。",
      channelsEyebrow: "Channels",
      channelsTitle: "オンライン販売",
      onlineChannelEyebrow: "Online",
      onlineChannelTitle: "オンライン販売",
      onlineChannelIntro: "今後、オンラインでの購入方法、問い合わせフォーム、SNS、ショップページを掲載します。",
      detailBack: "製品一覧へ戻る",
      detailSpecs: "寸法（約）",
      detailPrev: "前の製品",
      detailNext: "次の製品",
      productMissing: "製品が見つかりません",
      noProducts: "現在掲載準備中です。"
    }
  };

  const categoryById = new Map(categories.map((category) => [category.id, category]));

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function productImagePath(file) {
    return `${rootPrefix}assets/products/${file}`;
  }

  function productUrl(product) {
    return `${rootPrefix}works/${product.slug}.html`;
  }

  function currentLang() {
    return document.body.dataset.lang || localStorage.getItem("suminagi-lang") || "zh";
  }

  function t(key) {
    const lang = currentLang();
    return (translations[lang] || translations.zh)[key] || translations.zh[key] || key;
  }

  function localized(item, field) {
    const lang = currentLang();
    if (lang === "zh") return item[field];
    return item.i18n?.[lang]?.[field] ?? item[field];
  }

  function localizedList(item, field) {
    const value = localized(item, field);
    return Array.isArray(value) ? value : [];
  }

  function applyLanguage(lang) {
    const copy = translations[lang] || translations.zh;
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;
    document.body.dataset.lang = lang;
    localStorage.setItem("suminagi-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (copy[key]) node.textContent = copy[key];
    });

    document.querySelectorAll(".language-switcher [data-lang]").forEach((button) => {
      const isActive = button.dataset.lang === lang;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    if (page === "products") renderProductsPage();
    if (page === "detail") renderDetailPage();
  }

  function initLanguage() {
    document.querySelectorAll(".language-switcher [data-lang]").forEach((button) => {
      button.addEventListener("click", () => applyLanguage(button.dataset.lang));
    });
    applyLanguage(localStorage.getItem("suminagi-lang") || "zh");
  }

  function initActiveNav() {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === page || (page === "detail" && link.dataset.nav === "products"));
    });
  }

  function initHero() {
    const slides = [...document.querySelectorAll(".hero-slide")];
    const carousel = document.querySelector(".hero-carousel");
    if (!slides.length || !carousel) return;

    const links = [`${rootPrefix}works/iwa.html`, `${rootPrefix}works/iwa-button.html`, `${rootPrefix}works/snow.html`];
    let current = 0;

    slides.forEach((slide) => {
      const image = slide.querySelector("img");
      const src = image?.getAttribute("src");
      if (src) slide.style.setProperty("--hero-image", `url("${src}")`);
    });

    window.setInterval(() => {
      slides[current].classList.remove("is-active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-active");
      carousel.href = links[current];
    }, 6200);
  }

  function initHomeHeader() {
    if (page !== "home") return;

    const scroller = document.querySelector("main");
    const hero = document.querySelector(".hero");
    if (!scroller || !hero) return;

    const updateHeaderState = () => {
      const threshold = Math.max(0, hero.offsetHeight - 80);
      document.body.classList.toggle("is-past-hero", scroller.scrollTop > threshold);
    };

    window.SUMINAGI_UPDATE_HOME_HEADER = (isPastHero) => {
      document.body.classList.toggle("is-past-hero", Boolean(isPastHero));
    };

    updateHeaderState();
    scroller.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState);
  }

  function initHomePager() {
    if (page !== "home" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scroller = document.querySelector("main");
    const panels = [...document.querySelectorAll("main > .hero, main > .section")];
    if (!scroller || panels.length < 2) return;

    document.body.classList.add("is-js-pager");

    let locked = false;
    let activeIndex = 0;
    let touchStartY = 0;
    let touchLatestY = 0;
    let touchMoved = false;

    const currentIndex = () => {
      const closest = panels.reduce(
        (best, panel, index) => {
          const distance = Math.abs(panel.offsetTop - scroller.scrollTop);
          return distance < best.distance ? { index, distance } : best;
        },
        { index: 0, distance: Number.POSITIVE_INFINITY }
      );
      return closest.index;
    };

    const setLocked = (duration = 720) => {
      locked = true;
      window.setTimeout(() => {
        locked = false;
      }, duration);
    };

    const updateHeaderForPanel = () => {
      window.SUMINAGI_UPDATE_HOME_HEADER?.(activeIndex > 0);
    };

    const snapToPanel = (index, duration = 760) => {
      activeIndex = Math.max(0, Math.min(panels.length - 1, index));
      updateHeaderForPanel();
      document.body.classList.add("is-snapping");
      scroller.scrollTo({ top: panels[activeIndex].offsetTop, behavior: "smooth" });
      setLocked(duration);
      window.setTimeout(() => {
        document.body.classList.remove("is-snapping");
      }, duration);
    };

    const pinPanel = (panel, duration = 620) => {
      document.body.classList.add("is-snapping");
      scroller.scrollTo({ top: panel.offsetTop, behavior: "smooth" });
      setLocked(duration);
      window.setTimeout(() => {
        document.body.classList.remove("is-snapping");
      }, duration);
    };

    const go = (direction) => {
      if (locked) return;
      activeIndex = currentIndex();
      const activePanel = panels[activeIndex];
      if (activePanel?.matches("[data-sequence-panel]")) {
        const maxStep = Number(activePanel.dataset.sequenceMax || 5);
        const currentStep = Number(activePanel.dataset.sequenceStep || 1);
        const nextStep = currentStep + direction;

        if (nextStep >= 1 && nextStep <= maxStep) {
          activePanel.dataset.sequenceStep = String(nextStep);
          pinPanel(activePanel, 720);
          return;
        }
      }

      const nextIndex = Math.max(0, Math.min(panels.length - 1, activeIndex + direction));
      if (nextIndex === activeIndex) return;
      snapToPanel(nextIndex);
    };

    scroller.addEventListener(
      "wheel",
      (event) => {
        if (Math.abs(event.deltaY) < 8 || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
        event.preventDefault();
        go(event.deltaY > 0 ? 1 : -1);
      },
      { passive: false }
    );

    scroller.addEventListener(
      "touchstart",
      (event) => {
        touchStartY = event.touches[0]?.clientY || 0;
        touchLatestY = touchStartY;
        touchMoved = false;
      },
      { passive: true }
    );

    scroller.addEventListener(
      "touchmove",
      (event) => {
        const currentY = event.touches[0]?.clientY || 0;
        const delta = touchStartY - currentY;
        touchLatestY = currentY;
        if (Math.abs(delta) > 8) {
          touchMoved = true;
          event.preventDefault();
        }
      },
      { passive: false }
    );

    scroller.addEventListener(
      "touchend",
      () => {
        if (!touchMoved) return;
        const delta = touchStartY - touchLatestY;
        if (Math.abs(delta) < 46) return;
        go(delta > 0 ? 1 : -1);
      },
      { passive: true }
    );

    scroller.addEventListener("scroll", () => {
      if (locked) return;
      activeIndex = currentIndex();
      updateHeaderForPanel();
    }, { passive: true });

    updateHeaderForPanel();
  }

  function initReveals() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealNodes =
      page === "home"
        ? [...document.querySelectorAll("main > .hero, main > .section")]
        : [...document.querySelectorAll(".catalog-hero, .catalog-section, .detail-layout")];

    if (reduced || !revealNodes.length) {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      {
        root: page === "home" ? document.querySelector("main") : null,
        threshold: page === "home" ? 0.48 : 0.12
      }
    );

    revealNodes.forEach((node) => observer.observe(node));
    revealNodes[0]?.classList.add("is-visible");
  }

  function initPageTransitions() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : event.target?.parentElement;
      const link = target?.closest("a[href]");
      if (!link || event.defaultPrevented || (event.button && event.button !== 0) || link.target || link.hasAttribute("download")) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;

      event.preventDefault();
      document.body.classList.add("is-page-leaving");
      window.setTimeout(() => {
        window.location.href = url.href;
      }, 340);
    }, true);
  }

  function initPageReady() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.body.classList.add("motion-ready");
    window.requestAnimationFrame(() => document.body.classList.add("is-ready"));
  }

  function initFeatureSelectors(root = document) {
    const selectors = [
      ...(root.matches?.("[data-feature-selector]") ? [root] : []),
      ...root.querySelectorAll?.("[data-feature-selector]")
    ];

    selectors.forEach((selector) => {
      if (selector.dataset.featureReady === "true") return;
      selector.dataset.featureReady = "true";

      const list = selector.querySelector(".feature-list");
      const items = [...selector.querySelectorAll("[data-feature-item]")];
      const panels = [...selector.querySelectorAll("[data-feature-panel]")];
      if (!list || !items.length || !panels.length) return;

      const moveCursorToItem = (item) => {
        const listRect = list.getBoundingClientRect();
        const itemRect = item.getBoundingClientRect();
        selector.style.setProperty("--feature-dot-y", `${itemRect.top - listRect.top + itemRect.height / 2}px`);
      };

      const setActive = (item) => {
        const target = item.dataset.featureTarget;
        items.forEach((entry) => {
          const isActive = entry === item;
          entry.classList.toggle("is-active", isActive);
          entry.setAttribute("aria-selected", String(isActive));
        });
        panels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.featurePanel === target));
        moveCursorToItem(item);
      };

      const activeItem = items.find((item) => item.classList.contains("is-active")) || items[0];
      window.requestAnimationFrame(() => setActive(activeItem));

      list.addEventListener("pointermove", (event) => {
        const target = event.target instanceof Element ? event.target.closest("[data-feature-item]") : null;
        if (!target || !list.contains(target)) return;
        const listRect = list.getBoundingClientRect();
        setActive(target);
        selector.style.setProperty("--feature-dot-y", `${event.clientY - listRect.top}px`);
      });

      list.addEventListener("pointerleave", () => {
        const current = items.find((item) => item.classList.contains("is-active")) || items[0];
        moveCursorToItem(current);
      });

      items.forEach((item) => {
        item.addEventListener("focus", () => setActive(item));
        item.addEventListener("mouseenter", () => setActive(item));
      });

      window.addEventListener("resize", () => {
        const current = items.find((item) => item.classList.contains("is-active")) || items[0];
        moveCursorToItem(current);
      });
    });
  }

  function renderProductCard(product) {
    const name = localized(product, "name");
    const statusText = localized(product, "status");
    const typeText = localized(product, "type");
    const status = statusText ? `<span class="status-pill">${escapeHtml(statusText)}</span>` : "";
    const type = typeText ? `<p>${escapeHtml(typeText)}</p>` : "";

    return `
      <a class="work-card" href="works/${escapeHtml(product.slug)}.html">
        <img src="assets/products/${escapeHtml(product.images[0])}" alt="${escapeHtml(name)}" loading="lazy" />
        <div class="work-card-copy">
          <h3>《${escapeHtml(name)}》</h3>
          ${type}
          ${status}
        </div>
      </a>
    `;
  }

  function renderCatalogFeature() {
    const target = document.querySelector("#catalogFeature");
    if (!target) return;

    const featuredSlugs = ["iwa-button", "nuigari", "yomumyaku", "snow", "iwa"];
    const featuredProducts = featuredSlugs.map((slug) => products.find((product) => product.slug === slug)).filter(Boolean);
    if (!featuredProducts.length) return;

    const items = featuredProducts
      .map((product, index) => {
        const name = localized(product, "name");
        const type = localized(product, "type") || localized(categoryById.get(product.category) || {}, "title");
        const targetId = `catalog-${product.slug}`;
        return `
          <a class="feature-item ${index === 0 ? "is-active" : ""}" href="works/${escapeHtml(product.slug)}.html" data-feature-item data-feature-target="${escapeHtml(targetId)}" role="option" aria-selected="${index === 0 ? "true" : "false"}">
            <span class="feature-index">${String(index + 1).padStart(2, "0")}</span>
            <strong>《${escapeHtml(name)}》</strong>
            <em>${escapeHtml(type)}</em>
            <span class="feature-plus" aria-hidden="true">+</span>
          </a>
        `;
      })
      .join("");

    const panels = featuredProducts
      .map((product, index) => {
        const name = localized(product, "name");
        const targetId = `catalog-${product.slug}`;
        return `
          <a class="feature-panel ${index === 0 ? "is-active" : ""}" href="works/${escapeHtml(product.slug)}.html" data-feature-panel="${escapeHtml(targetId)}">
            <img src="assets/products/${escapeHtml(product.images[0])}" alt="${escapeHtml(name)}" />
            <span>《${escapeHtml(name)}》</span>
          </a>
        `;
      })
      .join("");

    target.innerHTML = `
      <div class="feature-selector catalog-feature-selector" data-feature-selector>
        <div class="feature-list" role="listbox" aria-label="Featured products">
          <span class="feature-cursor" aria-hidden="true"></span>
          ${items}
        </div>
        <div class="feature-preview" aria-live="polite">
          ${panels}
        </div>
      </div>
    `;

    initFeatureSelectors(target);
  }

  function renderProductsPage() {
    const target = document.querySelector("#productSections");
    if (!target) return;

    renderCatalogFeature();

    target.innerHTML = categories
      .map((category) => {
        const categoryProducts = products.filter((product) => product.category === category.id);
        const cards = categoryProducts.length
          ? categoryProducts.map(renderProductCard).join("")
          : `<article class="empty-work"><p>${escapeHtml(t("noProducts"))}</p></article>`;
        const categoryTitle = localized(category, "title");

        return `
          <section class="catalog-section" id="${escapeHtml(category.id)}" data-category-section="${escapeHtml(category.id)}">
            <div class="section-inner">
              <div class="catalog-section-heading">
                <h2>${escapeHtml(categoryTitle)}</h2>
              </div>
              <div class="work-grid">${cards}</div>
            </div>
          </section>
        `;
      })
      .join("");

    initCatalogTabs();
    initFeatureSelectors(target);
  }

  function initCatalogTabs() {
    const tabs = [...document.querySelectorAll("[data-category-tab]")];
    const sections = [...document.querySelectorAll("[data-category-section]")];
    if (!tabs.length || !sections.length) return;

    const params = new URLSearchParams(window.location.search);
    const requested = params.get("category");
    const knownCategories = new Set(["all", ...categories.map((category) => category.id)]);
    let activeCategory = knownCategories.has(requested) ? requested : "all";

    const applyCategory = (category, updateUrl = false) => {
      activeCategory = knownCategories.has(category) ? category : "all";
      const productSections = document.querySelector("#productSections");
      productSections?.classList.add("is-filtering");

      tabs.forEach((tab) => {
        const isActive = tab.dataset.categoryTab === activeCategory;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-pressed", String(isActive));
      });

      sections.forEach((section) => {
        const isVisible = activeCategory === "all" || section.dataset.categorySection === activeCategory;
        section.hidden = !isVisible;
        if (isVisible) {
          window.requestAnimationFrame(() => section.classList.add("is-visible"));
        } else {
          section.classList.remove("is-visible");
        }
      });

      window.setTimeout(() => productSections?.classList.remove("is-filtering"), 220);

      if (updateUrl) {
        const url = new URL(window.location.href);
        if (activeCategory === "all") {
          url.searchParams.delete("category");
        } else {
          url.searchParams.set("category", activeCategory);
        }
        url.hash = "";
        window.history.replaceState(null, "", url);
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        applyCategory(tab.dataset.categoryTab, true);
        document.querySelector(".catalog-hero")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    applyCategory(activeCategory, false);
  }

  function renderDetailPage() {
    const target = document.querySelector("#productDetail");
    if (!target) return;

    const slug = document.body.dataset.product;
    const product = products.find((item) => item.slug === slug);
    if (!product) {
      target.innerHTML = `<section class="section"><div class="section-inner"><h1>${escapeHtml(t("productMissing"))}</h1></div></section>`;
      return;
    }

    const productIndex = products.findIndex((item) => item.slug === slug);
    const prev = products[(productIndex - 1 + products.length) % products.length];
    const next = products[(productIndex + 1) % products.length];
    const category = categoryById.get(product.category);
    const name = localized(product, "name");
    const prevName = localized(prev, "name");
    const nextName = localized(next, "name");
    const categoryTitle = category ? localized(category, "title") : "";
    const specs = localizedList(product, "specs").map((spec) => `<li>${escapeHtml(spec)}</li>`).join("");
    const statusText = localized(product, "status");
    const typeText = localized(product, "type");
    const status = statusText ? `<span class="status-pill detail-status">${escapeHtml(statusText)}</span>` : "";
    const type = typeText ? `<p class="work-type">${escapeHtml(typeText)}</p>` : "";
    const thumbs = product.images
      .map(
        (image, index) => `
          <button type="button" class="${index === 0 ? "is-active" : ""}" data-detail-image="${escapeHtml(productImagePath(image))}">
            <img src="${escapeHtml(productImagePath(image))}" alt="${escapeHtml(name)} ${index + 1}" />
          </button>
        `
      )
      .join("");

    document.title = `《${name}》｜墨凪 Suminagi`;

    target.innerHTML = `
      <section class="detail-page">
        <div class="detail-shell">
          <a class="back-link" href="../products.html?category=${escapeHtml(product.category)}">← ${escapeHtml(t("detailBack"))}</a>
          <div class="detail-layout">
            <div class="detail-gallery">
              <img class="detail-main-image" src="${escapeHtml(productImagePath(product.images[0]))}" alt="${escapeHtml(name)}" />
              <div class="detail-thumbs">${thumbs}</div>
            </div>
            <article class="detail-copy">
              <p class="eyebrow">${escapeHtml(categoryTitle)}</p>
              <h1>《${escapeHtml(name)}》</h1>
              ${type}
              ${status}
              <div class="detail-prose">
                ${localizedList(product, "intro").map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
              </div>
              <section class="spec-box">
                <h2>${escapeHtml(t("detailSpecs"))}</h2>
                <ul>${specs}</ul>
              </section>
            </article>
          </div>
          <nav class="detail-pager" aria-label="Product navigation">
            <a href="${escapeHtml(prev.slug)}.html">${escapeHtml(t("detailPrev"))}：《${escapeHtml(prevName)}》</a>
            <a href="${escapeHtml(next.slug)}.html">${escapeHtml(t("detailNext"))}：《${escapeHtml(nextName)}》</a>
          </nav>
        </div>
      </section>
    `;

    target.querySelector(".detail-layout")?.classList.add("is-visible");

    const mainImage = target.querySelector(".detail-main-image");
    target.querySelectorAll("[data-detail-image]").forEach((button) => {
      button.addEventListener("click", () => {
        mainImage.src = button.dataset.detailImage;
        target.querySelectorAll("[data-detail-image]").forEach((thumb) => thumb.classList.remove("is-active"));
        button.classList.add("is-active");
      });
    });
  }

  initLanguage();
  initActiveNav();
  initHero();
  initHomeHeader();
  initHomePager();
  renderProductsPage();
  renderDetailPage();
  initFeatureSelectors();
  initPageTransitions();
  initReveals();
  initPageReady();
})();
