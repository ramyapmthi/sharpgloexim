import {
  getCategories,
  getProducts,
  getProductById,
  getCategoryBySlug,
  getProductsByCategory
} from './cmsStore.js';
import { updateSEO } from './seo.js';
import { initWorldMap } from './mapAnimation.js';
import { openRFQModal } from './quoteManager.js';
import { renderAdminDashboard } from './adminDashboard.js';

export function initRouter() {
  const appContainer = document.getElementById('appContainer');

  function route() {
    const hash = window.location.hash || '#/';
    window.scrollTo(0, 0);

    // Dynamic Route Matching
    if (hash === '#/' || hash === '') {
      renderHome(appContainer);
    } else if (hash === '#/why-us') {
      renderWhyUs(appContainer);
    } else if (hash === '#/export') {
      renderExportIndex(appContainer);
    } else if (hash.startsWith('#/export/')) {
      const categoryId = hash.replace('#/export/', '');
      renderCategoryPage(appContainer, categoryId);
    } else if (hash.startsWith('#/product/')) {
      const productId = hash.replace('#/product/', '');
      renderProductPage(appContainer, productId);
    } else if (hash === '#/import') {
      renderImportPage(appContainer);
    } else if (hash === '#/connect') {
      renderConnectPage(appContainer);
    } else if (hash === '#/admin') {
      renderAdminDashboard(appContainer);
    } else if (hash === '#/privacy') {
      renderPrivacyPage(appContainer);
    } else if (hash === '#/terms') {
      renderTermsPage(appContainer);
    } else {
      render404Page(appContainer);
    }

    // Attach event listeners for dynamic RFQ buttons
    document.querySelectorAll('.open-rfq-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const p = btn.getAttribute('data-product') || '';
        const v = btn.getAttribute('data-variant') || '';
        openRFQModal(p, v);
      });
    });

    // Highlight Active Nav Links
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === hash || (hash.startsWith('#/export') && href === '#/export')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('load', route);
  route();
}

