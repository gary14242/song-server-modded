/* ==========================================================================
   松服 SongServer — Site Controller
   Loads config/site.json, renders shared navigation/footer, homepage blocks,
   3-column Markdown documentation pages, instant search, and lightbox.
   ========================================================================== */
(function () {
  const ROOT = (document.documentElement.dataset.root || ".").replace(/\/$/, "");
  const PAGE_ID = document.documentElement.dataset.page || "home";

  const ICONS = {
    pine: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"/><path d="M12 22v-3"/></svg>',
    search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    discord: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    chevronDown: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    copy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    radio: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>',
    cpu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
    refresh: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
    book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    train: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16M12 3v8M8 19l-2 3M18 22l-2-3M8 15h.01M16 15h.01"/></svg>',
    scroll: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/></svg>',
    zap: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>',
    database: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
    coins: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/></svg>',
    sparkles: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
    compass: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    download: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    scale: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
    history: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>',
    edit: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || ICONS.pine;
  }

  function resolvePath(rel) {
    if (!rel) return ROOT + "/";
    if (/^(https?:|mailto:|#)/.test(rel)) return rel;
    return ROOT + "/" + rel.replace(/^\//, "");
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     Shared Navbar & Footer
     ------------------------------------------------------------------------ */
  function renderNavbar(cfg) {
    const header = document.getElementById("site-header");
    if (!header) return;

    const navHtml = cfg.nav
      .map((item) => {
        const href = resolvePath(item.href);
        const isActive =
          (PAGE_ID !== "home" && item.href.replace(/\/$/, "") === PAGE_ID);
        return `<a class="nav-link${isActive ? " active" : ""}" href="${href}">${escapeHtml(item.label)}</a>`;
      })
      .join("");

    header.innerHTML = `
      <nav class="navbar" id="navbar" aria-label="主導覽列">
        <div class="container navbar-inner">
          <a href="${resolvePath("index.html")}" class="brand-link">
            <span class="brand-icon">${icon("pine")}</span>
            <span>${escapeHtml(cfg.site.name)}</span>
            <span class="brand-sub">${escapeHtml(cfg.site.subtitle)}</span>
          </a>
          <div class="nav-desktop">${navHtml}</div>
          <div class="nav-actions">
            <button type="button" class="search-trigger" id="open-search-btn" aria-label="搜尋全站文件">
              ${icon("search")}
              <span>搜尋</span>
              <span class="search-kbd">Ctrl K</span>
            </button>
            <div class="nav-discord-wrap">
              <a href="${escapeHtml(cfg.site.discordUrl)}" target="_blank" rel="noopener noreferrer" class="mc-btn mc-btn-discord">
                ${icon("discord")}
                <span>Discord</span>
              </a>
            </div>
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="開啟行動版選單" aria-expanded="false">
              ${icon("menu")}
            </button>
          </div>
        </div>
      </nav>
      <div class="mobile-nav-panel" id="mobile-nav-panel">
        <div class="mobile-nav-links">${navHtml}</div>
        <a href="${escapeHtml(cfg.site.discordUrl)}" target="_blank" rel="noopener noreferrer" class="mc-btn mc-btn-discord" style="width:100%;">
          ${icon("discord")}
          <span>${escapeHtml(cfg.site.discordLabel)}</span>
        </a>
      </div>
    `;

    const menuBtn = document.getElementById("mobile-menu-btn");
    const panel = document.getElementById("mobile-nav-panel");
    menuBtn.addEventListener("click", () => {
      const open = panel.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    panel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => panel.classList.remove("open"));
    });
  }

  function renderFooter(cfg) {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const links = cfg.footerLinks
      .map((l) => `<a href="${resolvePath(l.href)}">${escapeHtml(l.label)}</a>`)
      .join("");

    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-cta">
            <div>
              <h2>加入我們的社群</h2>
              <p>獲取最新浮動 IP 公告、整合包更新通知、尋找建築與鐵道隊友，或只是進來閒聊。</p>
            </div>
            <a href="${escapeHtml(cfg.site.discordUrl)}" target="_blank" rel="noopener noreferrer" class="mc-btn mc-btn-discord mc-btn-discord-lg">
              ${icon("discord")}
              <span>${escapeHtml(cfg.site.discordLabel)}</span>
            </a>
          </div>
          <div class="footer-bottom">
            <div class="footer-brand">
              ${icon("pine")}
              <span>${escapeHtml(cfg.site.name)} ${escapeHtml(cfg.site.subtitle)}</span>
            </div>
            <div class="footer-links">
              ${links}
              <a href="${escapeHtml(cfg.site.modpackRepo)}" target="_blank" rel="noopener noreferrer">整合包 Repo</a>
            </div>
            <p class="footer-copy">${escapeHtml(cfg.site.copyright)}</p>
          </div>
        </div>
      </footer>
    `;
  }

  /* ------------------------------------------------------------------------
     Homepage Sections (Driven by config/site.json)
     ------------------------------------------------------------------------ */
  function renderHomepage(cfg) {
    // Hero copy
    const heroTitle = document.getElementById("hero-title");
    const heroSub = document.getElementById("hero-subtitle");
    const heroDesc = document.getElementById("hero-desc");
    if (heroTitle) heroTitle.textContent = cfg.site.name;
    if (heroSub) heroSub.textContent = cfg.site.subtitle;
    if (heroDesc) heroDesc.textContent = cfg.site.tagline;

    // About
    const aboutCopy = document.getElementById("about-copy");
    if (aboutCopy) {
      const paras = cfg.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
      const badges = cfg.about.badges
        .map(
          (b) => `
          <div class="about-badge">
            <span class="badge-dot-icon ${escapeHtml(b.color)}">${icon(b.icon)}</span>
            <span>${escapeHtml(b.text)}</span>
          </div>`
        )
        .join("");
      aboutCopy.innerHTML = `${paras}<div class="about-badges">${badges}</div>`;
    }
    const aboutImg = document.getElementById("about-img");
    const aboutCap = document.getElementById("about-caption");
    if (aboutImg) {
      aboutImg.src = resolvePath(cfg.about.image);
      aboutImg.alt = cfg.about.imageAlt;
    }
    if (aboutCap) aboutCap.textContent = cfg.about.imageCaption;

    // Join / Floating IP Card
    const joinMount = document.getElementById("join-card-mount");
    if (joinMount) {
      const srv = cfg.server;
      const copyable = Boolean(srv.ipCopyable);
      joinMount.innerHTML = `
        <div class="ip-label-row">
          <span class="ip-label-text">伺服器連線位址</span>
          <span class="ip-type-badge">${icon("radio")} ${escapeHtml(srv.ipBadge || "浮動 IP")}</span>
        </div>
        <button type="button" class="ip-box${copyable ? " is-copyable" : ""}" id="copy-ip-btn" ${copyable ? "" : 'aria-label="伺服器浮動 IP 說明"'}>
          <span class="ip-box-value" id="server-ip-text">${escapeHtml(srv.ip)}</span>
          <span class="ip-box-action" id="copy-ip-label">
            ${copyable ? icon("copy") + "<span>複製 IP</span>" : icon("discord") + "<span>查看公告</span>"}
          </span>
        </button>
        <div class="ip-feedback" id="ip-feedback">
          ${copyable ? "點擊上方區塊即可一鍵複製目前 IP" : "目前尚未公開固定位址，請點擊上方前往 Discord 公告區查看最新 IP"}
        </div>
        <div class="floating-ip-notice">
          <strong>浮動 IP 機制說明：</strong>${escapeHtml(srv.ipHint)}
          <div class="floating-ip-meta">
            <span>最後更新：${escapeHtml(srv.ipUpdatedAt)}</span>
            <a class="floating-ip-discord" href="${escapeHtml(cfg.site.discordUrl)}" target="_blank" rel="noopener noreferrer">
              ${icon("discord")} 前往 Discord 取得最新 IP
            </a>
          </div>
        </div>
        <div class="join-meta-grid">
          <div class="join-meta-box">
            <div class="join-meta-label">遊戲版本</div>
            <div class="join-meta-value">${escapeHtml(srv.version)}</div>
            <div class="join-meta-sub">${escapeHtml(srv.versionDetail)}</div>
          </div>
          <div class="join-meta-box">
            <div class="join-meta-label">遊玩模式</div>
            <div class="join-meta-value">${escapeHtml(srv.mode)}</div>
            <div class="join-meta-sub">${escapeHtml(srv.modeDetail)}</div>
          </div>
        </div>
        <a href="${resolvePath("install/")}" class="join-footer-link">
          <span>查看整合包安裝與詳細連線教學</span>
          ${icon("arrowRight")}
        </a>
      `;

      const ipBtn = document.getElementById("copy-ip-btn");
      const ipFeedback = document.getElementById("ip-feedback");
      const ipLabel = document.getElementById("copy-ip-label");
      ipBtn.addEventListener("click", async () => {
        if (!copyable) {
          window.open(cfg.site.discordUrl, "_blank", "noopener,noreferrer");
          return;
        }
        try {
          await navigator.clipboard.writeText(srv.ip);
          ipFeedback.textContent = "已複製目前 IP：" + srv.ip;
          ipFeedback.classList.add("copied");
          ipLabel.innerHTML = icon("check") + "<span>已複製</span>";
          setTimeout(() => {
            ipFeedback.textContent = "點擊上方區塊即可一鍵複製目前 IP";
            ipFeedback.classList.remove("copied");
            ipLabel.innerHTML = icon("copy") + "<span>複製 IP</span>";
          }, 2200);
        } catch {
          ipFeedback.textContent = "請手動選取並複製：" + srv.ip;
        }
      });
    }

    // Features 3×2
    const featuresGrid = document.getElementById("features-grid");
    if (featuresGrid) {
      featuresGrid.innerHTML = cfg.features
        .map(
          (f) => `
          <div class="feature-card">
            <div class="feature-icon-box">${icon(f.icon)}</div>
            <h3>${escapeHtml(f.title)}</h3>
            <p>${escapeHtml(f.description)}</p>
          </div>`
        )
        .join("");
    }

    // Dark Guide / Wiki Grid
    const guideGrid = document.getElementById("guide-grid");
    if (guideGrid) {
      guideGrid.innerHTML = cfg.guideCards
        .map(
          (g) => `
          <a href="${resolvePath(g.href)}" class="guide-card">
            <div class="guide-card-icon">${icon(g.icon)}</div>
            <div>
              <h3>${escapeHtml(g.title)}</h3>
              <p>${escapeHtml(g.description)}</p>
            </div>
          </a>`
        )
        .join("");
    }

    // Gallery
    const galleryGrid = document.getElementById("gallery-grid");
    if (galleryGrid) {
      galleryGrid.innerHTML = cfg.gallery
        .map(
          (item) => `
          <div class="gallery-item" data-lightbox-src="${resolvePath(item.src)}" data-lightbox-caption="${escapeHtml(item.label)}">
            <img src="${resolvePath(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
            <div class="gallery-caption">${escapeHtml(item.label)}</div>
          </div>`
        )
        .join("");
    }

    // Quick Links
    const quickGrid = document.getElementById("quick-grid");
    if (quickGrid) {
      quickGrid.innerHTML = cfg.quickLinks
        .map(
          (q) => `
          <a href="${resolvePath(q.href)}" class="quick-card">
            <div class="quick-icon ${escapeHtml(q.theme)}">${icon(q.icon)}</div>
            <h3>${escapeHtml(q.title)}</h3>
            <p>${escapeHtml(q.description)}</p>
          </a>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     3-Column Documentation Page
     ------------------------------------------------------------------------ */
  function flattenSidebarPages(sidebar) {
    const list = [];
    sidebar.forEach((entry) => {
      if (entry.type === "link") {
        list.push(entry);
      } else if (entry.type === "group" && Array.isArray(entry.items)) {
        entry.items.forEach((item) => list.push(item));
      }
    });
    return list;
  }

  async function renderDocPage(cfg) {
    const pageMeta = cfg.pages[PAGE_ID];
    if (!pageMeta) return;

    document.title = `${pageMeta.title} | ${cfg.site.name} ${cfg.site.subtitle}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && pageMeta.description) {
      metaDesc.setAttribute("content", pageMeta.description);
    }

    const mobileTitle = document.getElementById("doc-mobile-current");
    if (mobileTitle) mobileTitle.textContent = pageMeta.title;

    // Render Left Sidebar
    const sidebarEl = document.getElementById("doc-sidebar");
    if (sidebarEl) {
      sidebarEl.innerHTML = cfg.sidebar
        .map((entry) => {
          if (entry.type === "link") {
            const active = entry.id === PAGE_ID ? " active" : "";
            return `<a class="sidebar-top-link${active}" href="${resolvePath(entry.href)}">${escapeHtml(entry.label)}</a>`;
          }
          const containsActive = entry.items.some((it) => it.id === PAGE_ID);
          const isOpen = entry.defaultOpen || containsActive;
          const itemsHtml = entry.items
            .map((it) => {
              const active = it.id === PAGE_ID ? " active" : "";
              return `<a class="sidebar-item-link${active}" href="${resolvePath(it.href)}">${escapeHtml(it.label)}</a>`;
            })
            .join("");
          return `
            <div class="sidebar-group${isOpen ? " open" : ""}">
              <button type="button" class="sidebar-group-btn" aria-expanded="${isOpen}">
                <span>${escapeHtml(entry.label)}</span>
                <span class="sidebar-chevron">${icon("chevronRight")}</span>
              </button>
              <div class="sidebar-items">${itemsHtml}</div>
            </div>`;
        })
        .join("");

      sidebarEl.querySelectorAll(".sidebar-group-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const group = btn.parentElement;
          const open = group.classList.toggle("open");
          btn.setAttribute("aria-expanded", String(open));
        });
      });

      // Mobile sidebar drawer
      const mobileToggle = document.getElementById("doc-mobile-toggle");
      const backdrop = document.getElementById("doc-sidebar-backdrop");
      const closeDrawer = () => {
        sidebarEl.classList.remove("mobile-open");
        if (backdrop) backdrop.classList.remove("open");
      };
      if (mobileToggle) {
        mobileToggle.addEventListener("click", () => {
          const opening = !sidebarEl.classList.contains("mobile-open");
          sidebarEl.classList.toggle("mobile-open", opening);
          if (backdrop) backdrop.classList.toggle("open", opening);
        });
      }
      if (backdrop) backdrop.addEventListener("click", closeDrawer);
    }

    // Load & Render Markdown Content
    const articleEl = document.getElementById("doc-article");
    const metaBar = document.getElementById("doc-meta-bar");
    if (metaBar) {
      const editUrl = `https://github.com/${cfg.site.repo}/edit/${cfg.site.branch}/${pageMeta.file}`;
      metaBar.innerHTML = `
        <span>最後更新：${escapeHtml(pageMeta.updatedAt || "近期更新")}</span>
        <a class="doc-edit-link" href="${editUrl}" target="_blank" rel="noopener noreferrer">
          ${icon("edit")} 在 GitHub 編輯此頁
        </a>
      `;
    }

    try {
      const res = await fetch(resolvePath(pageMeta.file));
      if (!res.ok) throw new Error("無法載入文件：" + pageMeta.file);
      const md = await res.text();
      const parsed = window.SongMarkdown.parse(md);
      articleEl.innerHTML = parsed.html;

      // Wire code copy buttons
      articleEl.querySelectorAll("[data-copy-code]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const code = btn.closest(".code-block").querySelector("code").textContent;
          try {
            await navigator.clipboard.writeText(code);
            btn.textContent = "已複製";
            setTimeout(() => (btn.textContent = "複製"), 1800);
          } catch {
            btn.textContent = "複製失敗";
          }
        });
      });

      // Wire image lightbox inside docs
      articleEl.querySelectorAll("img").forEach((img) => {
        img.dataset.lightboxSrc = img.src;
        img.dataset.lightboxCaption = img.alt || "";
      });

      // Render Right TOC
      const tocList = document.getElementById("toc-list");
      const tocWrap = document.getElementById("doc-toc");
      if (tocList && parsed.headings.length > 0) {
        tocList.innerHTML = parsed.headings
          .map(
            (h) =>
              `<li><a class="toc-link depth-${h.level}" href="#${h.id}" data-toc-id="${h.id}">${escapeHtml(h.text)}</a></li>`
          )
          .join("");

        // Scroll spy
        const tocLinks = Array.from(tocList.querySelectorAll(".toc-link"));
        const headingEls = parsed.headings
          .map((h) => document.getElementById(h.id))
          .filter(Boolean);

        const updateActiveToc = () => {
          let currentId = headingEls[0] ? headingEls[0].id : null;
          for (const el of headingEls) {
            if (el.getBoundingClientRect().top <= 130) {
              currentId = el.id;
            }
          }
          tocLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.tocId === currentId);
          });
        };
        window.addEventListener("scroll", updateActiveToc, { passive: true });
        updateActiveToc();
      } else if (tocWrap) {
        tocWrap.style.display = "none";
      }
    } catch (err) {
      articleEl.innerHTML = `<h1>載入失敗</h1><p>${escapeHtml(err.message)}</p>`;
    }

    // Prev / Next Pagination
    const pagerEl = document.getElementById("doc-pager");
    if (pagerEl) {
      const flat = flattenSidebarPages(cfg.sidebar);
      const idx = flat.findIndex((p) => p.id === PAGE_ID);
      const prev = idx > 0 ? flat[idx - 1] : null;
      const next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;
      pagerEl.innerHTML = `
        ${
          prev
            ? `<a class="pager-link prev" href="${resolvePath(prev.href)}"><span class="pager-dir">← 上一頁</span><span class="pager-title">${escapeHtml(prev.label)}</span></a>`
            : "<div></div>"
        }
        ${
          next
            ? `<a class="pager-link next" href="${resolvePath(next.href)}"><span class="pager-dir">下一頁 →</span><span class="pager-title">${escapeHtml(next.label)}</span></a>`
            : ""
        }
      `;
    }
  }

  /* ------------------------------------------------------------------------
     Instant Full-Text Site Search Modal
     ------------------------------------------------------------------------ */
  function setupSearch(cfg) {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.id = "search-modal-overlay";
    overlay.innerHTML = `
      <div class="search-modal" role="dialog" aria-modal="true" aria-label="搜尋松服文件">
        <div class="search-input-row">
          ${icon("search")}
          <input type="text" class="search-input" id="site-search-input" placeholder="搜尋規則、任務書、模組特色、指令或更新日誌…" autocomplete="off" />
          <button type="button" class="search-close-btn" id="search-close-btn">ESC</button>
        </div>
        <div class="search-results" id="site-search-results">
          <div class="search-empty">輸入關鍵字即可搜尋全站 Markdown 文件</div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const input = document.getElementById("site-search-input");
    const resultsEl = document.getElementById("site-search-results");
    const closeBtn = document.getElementById("search-close-btn");
    let indexCache = null;

    async function loadIndex() {
      if (indexCache) return indexCache;
      const entries = Object.entries(cfg.pages);
      const loaded = await Promise.all(
        entries.map(async ([id, meta]) => {
          try {
            const res = await fetch(resolvePath(meta.file));
            const raw = res.ok ? await res.text() : "";
            const plain = raw
              .replace(/```[\s\S]*?```/g, " ")
              .replace(/<\/?(details|summary)[^>]*>/gi, " ")
              .replace(/\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]/gi, " ")
              .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
              .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
              .replace(/[#>*`[\]()|_~-]/g, " ")
              .replace(/\s+/g, " ")
              .trim();
            return { id, title: meta.title, href: resolvePath(id + "/"), text: plain };
          } catch {
            return { id, title: meta.title, href: resolvePath(id + "/"), text: "" };
          }
        })
      );
      indexCache = loaded;
      return loaded;
    }

    function openSearch() {
      overlay.classList.add("open");
      input.focus();
      loadIndex();
    }

    function closeSearch() {
      overlay.classList.remove("open");
    }

    const openBtn = document.getElementById("open-search-btn");
    if (openBtn) openBtn.addEventListener("click", openSearch);
    closeBtn.addEventListener("click", closeSearch);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeSearch();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape") {
        closeSearch();
        const lb = document.getElementById("lightbox-overlay");
        if (lb) lb.classList.remove("open");
      }
    });

    input.addEventListener("input", async () => {
      const q = input.value.trim();
      if (!q) {
        resultsEl.innerHTML = '<div class="search-empty">輸入關鍵字即可搜尋全站 Markdown 文件</div>';
        return;
      }
      const docs = await loadIndex();
      const lower = q.toLowerCase();
      const hits = docs
        .filter(
          (d) =>
            d.title.toLowerCase().includes(lower) || d.text.toLowerCase().includes(lower)
        )
        .map((d) => {
          const pos = d.text.toLowerCase().indexOf(lower);
          const start = Math.max(0, pos - 32);
          const end = Math.min(d.text.length, (pos >= 0 ? pos : 0) + q.length + 68);
          let snippet = (start > 0 ? "…" : "") + d.text.slice(start, end) + (end < d.text.length ? "…" : "");
          const safeQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          snippet = escapeHtml(snippet).replace(new RegExp(safeQ, "gi"), (m) => `<mark>${m}</mark>`);
          return `
            <a class="search-result-item" href="${d.href}">
              <div class="search-result-title">${escapeHtml(d.title)}</div>
              <div class="search-result-snippet">${snippet}</div>
            </a>`;
        });

      resultsEl.innerHTML = hits.length
        ? hits.join("")
        : `<div class="search-empty">找不到包含「${escapeHtml(q)}」的內容</div>`;
    });
  }

  /* ------------------------------------------------------------------------
     Image Lightbox
     ------------------------------------------------------------------------ */
  function setupLightbox() {
    const lb = document.createElement("div");
    lb.className = "lightbox-overlay";
    lb.id = "lightbox-overlay";
    lb.innerHTML = `
      <div class="lightbox-inner">
        <img id="lightbox-img" src="" alt="" />
        <div class="lightbox-caption" id="lightbox-caption"></div>
      </div>
    `;
    document.body.appendChild(lb);

    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-lightbox-src]");
      if (target) {
        document.getElementById("lightbox-img").src = target.dataset.lightboxSrc;
        document.getElementById("lightbox-caption").textContent = target.dataset.lightboxCaption || "";
        lb.classList.add("open");
      }
    });

    lb.addEventListener("click", () => lb.classList.remove("open"));
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  async function init() {
    try {
      const res = await fetch(resolvePath("config/site.json"));
      if (!res.ok) throw new Error("無法讀取 config/site.json");
      const cfg = await res.json();

      renderNavbar(cfg);
      renderFooter(cfg);
      setupSearch(cfg);
      setupLightbox();

      if (PAGE_ID === "home") {
        renderHomepage(cfg);
      } else {
        await renderDocPage(cfg);
      }
    } catch (err) {
      console.error(err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