// ----------------------------------------------------
// 1. HOME VIEW
// ----------------------------------------------------
function renderHome(container) {
  updateSEO({
    title: "Sharp Global Exim | Enterprise B2B Product Export Portal",
    description: "Premier Indian B2B export partner for Fresh Fruits, Fresh Vegetables, Seafood, Araku Coffee, Coconut Derivatives & Spices. APEDA, FSSAI, GlobalGAP & HACCP certified."
  });

  const categories = getCategories();

  container.innerHTML = `
    <!-- HERO SECTION -->
    <section class="hero-wrapper">
      <div class="container hero-content" style="position: relative; z-index: 2;">
        <div style="max-width: 840px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.15); color: #F7E5A9; border-color: rgba(212,175,55,0.4);">
            ✨ Apple-Grade Luxury B2B Export Portal
          </div>
          <h1 class="hero-title">Connecting India's Finest Export Products with Global Buyers</h1>
          <p class="hero-sub">
            Direct farm-to-shipment export partner for Fresh Produce, Premium Seafood, Basmati Rice, Araku Coffee, Coconut Products, and High-Curcumin Indian Spices. Temperature-controlled reefer logistics & 100% APEDA traceability.
          </p>
          <div class="hero-buttons">
            <button class="btn btn-gold open-rfq-btn" data-product="General Export Request">Request B2B Quotation</button>
            <a href="#/export" class="btn btn-outline" style="color: #FFF; border-color: rgba(255,255,255,0.4);">Explore All Products</a>
            <button class="btn btn-outline-gold download-catalogue-btn">Download Corporate Catalogue</button>
          </div>
        </div>

        <div class="hero-badge-grid">
          <div class="hero-badge-item">
            <div style="font-size: 1.8rem;">🚢</div>
            <div>
              <div style="font-weight: 700; color: #FFF; font-size: 0.95rem;">Reefer Logistics</div>
              <div style="font-size: 0.8rem; color: rgba(255,255,255,0.7);">Cold-Chain Preservation</div>
            </div>
          </div>
          <div class="hero-badge-item">
            <div style="font-size: 1.8rem;">🏅</div>
            <div>
              <div style="font-weight: 700; color: #FFF; font-size: 0.95rem;">Global GAP & APEDA</div>
              <div style="font-size: 0.8rem; color: rgba(255,255,255,0.7);">100% Certified Farms</div>
            </div>
          </div>
          <div class="hero-badge-item">
            <div style="font-size: 1.8rem;">📦</div>
            <div>
              <div style="font-weight: 700; color: #FFF; font-size: 0.95rem;">Custom Private Label</div>
              <div style="font-size: 0.8rem; color: rgba(255,255,255,0.7);">OEM Retail Packaging</div>
            </div>
          </div>
          <div class="hero-badge-item">
            <div style="font-size: 1.8rem;">🌍</div>
            <div>
              <div style="font-weight: 700; color: #FFF; font-size: 0.95rem;">50+ Export Markets</div>
              <div style="font-size: 0.8rem; color: rgba(255,255,255,0.7);">USA, EU, Gulf & Asia</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS COUNTER BAR -->
    <section class="section-padding stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-number" data-target="50">0+</div>
            <div style="color: var(--text-light); font-size: 0.9rem; font-weight: 600;">Export Destinations</div>
          </div>
          <div class="stat-card">
            <div class="stat-number" data-target="1000">0+</div>
            <div style="color: var(--text-light); font-size: 0.9rem; font-weight: 600;">Successful Containers Shipped</div>
          </div>
          <div class="stat-card">
            <div class="stat-number" data-target="30">0+</div>
            <div style="color: var(--text-light); font-size: 0.9rem; font-weight: 600;">Product Categories & Line Items</div>
          </div>
          <div class="stat-card">
            <div class="stat-number" data-target="100">0%</div>
            <div style="color: var(--text-light); font-size: 0.9rem; font-weight: 600;">Quality & APEDA Inspection Passed</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CATEGORIES SHOWCASE GRID -->
    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div style="text-align: center; max-width: 700px; margin: 0 auto 50px;">
          <div class="section-tag">Primary Export Divisions</div>
          <h2 style="font-size: 2.5rem; margin-bottom: 16px;">Curated B2B Export Categories</h2>
          <p style="color: var(--text-muted);">Sourced directly from certified agricultural clusters across India with complete quality assurance.</p>
        </div>

        <div class="grid-3">
          ${categories.map(cat => `
            <div class="category-card">
              <div class="category-img-wrap">
                <img src="${cat.image}" alt="${cat.name}" class="category-img" />
                <div style="position: absolute; top: 16px; right: 16px; background: rgba(11,61,46,0.85); backdrop-filter: blur(8px); color: var(--accent-light); font-size: 0.75rem; font-weight: 800; padding: 4px 12px; border-radius: 999px; border: 1px solid var(--border-gold);">
                  ${cat.productCount || 0} Products
                </div>
              </div>
              <div class="category-body">
                <h3 class="category-title">${cat.name}</h3>
                <div style="font-size: 0.85rem; color: var(--accent-dark); font-weight: 600; margin-bottom: 8px;">${cat.tagline || ''}</div>
                <p class="category-desc">${cat.description}</p>
                <a href="#/export/${cat.slug}" class="btn btn-outline" style="margin-top: auto;">Explore ${cat.name} &rarr;</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>


    <!-- QUALITY ASSURANCE TIMELINE -->
    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div style="text-align: center; max-width: 700px; margin: 0 auto 50px;">
          <div class="section-tag">Cold-Chain & Compliance</div>
          <h2 style="font-size: 2.5rem; margin-bottom: 16px;">End-to-End Quality Inspection Workflow</h2>
          <p style="color: var(--text-muted);">From orchard harvesting to container sealing, every step is rigorously monitored.</p>
        </div>

        <div class="timeline-grid">
          <div class="timeline-step">
            <div class="step-num">1</div>
            <h4 style="margin-bottom: 8px; font-size: 1.1rem;">Farm Harvest & Sorting</h4>
            <p style="font-size: 0.88rem; color: var(--text-muted);">Hand-picked at physiological maturity from APEDA registered orchards and coastal farms.</p>
          </div>
          <div class="timeline-step">
            <div class="step-num">2</div>
            <h4 style="margin-bottom: 8px; font-size: 1.1rem;">Hydro-Cooling & Washing</h4>
            <p style="font-size: 0.88rem; color: var(--text-muted);">Ozone washing, de-sapping, hot water or VHT treatment to prevent post-harvest decay.</p>
          </div>
          <div class="timeline-step">
            <div class="step-num">3</div>
            <h4 style="margin-bottom: 8px; font-size: 1.1rem;">Grade & Packhouse Sorting</h4>
            <p style="font-size: 0.88rem; color: var(--text-muted);">Electronic optical weight & size calibration under strict ISO 22000 & HACCP standards.</p>
          </div>
          <div class="timeline-step">
            <div class="step-num">4</div>
            <h4 style="margin-bottom: 8px; font-size: 1.1rem;">Reefer Container Shipping</h4>
            <p style="font-size: 0.88rem; color: var(--text-muted);">Continuous temperature & humidity data-logging until arrival at buyer's port.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CALL TO ACTION -->
    <section class="section-padding" style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); color: #FFF; text-align: center;">
      <div class="container" style="max-width: 800px;">
        <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Partner With Us</div>
        <h2 style="font-size: 2.8rem; color: #FFF; margin-bottom: 20px;">Ready to Source Premium Indian Exports?</h2>
        <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85); margin-bottom: 36px;">
          Submit your RFQ to receive competitive FOB/CIF pricing, phytosanitary certifications, packaging mockups, and container loading schedules within 24 hours.
        </p>
        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-gold open-rfq-btn" data-product="General Inquiry">Request Official Quotation</button>
          <a href="#/connect" class="btn btn-outline" style="color: #FFF; border-color: rgba(255,255,255,0.4);">Contact Export Desk</a>
        </div>
      </div>
    </section>
  `;
}

// ----------------------------------------------------
// 2. WHY US VIEW
// ----------------------------------------------------
function renderWhyUs(container) {
  updateSEO({
    title: "Why Us | Sharp Global Exim B2B Export Excellence",
    description: "Discover why global importers trust Sharp Global Exim for APEDA compliance, cold-chain integrity, end-to-end traceability, and premium Indian exports."
  });

  container.innerHTML = `
    <section class="section-padding" style="background: linear-gradient(135deg, #072B24 0%, #0B3D2E 100%); color: #FFF; padding-top: 140px;">
      <div class="container">
        <div style="max-width: 800px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.15); color: var(--accent-light);">Our Commitment to Quality</div>
          <h1 style="font-size: 3rem; color: #FFF; margin-bottom: 20px;">Why Global Buyers Choose Sharp Global Exim</h1>
          <p style="font-size: 1.15rem; color: rgba(255,255,255,0.85);">
            Uncompromising quality control, direct farm partnerships, multi-modal cold-chain infrastructure, and transparent trade practices.
          </p>
        </div>
      </div>
    </section>

    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div class="grid-2" style="align-items: center; margin-bottom: 70px;">
          <div>
            <div class="section-tag">APEDA & GlobalGAP Certified</div>
            <h2 style="font-size: 2.2rem; margin-bottom: 18px;">Direct Harvest from Certified Indian Orchards</h2>
            <p style="color: var(--text-muted); margin-bottom: 16px;">
              We eliminate middlemen by partnering directly with registered farm cooperatives across Maharashtra, Andhra Pradesh, Gujarat, Tamil Nadu, and Punjab.
            </p>
            <p style="color: var(--text-muted); margin-bottom: 24px;">
              Every batch undergoes strict residue testing by ISO 17025 accredited laboratories to ensure complete compliance with EU, USFDA, and Gulf MRL standards.
            </p>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px;">
              <div style="background: var(--bg-light); padding: 14px; border-radius: 12px; border-left: 3px solid var(--accent);">
                <div style="font-weight: 800; color: var(--primary);">APEDA Registered</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Official Indian Export License</div>
              </div>
              <div style="background: var(--bg-light); padding: 14px; border-radius: 12px; border-left: 3px solid var(--accent);">
                <div style="font-weight: 800; color: var(--primary);">HACCP & ISO 22000</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Food Safety Management</div>
              </div>
            </div>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80" alt="Farm Inspection" style="width: 100%; border-radius: 20px; box-shadow: var(--shadow-lg);" />
          </div>
        </div>

        <div class="grid-3">
          <div style="background: var(--bg-light); padding: 30px; border-radius: 20px; border: 1px solid var(--border-light);">
            <div style="font-size: 2.2rem; margin-bottom: 16px;">❄️</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 12px;">Unbroken Cold Chain</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted);">Pre-cooling chambers, refrigerated transport vans, and atmosphere-controlled reefer containers ensure zero thermal shock.</p>
          </div>
          <div style="background: var(--bg-light); padding: 30px; border-radius: 20px; border: 1px solid var(--border-light);">
            <div style="font-size: 2.2rem; margin-bottom: 16px;">🏷️</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 12px;">Private Label & OEM</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted);">Custom printed cartons, consumer punnets, vacuum bags, and barcode labeling engineered to buyer specifications.</p>
          </div>
          <div style="background: var(--bg-light); padding: 30px; border-radius: 20px; border: 1px solid var(--border-light);">
            <div style="font-size: 2.2rem; margin-bottom: 16px;">🔍</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 12px;">100% QR Traceability</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted);">Full digital traceability tracking product origin from farm lot number down to final container bill of lading.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ----------------------------------------------------
// 3. MASTER EXPORT CATALOG VIEW
// ----------------------------------------------------
function renderExportIndex(container) {
  updateSEO({
    title: "Export Products Directory | Sharp Global Exim",
    description: "Browse our complete B2B export catalog covering Fresh Fruits, Fresh Vegetables, Seafood, Araku Coffee, Coconut Products & Indian Spices."
  });

  const categories = getCategories();
  const products = getProducts();

  container.innerHTML = `
    <section class="section-padding" style="background: var(--dark-bg); color: #FFF; padding-top: 140px;">
      <div class="container">
        <div style="max-width: 800px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Master B2B Catalogue</div>
          <h1 style="font-size: 3rem; color: #FFF; margin-bottom: 16px;">Indian Export Products Directory</h1>
          <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85);">
            Explore premium agricultural produce, seafood, coffee, coconut products & spices available for containerized global shipping.
          </p>
        </div>
      </div>
    </section>

    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        
        <!-- SEARCH & CATEGORY FILTER TABS -->
        <div style="margin-bottom: 40px; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; gap: 16px; flex-wrap: wrap; justify-content: space-between; align-items: center;">
            <input type="text" id="catalogSearchInput" class="form-control" placeholder="🔍 Search by product name, HS Code, or variety..." style="max-width: 420px; padding: 12px 18px;" />
            <button class="btn btn-gold download-catalogue-btn">Download Full PDF Catalogue</button>
          </div>

          <div style="display: flex; gap: 10px; flex-wrap: wrap;" id="categoryFilterContainer">
            <button class="cat-filter-btn active" data-cat="all">All Products (${products.length})</button>
            ${categories.map(c => `
              <button class="cat-filter-btn" data-cat="${c.id}">${c.name} (${products.filter(p => p.categoryId === c.id).length})</button>
            `).join('')}
          </div>
        </div>

        <!-- PRODUCTS GRID -->
        <div class="grid-3" id="masterProductGrid">
          ${products.map(p => renderProductCardHTML(p)).join('')}
        </div>

      </div>
    </section>
  `;

  // Attach search & filter handlers
  const searchInput = container.querySelector('#catalogSearchInput');
  const catButtons = container.querySelectorAll('.cat-filter-btn');
  const productGrid = container.querySelector('#masterProductGrid');

  let activeCategory = 'all';

  function filterProducts() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const filtered = products.filter(p => {
      const matchCat = activeCategory === 'all' || p.categoryId === activeCategory;
      const matchQuery = !query || 
        p.name.toLowerCase().includes(query) || 
        (p.hsCode && p.hsCode.includes(query)) ||
        (p.description && p.description.toLowerCase().includes(query)) ||
        (p.varieties && p.varieties.some(v => v.name.toLowerCase().includes(query)));
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      productGrid.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 60px 20px; text-align: center; background: var(--bg-light); border-radius: 20px;">
          <div style="font-size: 2.5rem; margin-bottom: 12px;">🔍</div>
          <h3 style="font-size: 1.4rem; color: var(--primary); margin-bottom: 8px;">No matching products found</h3>
          <p style="color: var(--text-muted);">Try adjusting your search terms or selecting a different category filter.</p>
        </div>
      `;
    } else {
      productGrid.innerHTML = filtered.map(p => renderProductCardHTML(p)).join('');
    }
  }

  if (searchInput) searchInput.addEventListener('input', filterProducts);
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-cat');
      filterProducts();
    });
  });
}

function renderProductCardHTML(p) {
  return `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.heroImage}" alt="${p.name}" class="product-img" />
        <div style="position: absolute; top: 14px; left: 14px; background: rgba(11,61,46,0.9); backdrop-filter: blur(6px); color: var(--accent-light); font-size: 0.75rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; border: 1px solid var(--border-gold);">
          ${p.categoryName || 'Export Item'}
        </div>
        ${p.hsCode ? `<div style="position: absolute; bottom: 14px; right: 14px; background: rgba(0,0,0,0.75); color: #FFF; font-size: 0.72rem; font-family: monospace; padding: 2px 8px; border-radius: 4px;">HS: ${p.hsCode}</div>` : ''}
      </div>
      <div class="product-body">
        <h3 class="product-title">${p.name}</h3>
        <div class="product-origin">📍 ${p.origin ? p.origin.split(',')[0] : 'India'}</div>
        <p class="product-desc">${p.tagline || (p.description ? p.description.substring(0, 95) + '...' : '')}</p>
        <div style="margin-top: auto; display: flex; gap: 8px;">
          <a href="#/product/${p.id}" class="btn btn-outline" style="flex: 1; padding: 10px 14px; font-size: 0.85rem; text-align: center;">View Details</a>
          <button class="btn btn-gold open-rfq-btn" data-product="${p.name}" style="padding: 10px 16px; font-size: 0.85rem;">Get RFQ</button>
        </div>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// 4. CATEGORY LANDING PAGE VIEW
// ----------------------------------------------------
function renderCategoryPage(container, categoryId) {
  const category = getCategoryBySlug(categoryId);
  if (!category) {
    render404Page(container);
    return;
  }

  const categoryProducts = getProductsByCategory(category.id);

  updateSEO({
    title: `${category.name} Export | Sharp Global Exim`,
    description: category.description || `Export quality ${category.name} from India. Direct farm sourcing, cold-chain preserved, and APEDA certified.`
  });

  container.innerHTML = `
    <!-- CATEGORY HERO -->
    <section class="section-padding" style="background: linear-gradient(135deg, #072B24 0%, #0B3D2E 100%); color: #FFF; padding-top: 140px;">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 40px; align-items: center;">
          <div>
            <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Category Landing Page</div>
            <h1 style="font-size: 3rem; color: #FFF; margin-bottom: 16px;">${category.name}</h1>
            <p style="font-size: 1.15rem; color: var(--accent-light); font-weight: 600; margin-bottom: 16px;">${category.tagline || ''}</p>
            <p style="color: rgba(255,255,255,0.85); line-height: 1.7; margin-bottom: 24px;">${category.description}</p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              <button class="btn btn-gold open-rfq-btn" data-product="${category.name} Category Inquiry">Inquire Category Bulk Supply</button>
              <button class="btn btn-outline-gold download-catalogue-btn">Download Category Specs</button>
            </div>
          </div>
          <div>
            <img src="${category.image}" alt="${category.name}" style="width: 100%; height: 320px; object-fit: cover; border-radius: 24px; border: 1px solid var(--border-gold); box-shadow: var(--shadow-lg);" />
          </div>
        </div>
      </div>
    </section>

    <!-- PRODUCTS IN THIS CATEGORY -->
    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div style="margin-bottom: 40px;">
          <h2 style="font-size: 2.2rem; margin-bottom: 10px;">Available ${category.name} Lineup (${categoryProducts.length} Items)</h2>
          <p style="color: var(--text-muted);">Select any product to view full variety breakdowns, specifications, packaging, and export documentation.</p>
        </div>

        <div class="grid-3">
          ${categoryProducts.map(p => renderProductCardHTML(p)).join('')}
        </div>
      </div>
    </section>

    <!-- CATEGORY COMPLIANCE BAR -->
    <section class="section-padding" style="background: var(--bg-light); border-top: 1px solid var(--border-light);">
      <div class="container">
        <div style="text-align: center; max-width: 700px; margin: 0 auto 30px;">
          <h3 style="font-size: 1.8rem; margin-bottom: 10px;">Quality & Compliance Certifications</h3>
          <p style="color: var(--text-muted);">Every shipment of ${category.name} adheres strictly to international import standards.</p>
        </div>

        <div style="display: flex; justify-content: center; align-items: center; gap: 24px; flex-wrap: wrap;">
          <div class="cert-badge">APEDA Compliant</div>
          <div class="cert-badge">FSSAI Certified</div>
          <div class="cert-badge">HACCP Certified</div>
          <div class="cert-badge">ISO 22000</div>
          <div class="cert-badge">GlobalG.A.P.</div>
          <div class="cert-badge">Phytosanitary Certified</div>
        </div>
      </div>
    </section>
  `;
}

// ----------------------------------------------------
// 5. PREMIUM PRODUCT DETAIL PAGE VIEW
// ----------------------------------------------------
function renderProductPage(container, productId) {
  const product = getProductById(productId);
  if (!product) {
    render404Page(container);
    return;
  }

  updateSEO({
    title: `${product.name} Export | Sharp Global Exim`,
    description: product.description ? product.description.substring(0, 160) : `Buy export grade ${product.name} from India. Detailed specifications, varieties, cold chain info, packaging, and pricing.`
  });

  const varieties = product.varieties || [];
  const specs = product.specifications || [];
  const packaging = product.packagingOptions || [];
  const benefits = product.benefits || [];
  const faqs = product.faqs || [];

  container.innerHTML = `
    <!-- BREADCRUMB HEADER -->
    <div style="background: var(--dark-bg); color: #FFF; padding-top: 130px; padding-bottom: 30px; border-bottom: 1px solid var(--border-gold);">
      <div class="container">
        <div style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 12px; display: flex; gap: 8px; align-items: center;">
          <a href="#/" style="color: var(--accent-light); text-decoration: none;">Home</a> /
          <a href="#/export" style="color: var(--accent-light); text-decoration: none;">Export Products</a> /
          <a href="#/export/${product.categoryId}" style="color: var(--accent-light); text-decoration: none;">${product.categoryName}</a> /
          <span style="color: #FFF;">${product.name}</span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
          <div>
            <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light); margin-bottom: 8px;">
              ${product.categoryName} Export Division
            </div>
            <h1 style="font-size: 2.8rem; color: #FFF; margin-bottom: 6px;">${product.name}</h1>
            <div style="color: var(--accent-light); font-weight: 600; font-size: 1.05rem;">${product.tagline || ''}</div>
          </div>
          <div>
            <button class="btn btn-gold open-rfq-btn" data-product="${product.name}" style="padding: 14px 28px; font-size: 1rem;">
              Request Quotation (RFQ)
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- MAIN PRODUCT DETAIL CONTAINER -->
    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        
        <!-- TOP PRODUCT GRID (GALLERY & QUICK SUMMARY) -->
        <div class="grid-2" style="margin-bottom: 60px; align-items: start;">
          
          <!-- IMAGE GALLERY -->
          <div>
            <div style="position: relative; overflow: hidden; border-radius: 20px; border: 1px solid var(--border-light); margin-bottom: 16px; height: 420px;">
              <img id="mainGalleryImg" src="${product.heroImage}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease;" />
              <div style="position: absolute; bottom: 16px; left: 16px; background: rgba(11,61,46,0.9); backdrop-filter: blur(8px); color: var(--accent-light); padding: 6px 14px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; border: 1px solid var(--border-gold);">
                📍 Origin: ${product.origin || 'India'}
              </div>
            </div>

            <!-- THUMBNAIL STRIP -->
            <div style="display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px;">
              <img class="thumb-img active" src="${product.heroImage}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 12px; cursor: pointer; border: 2px solid var(--accent);" />
              ${(product.gallery || []).map(imgUrl => `
                <img class="thumb-img" src="${imgUrl}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 12px; cursor: pointer; border: 2px solid transparent;" />
              `).join('')}
            </div>
          </div>

          <!-- PRODUCT SUMMARY CARD -->
          <div style="background: var(--bg-light); padding: 32px; border-radius: 24px; border: 1px solid var(--border-light); box-shadow: var(--shadow-sm);">
            <h3 style="font-size: 1.4rem; margin-bottom: 16px; color: var(--primary);">Export Snapshot</h3>
            
            <div style="display: flex; flex-direction: column; gap: 14px; margin-bottom: 24px; font-size: 0.95rem;">
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">HS Code:</span>
                <span style="font-weight: 800; font-family: monospace; color: var(--primary);">${product.hsCode || 'N/A'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">Harvest Season:</span>
                <span style="font-weight: 700; color: var(--primary);">${product.harvestSeason || 'Year-Round'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">MOQ (Minimum Order):</span>
                <span style="font-weight: 700; color: var(--accent-dark);">${product.moq || '1 x 20ft / 40ft Container'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">Loading Capacity:</span>
                <span style="font-weight: 700; color: var(--primary);">${product.loadingCapacity || 'Standard Reefer Container'}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">Shelf Life & Temp:</span>
                <span style="font-weight: 700; color: var(--primary);">${product.shelfLife || ''} (${product.storageTemp || ''})</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-light); padding-bottom: 8px;">
                <span style="color: var(--text-muted); font-weight: 600;">Private Labeling:</span>
                <span style="font-weight: 700; color: #10B981;">Available (OEM)</span>
              </div>
            </div>

            <!-- QUALITY BADGES MINI -->
            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px;">
              <span style="background: rgba(11,61,46,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;">APEDA</span>
              <span style="background: rgba(11,61,46,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;">FSSAI</span>
              <span style="background: rgba(11,61,46,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;">HACCP</span>
              <span style="background: rgba(11,61,46,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;">GlobalG.A.P.</span>
              <span style="background: rgba(11,61,46,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 999px;">Phytosanitary</span>
            </div>

            <div style="display: flex; gap: 12px;">
              <button class="btn btn-gold open-rfq-btn" data-product="${product.name}" style="flex: 1; justify-content: center;">
                Request Quote
              </button>
              <button class="btn btn-outline-gold download-catalogue-btn" style="padding: 12px 18px;">
                PDF Specs
              </button>
            </div>
          </div>
        </div>

        <!-- OVERVIEW & PRODUCT STORY (500+ WORDS) -->
        <div style="margin-bottom: 60px; max-width: 960px;">
          <div class="section-tag">Product Story & Overview</div>
          <h2 style="font-size: 2rem; margin-bottom: 18px;">Comprehensive Overview</h2>
          <div style="font-size: 1.05rem; color: var(--text-main); line-height: 1.8; space-y: 16px;">
            <p style="margin-bottom: 16px;">${product.overview || ''}</p>
            <p style="margin-bottom: 16px;">${product.description || ''}</p>
          </div>
        </div>

        <!-- VARIETIES SECTION WITH DETAIL MODAL CARDS -->
        ${varieties.length > 0 ? `
          <div style="margin-bottom: 60px;">
            <div class="section-tag">Product Varieties & Cultivars</div>
            <h2 style="font-size: 2rem; margin-bottom: 24px;">Available Varieties (${varieties.length})</h2>
            <div class="grid-3" id="varietiesGrid">
              ${varieties.map((v, idx) => `
                <div class="variety-card" style="background: #FFF; border: 1px solid var(--border-light); border-radius: 16px; padding: 22px; display: flex; flex-direction: column; transition: var(--transition);">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <h4 style="font-size: 1.2rem; color: var(--primary);">${v.name}</h4>
                    <span style="font-size: 0.75rem; background: var(--accent-light); color: var(--accent-dark); padding: 3px 8px; border-radius: 999px; font-weight: 800;">Variety #${idx + 1}</span>
                  </div>
                  <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 16px; flex-grow: 1;">${v.desc || ''}</p>
                  
                  <div style="font-size: 0.85rem; display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px;">
                    ${v.season ? `<div><strong>Season:</strong> ${v.season}</div>` : ''}
                    ${v.sweetness ? `<div><strong>Sweetness/Brix:</strong> ${v.sweetness}</div>` : ''}
                    ${v.originStates ? `<div><strong>Origin:</strong> ${v.originStates}</div>` : ''}
                  </div>

                  <button class="btn btn-outline btn-view-variety-detail" data-variety-idx="${idx}" style="font-size: 0.82rem; padding: 8px 14px; text-align: center;">
                    View Variety Specs &rarr;
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- SPECIFICATIONS TABLE -->
        ${specs.length > 0 ? `
          <div style="margin-bottom: 60px;">
            <div class="section-tag">Quality Parameters</div>
            <h2 style="font-size: 2rem; margin-bottom: 24px;">Technical Specifications Table</h2>
            <div style="background: var(--bg-light); border-radius: 20px; border: 1px solid var(--border-light); overflow: hidden;">
              <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;">
                <thead>
                  <tr style="background: var(--primary); color: #FFF;">
                    <th style="padding: 14px 24px; font-size: 1rem;">Parameter / Characteristic</th>
                    <th style="padding: 14px 24px; font-size: 1rem;">Export Specification Value</th>
                  </tr>
                </thead>
                <tbody>
                  ${specs.map((s, i) => `
                    <tr style="border-bottom: 1px solid var(--border-light); background: ${i % 2 === 0 ? '#FFF' : 'var(--bg-light)'};">
                      <td style="padding: 14px 24px; font-weight: 700; color: var(--primary);">${s.key}</td>
                      <td style="padding: 14px 24px; color: var(--text-main);">${s.value}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        <!-- NUTRITIONAL INFO & HEALTH BENEFITS -->
        <div class="grid-2" style="margin-bottom: 60px;">
          ${product.nutritionalInfo ? `
            <div style="background: var(--bg-light); padding: 30px; border-radius: 20px; border: 1px solid var(--border-light);">
              <h3 style="font-size: 1.3rem; margin-bottom: 18px; color: var(--primary);">Nutritional Information (per 100g)</h3>
              <table style="width: 100%; border-collapse: collapse; font-size: 0.9rem;">
                ${product.nutritionalInfo.map(n => `
                  <tr style="border-bottom: 1px solid var(--border-light);">
                    <td style="padding: 10px 0; color: var(--text-muted); font-weight: 600;">${n.nutrient}</td>
                    <td style="padding: 10px 0; text-align: right; font-weight: 800; color: var(--primary);">${n.value}</td>
                  </tr>
                `).join('')}
              </table>
            </div>
          ` : ''}

          ${benefits.length > 0 ? `
            <div style="background: var(--bg-light); padding: 30px; border-radius: 20px; border: 1px solid var(--border-light);">
              <h3 style="font-size: 1.3rem; margin-bottom: 18px; color: var(--primary);">Key Health & Commercial Benefits</h3>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 12px;">
                ${benefits.map(b => `
                  <li style="display: flex; align-items: start; gap: 10px; font-size: 0.95rem;">
                    <span style="color: var(--accent); font-weight: 900;">✓</span>
                    <span>${b}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}
        </div>

        <!-- PACKAGING & EXPORT MARKETS -->
        <div class="grid-2" style="margin-bottom: 60px;">
          <div style="background: #FFF; border: 1px solid var(--border-light); padding: 30px; border-radius: 20px; box-shadow: var(--shadow-sm);">
            <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--primary);">Available Export Packaging Options</h3>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; font-size: 0.92rem;">
              ${packaging.map(p => `
                <li style="display: flex; align-items: center; gap: 10px; padding: 10px; background: var(--bg-light); border-radius: 10px;">
                  <span>📦</span>
                  <span style="font-weight: 600;">${p}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div style="background: #FFF; border: 1px solid var(--border-light); padding: 30px; border-radius: 20px; box-shadow: var(--shadow-sm);">
            <h3 style="font-size: 1.3rem; margin-bottom: 16px; color: var(--primary);">Major Export Destinations</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 16px;">Country-wise high export demand locations for ${product.name}:</p>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              ${(product.exportMarkets || 'USA, UAE, UK, Germany, Saudi Arabia, Japan, Singapore').split(',').map(c => `
                <span style="background: rgba(11,61,46,0.08); border: 1px solid var(--border-gold); color: var(--primary); padding: 6px 14px; border-radius: 999px; font-weight: 700; font-size: 0.85rem;">
                  🌐 ${c.trim()}
                </span>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- FREQUENTLY ASKED QUESTIONS (ACCORDION) -->
        ${faqs.length > 0 ? `
          <div style="margin-bottom: 60px; max-width: 900px; margin-left: auto; margin-right: auto;">
            <div class="section-tag" style="text-align: center;">Buyer Queries</div>
            <h2 style="font-size: 2rem; text-align: center; margin-bottom: 24px;">Frequently Asked Questions</h2>
            <div style="display: flex; flex-direction: column; gap: 14px;">
              ${faqs.map((faq, i) => `
                <div style="background: var(--bg-light); border: 1px solid var(--border-light); border-radius: 14px; padding: 20px;">
                  <div style="font-weight: 800; font-size: 1.05rem; color: var(--primary); margin-bottom: 8px;">
                    Q${i+1}: ${faq.q}
                  </div>
                  <div style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;">
                    ${faq.a}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- REQUEST QUOTATION BOTTOM CALLOUT -->
        <div style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); color: #FFF; padding: 40px; border-radius: 24px; text-align: center; border: 1px solid var(--border-gold);">
          <h3 style="font-size: 2rem; color: #FFF; margin-bottom: 12px;">Request FOB / CIF Quotation for ${product.name}</h3>
          <p style="color: rgba(255,255,255,0.85); max-width: 680px; margin: 0 auto 24px;">
            Get instant B2B pricing, container loading plans, lead times, and certified quality test reports.
          </p>
          <button class="btn btn-gold open-rfq-btn" data-product="${product.name}" style="padding: 14px 32px; font-size: 1rem;">
            Submit Quotation Request
          </button>
        </div>

      </div>
    </section>

    <!-- VARIETY DETAIL MODAL -->
    <div id="varietyDetailModal" class="modal-overlay">
      <div class="modal-card" style="max-width: 640px;">
        <button class="modal-close" id="btnCloseVarietyModal">&times;</button>
        <div id="varietyModalContent"></div>
      </div>
    </div>
  `;

  // Gallery Thumbnail Event Handlers
  const mainImg = container.querySelector('#mainGalleryImg');
  const thumbs = container.querySelectorAll('.thumb-img');
  thumbs.forEach(t => {
    t.addEventListener('click', () => {
      thumbs.forEach(other => other.style.borderColor = 'transparent');
      t.style.borderColor = 'var(--accent)';
      if (mainImg) mainImg.src = t.src;
    });
  });

  // Variety Details Modal Handlers
  const vModal = container.querySelector('#varietyDetailModal');
  const vModalContent = container.querySelector('#varietyModalContent');
  const btnCloseVModal = container.querySelector('#btnCloseVarietyModal');

  if (btnCloseVModal) {
    btnCloseVModal.addEventListener('click', () => vModal.classList.remove('active'));
  }

  container.querySelectorAll('.btn-view-variety-detail').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-variety-idx'), 10);
      const v = varieties[idx];
      if (!v) return;

      vModalContent.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px;">
          <span style="font-size: 1.5rem;">🌿</span>
          <div>
            <h3 style="font-size: 1.5rem; color: var(--primary); margin: 0;">${v.name}</h3>
            <div style="font-size: 0.8rem; color: var(--accent-dark); font-weight: 700;">Variety Specification Breakdown</div>
          </div>
        </div>

        <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 20px; line-height: 1.6;">${v.desc || ''}</p>

        <div style="display: flex; flex-direction: column; gap: 10px; background: var(--bg-light); padding: 20px; border-radius: 16px; border: 1px solid var(--border-light); font-size: 0.9rem; margin-bottom: 20px;">
          ${v.season ? `<div><strong>Harvest Season:</strong> ${v.season}</div>` : ''}
          ${v.originStates ? `<div><strong>Origin States:</strong> ${v.originStates}</div>` : ''}
          ${v.sweetness ? `<div><strong>Sweetness / Brix / SHU:</strong> ${v.sweetness}</div>` : ''}
          ${v.fruitSize ? `<div><strong>Fruit / Grain Size:</strong> ${v.fruitSize}</div>` : ''}
          ${v.shelfLife ? `<div><strong>Shelf Life:</strong> ${v.shelfLife}</div>` : ''}
          ${v.packing ? `<div><strong>Export Packing:</strong> ${v.packing}</div>` : ''}
          ${v.exportCountries ? `<div><strong>Major Buyers:</strong> ${v.exportCountries}</div>` : ''}
          ${v.uses ? `<div><strong>Commercial Uses:</strong> ${v.uses}</div>` : ''}
          ${v.specifications ? `<div><strong>Additional Specs:</strong> ${v.specifications}</div>` : ''}
        </div>

        <div style="text-align: right;">
          <button class="btn btn-gold open-rfq-btn" data-product="${product.name}" data-variant="${v.name}" style="padding: 10px 24px;">
            Inquire for ${v.name}
          </button>
        </div>
      `;

      vModal.classList.add('active');
    });
  });
}

// ----------------------------------------------------
// 6. IMPORT PRODUCTS VIEW
// ----------------------------------------------------
function renderImportPage(container) {
  updateSEO({
    title: "Import Operations | Sharp Global Exim",
    description: "Import operations bringing premium almonds, walnuts, dates, specialty timber and industrial commodities into India."
  });

  container.innerHTML = `
    <section class="section-padding" style="background: var(--dark-bg); color: #FFF; padding-top: 140px;">
      <div class="container">
        <div style="max-width: 800px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Import Division</div>
          <h1 style="font-size: 3rem; color: #FFF; margin-bottom: 16px;">Sourcing Global Commodities into India</h1>
          <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85);">
            Facilitating seamless customs clearance, warehousing, and pan-India distribution for international dry fruits, timber, and agro-commodities.
          </p>
        </div>
      </div>
    </section>

    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div class="grid-3">
          <div style="background: var(--bg-light); border-radius: 20px; padding: 30px; border: 1px solid var(--border-light);">
            <div style="font-size: 2.5rem; margin-bottom: 16px;">🥜</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 10px;">California Almonds & Walnuts</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted);">In-shell and kernel imports from USA and Chile distributed across Indian wholesale markets.</p>
          </div>
          <div style="background: var(--bg-light); border-radius: 20px; padding: 30px; border: 1px solid var(--border-light);">
            <div style="font-size: 2.5rem; margin-bottom: 16px;">🌴</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 10px;">Middle Eastern Medjool Dates</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted);">Direct imports of Medjool and Ajwa dates from Saudi Arabia, UAE, and Jordan.</p>
          </div>
          <div style="background: var(--bg-light); border-radius: 20px; padding: 30px; border: 1px solid var(--border-light);">
            <div style="font-size: 2.5rem; margin-bottom: 16px;">🪵</div>
            <h3 style="font-size: 1.3rem; margin-bottom: 10px;">Specialty Timber & Pulses</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted);">Bulk import of yellow peas, chickpeas, and hardwood timber logs into major Indian sea ports.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ----------------------------------------------------
// 7. CONNECT / CONTACT VIEW
// ----------------------------------------------------
function renderConnectPage(container) {
  updateSEO({
    title: "Contact Export Desk | Sharp Global Exim",
    description: "Get in touch with Sharp Global Exim for B2B export inquiries, pricing quotes, and partnership proposals."
  });

  container.innerHTML = `
    <section class="section-padding" style="background: var(--dark-bg); color: #FFF; padding-top: 140px;">
      <div class="container">
        <div style="max-width: 800px;">
          <div class="section-tag" style="background: rgba(212,175,55,0.2); color: var(--accent-light);">Global Trade Desk</div>
          <h1 style="font-size: 3rem; color: #FFF; margin-bottom: 16px;">Connect with Our Export Division</h1>
          <p style="font-size: 1.1rem; color: rgba(255,255,255,0.85);">
            Our international trade desk operates 24/7 to support importers, distributors, and supermarket buyers worldwide.
          </p>
        </div>
      </div>
    </section>

    <section class="section-padding" style="background: #FFF;">
      <div class="container">
        <div class="grid-2">
          <div>
            <!-- HEADQUARTERS & LOGISTICS HUB CARD -->
            <div style="background: #FFF; border: 1px solid var(--border-light); padding: 30px; border-radius: 20px; box-shadow: var(--shadow-sm); margin-bottom: 24px;">
              <h2 style="font-size: 1.6rem; margin-bottom: 20px; color: var(--primary);">Headquarters & Logistics Hub</h2>
              
              <div style="display: flex; flex-direction: column; gap: 20px; margin-bottom: 24px;">
                <div style="display: flex; gap: 16px;">
                  <div style="font-size: 1.5rem; color: var(--accent);">📍</div>
                  <div>
                    <h4 style="font-size: 1.1rem; margin-bottom: 4px;">Corporate Headquarters</h4>
                    <p style="color: var(--text-muted); font-size: 0.95rem;">World Trade Center Complex, Tower B, Cuffe Parade, Mumbai, Maharashtra 400005, India</p>
                  </div>
                </div>
                <div style="display: flex; gap: 16px;">
                  <div style="font-size: 1.5rem; color: var(--accent);">📞</div>
                  <div>
                    <h4 style="font-size: 1.1rem; margin-bottom: 4px;">Direct Phone & WhatsApp</h4>
                    <p style="color: var(--text-muted); font-size: 0.95rem;">+91 6302846370 (Export Desk) / +91 22 4567 8900 (Office)</p>
                  </div>
                </div>
                <div style="display: flex; gap: 16px;">
                  <div style="font-size: 1.5rem; color: var(--accent);">✉️</div>
                  <div>
                    <h4 style="font-size: 1.1rem; margin-bottom: 4px;">Official Email</h4>
                    <p style="color: var(--text-muted); font-size: 0.95rem;">trade@sharpglobalexim.com / info@sharpglobalexim.com</p>
                  </div>
                </div>
              </div>

              <button class="btn btn-gold open-rfq-btn" data-product="General Inquiry" style="width: 100%; justify-content: center; padding: 14px 30px;">
                Open Request for Quotation (RFQ) Form
              </button>
            </div>

            <!-- DEDICATED WHATSAPP CONTACT CARD -->
            <div style="background: rgba(37, 211, 102, 0.05); border: 2px solid rgba(37, 211, 102, 0.25); padding: 30px; border-radius: 20px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; align-items: flex-start;">
              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
                <div style="font-size: 2rem; color: #25D366;">💬</div>
                <h3 style="font-size: 1.4rem; color: var(--primary); margin: 0;">WhatsApp Business</h3>
              </div>
              <div style="font-size: 1.05rem; margin-bottom: 12px; font-weight: 700; color: var(--primary);">
                +91 6302846370
              </div>
              <div style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 20px; display: flex; flex-direction: column; gap: 4px;">
                <span><strong>Availability:</strong> Monday – Saturday</span>
                <span>9:00 AM – 7:00 PM (IST)</span>
              </div>
              <a href="https://wa.me/916302846370?text=Hello%20SHARP%20GLOBAL%20EXIM%2C%0A%0AI%20am%20interested%20in%20your%20export%20products%20and%20would%20like%20to%20receive%20more%20information%20regarding%20pricing%2C%20product%20specifications%2C%20packaging%2C%20and%20shipment%20details.%0A%0APlease%20assist%20me.%0A%0AThank%20you." target="_blank" class="btn btn-whatsapp-cta" style="width: 100%; justify-content: center; font-size: 0.95rem; padding: 12px 24px;">
                Start WhatsApp Chat
              </a>
            </div>
          </div>

          <div style="background: var(--bg-light); padding: 36px; border-radius: 24px; border: 1px solid var(--border-light);">
            <h3 style="font-size: 1.5rem; margin-bottom: 16px; color: var(--primary);">Quick Inquiry Message</h3>
            <form id="contactQuickForm">
              <div class="form-group">
                <label class="form-label">Your Name*</label>
                <input type="text" class="form-control" required placeholder="Full Name" />
              </div>
              <div class="form-group">
                <label class="form-label">Email Address*</label>
                <input type="email" class="form-control" required placeholder="name@company.com" />
              </div>
              <div class="form-group">
                <label class="form-label">Country*</label>
                <input type="text" class="form-control" required placeholder="Destination Country" />
              </div>
              <div class="form-group">
                <label class="form-label">Message / Inquiry Details</label>
                <textarea class="form-control" rows="4" placeholder="Detail your product requirements, container quantity & destination port..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;">Send Inquiry</button>
            </form>
            <!-- IMMEDIATE WHATSAPP CONTACT FOR QUICK FORM -->
            <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--border-light); text-align: center;">
              <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 12px; font-weight: 500;">
                Need an immediate response?<br />📲 Chat with our export experts on WhatsApp.
              </p>
              <a href="https://wa.me/916302846370?text=Hello%20SHARP%20GLOBAL%20EXIM%2C%0A%0AI%20am%20interested%20in%20your%20export%20products%20and%20would%20like%20to%20receive%20more%20information%20regarding%20pricing%2C%20product%20specifications%2C%20packaging%2C%20and%20shipment%20details.%0A%0APlease%20assist%20me.%0A%0AThank%20you." target="_blank" class="btn btn-whatsapp-cta" style="width: 100%; justify-content: center; padding: 10px 24px; font-size: 0.9rem;">
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const qForm = container.querySelector('#contactQuickForm');
  if (qForm) {
    qForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your message has been sent to our export desk. We will respond within 12 hours.');
      qForm.reset();
    });
  }
}

// ----------------------------------------------------
// 8. PRIVACY & TERMS VIEWS
// ----------------------------------------------------
function renderPrivacyPage(container) {
  container.innerHTML = `<div class="container section-padding" style="padding-top: 140px;"><h1>Privacy Policy</h1><p style="margin-top: 20px;">Sharp Global Exim respects buyer data confidentiality.</p></div>`;
}

function renderTermsPage(container) {
  container.innerHTML = `<div class="container section-padding" style="padding-top: 140px;"><h1>Terms & Conditions</h1><p style="margin-top: 20px;">Standard international Incoterms (FOB, CIF, CFR) apply to all export contracts.</p></div>`;
}

// ----------------------------------------------------
// 9. 404 PAGE
// ----------------------------------------------------
function render404Page(container) {
  container.innerHTML = `
    <div class="container section-padding" style="padding-top: 160px; text-align: center;">
      <h1 style="font-size: 4rem; color: var(--primary);">404</h1>
      <h2>Page Not Found</h2>
      <p style="color: var(--text-muted); margin: 16px 0 30px;">The export page or product you are searching for does not exist.</p>
      <a href="#/export" class="btn btn-gold">Browse Export Products Directory</a>
    </div>
  `;
}
