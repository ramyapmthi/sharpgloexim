import {
  getCategories,
  getProducts,
  getInquiries,
  saveCategory,
  deleteCategory,
  saveProduct,
  deleteProduct,
  saveVariety,
  deleteVariety,
  updateInquiryStatus,
  resetCMSToDefaults
} from './cmsStore.js';
import { updateSEO } from './seo.js';

export function renderAdminDashboard(container) {
  updateSEO({
    title: "CMS Admin Dashboard | Sharp Global Exim",
    description: "Enterprise administrative portal to manage export product categories, products, varieties, specifications, and RFQ inquiries."
  });

  const categories = getCategories();
  const products = getProducts();
  const inquiries = getInquiries();

  container.innerHTML = `
    <section class="section-padding" style="background: var(--bg-light); min-height: 90vh; padding-top: 130px;">
      <div class="container">
        
        <!-- ADMIN TOP BAR -->
        <div style="background: var(--primary); color: #FFF; padding: 24px 32px; border-radius: 20px; display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; margin-bottom: 30px; border: 1px solid var(--border-gold); box-shadow: var(--shadow-md);">
          <div>
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 6px;">
              <span style="background: var(--accent); color: #000; font-size: 0.75rem; font-weight: 800; padding: 3px 10px; border-radius: 999px; text-transform: uppercase;">Enterprise CMS</span>
              <h1 style="font-size: 1.8rem; color: #FFF; margin: 0;">Admin Management Portal</h1>
            </div>
            <p style="color: var(--accent-light); font-size: 0.9rem; margin: 0;">No-code content management system for products, categories, varieties & global inquiry leads.</p>
          </div>
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <button id="btnExportJSON" class="btn btn-outline-gold" style="font-size: 0.85rem; padding: 8px 16px;">📥 Export JSON</button>
            <button id="btnResetCMS" class="btn btn-outline" style="color: #FF8A8A; border-color: rgba(255,138,138,0.4); font-size: 0.85rem; padding: 8px 16px;">🔄 Reset Defaults</button>
            <a href="#/export" class="btn btn-gold" style="font-size: 0.85rem; padding: 8px 18px;">🌐 Live Portal</a>
          </div>
        </div>

        <!-- STATS BAR -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 30px;">
          <div style="background: #FFF; padding: 20px; border-radius: 16px; border: 1px solid var(--border-light); border-left: 4px solid var(--primary);">
            <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Categories</div>
            <div style="font-size: 2rem; font-weight: 900; color: var(--primary); font-family: 'Playfair Display', serif;">${categories.length}</div>
          </div>
          <div style="background: #FFF; padding: 20px; border-radius: 16px; border: 1px solid var(--border-light); border-left: 4px solid var(--accent);">
            <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Total Products</div>
            <div style="font-size: 2rem; font-weight: 900; color: var(--primary); font-family: 'Playfair Display', serif;">${products.length}</div>
          </div>
          <div style="background: #FFF; padding: 20px; border-radius: 16px; border: 1px solid var(--border-light); border-left: 4px solid #10B981;">
            <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">Product Varieties</div>
            <div style="font-size: 2rem; font-weight: 900; color: var(--primary); font-family: 'Playfair Display', serif;">
              ${products.reduce((acc, p) => acc + (p.varieties ? p.varieties.length : 0), 0)}
            </div>
          </div>
          <div style="background: #FFF; padding: 20px; border-radius: 16px; border: 1px solid var(--border-light); border-left: 4px solid #6366F1;">
            <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase;">RFQ Inquiries</div>
            <div style="font-size: 2rem; font-weight: 900; color: var(--primary); font-family: 'Playfair Display', serif;">${inquiries.length}</div>
          </div>
        </div>

        <!-- TABS BAR -->
        <div style="display: flex; gap: 8px; border-bottom: 2px solid var(--border-light); margin-bottom: 30px; overflow-x: auto; padding-bottom: 4px;">
          <button class="admin-tab-btn active" data-tab="tab-products">📦 Manage Products</button>
          <button class="admin-tab-btn" data-tab="tab-categories">📁 Manage Categories</button>
          <button class="admin-tab-btn" data-tab="tab-varieties">🌿 Manage Varieties</button>
          <button class="admin-tab-btn" data-tab="tab-inquiries">📩 RFQ Leads (${inquiries.length})</button>
        </div>

        <!-- TAB CONTENT: PRODUCTS -->
        <div id="tab-products" class="admin-tab-content active">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px;">
            <h3 style="font-size: 1.4rem;">Export Products Master List</h3>
            <button id="btnAddProductModal" class="btn btn-primary">+ Add New Product</button>
          </div>

          <div style="background: #FFF; border-radius: 16px; border: 1px solid var(--border-light); overflow: hidden; box-shadow: var(--shadow-sm);">
            <div style="overflow-x: auto;">
              <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.9rem;">
                <thead style="background: var(--primary); color: #FFF;">
                  <tr>
                    <th style="padding: 14px 20px;">Image</th>
                    <th style="padding: 14px 20px;">Product Name</th>
                    <th style="padding: 14px 20px;">Category</th>
                    <th style="padding: 14px 20px;">HS Code</th>
                    <th style="padding: 14px 20px;">Varieties</th>
                    <th style="padding: 14px 20px;">Origin</th>
                    <th style="padding: 14px 20px; text-align: right;">Actions</th>
                  </tr>
                </thead>
                <tbody id="adminProductsTableBody">
                  ${products.map(p => `
                    <tr style="border-bottom: 1px solid var(--border-light);">
                      <td style="padding: 12px 20px;">
                        <img src="${p.heroImage}" alt="${p.name}" style="width: 48px; height: 48px; object-fit: cover; border-radius: 8px;" />
                      </td>
                      <td style="padding: 12px 20px; font-weight: 700; color: var(--primary);">
                        ${p.name}
                        <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 400;">ID: ${p.id}</div>
                      </td>
                      <td style="padding: 12px 20px;"><span style="background: rgba(11,61,46,0.1); color: var(--primary); padding: 4px 10px; border-radius: 999px; font-size: 0.75rem; font-weight: 700;">${p.categoryName || p.categoryId}</span></td>
                      <td style="padding: 12px 20px; font-family: monospace; font-weight: 600;">${p.hsCode || 'N/A'}</td>
                      <td style="padding: 12px 20px;"><span style="background: #FEF3C7; color: #92400E; padding: 4px 10px; border-radius: 999px; font-size: 0.75rem; font-weight: 700;">${p.varieties ? p.varieties.length : 0} Varieties</span></td>
                      <td style="padding: 12px 20px; font-size: 0.85rem; color: var(--text-muted);">${p.origin ? p.origin.split(',')[0] : 'India'}</td>
                      <td style="padding: 12px 20px; text-align: right;">
                        <button class="btn-edit-product btn btn-outline" data-id="${p.id}" style="padding: 4px 10px; font-size: 0.75rem;">Edit</button>
                        <button class="btn-delete-product btn btn-outline" data-id="${p.id}" style="padding: 4px 10px; font-size: 0.75rem; color: #EF4444; border-color: #FCA5A5;">Delete</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- TAB CONTENT: CATEGORIES -->
        <div id="tab-categories" class="admin-tab-content">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px;">
            <h3 style="font-size: 1.4rem;">Export Categories</h3>
            <button id="btnAddCategoryModal" class="btn btn-primary">+ Add Category</button>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px;">
            ${categories.map(c => `
              <div style="background: #FFF; border: 1px solid var(--border-light); border-radius: 16px; overflow: hidden; box-shadow: var(--shadow-sm); display: flex; flex-direction: column;">
                <img src="${c.image}" alt="${c.name}" style="height: 140px; width: 100%; object-fit: cover;" />
                <div style="padding: 18px; flex-grow: 1;">
                  <h4 style="font-size: 1.1rem; margin-bottom: 4px; color: var(--primary);">${c.name}</h4>
                  <div style="font-size: 0.8rem; color: var(--accent-dark); font-weight: 600; margin-bottom: 10px;">${c.productCount || 0} Listed Products</div>
                  <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px; line-height: 1.4;">${c.description}</p>
                  <div style="display: flex; gap: 8px; justify-content: flex-end;">
                    <button class="btn-edit-category btn btn-outline" data-id="${c.id}" style="padding: 4px 12px; font-size: 0.8rem;">Edit</button>
                    <button class="btn-delete-category btn btn-outline" data-id="${c.id}" style="padding: 4px 12px; font-size: 0.8rem; color: #EF4444; border-color: #FCA5A5;">Delete</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- TAB CONTENT: VARIETIES -->
        <div id="tab-varieties" class="admin-tab-content">
          <div style="background: #FFF; padding: 24px; border-radius: 16px; border: 1px solid var(--border-light); margin-bottom: 24px;">
            <h3 style="font-size: 1.3rem; margin-bottom: 16px;">Product Variety Manager</h3>
            <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap; margin-bottom: 20px;">
              <label style="font-weight: 700; color: var(--primary); font-size: 0.9rem;">Select Product to Manage Varieties:</label>
              <select id="selectVarietyProduct" class="form-control" style="max-width: 320px;">
                ${products.map(p => `<option value="${p.id}">${p.name} (${p.categoryName})</option>`).join('')}
              </select>
            </div>
            <div id="varietyManagerContainer"></div>
          </div>
        </div>

        <!-- TAB CONTENT: INQUIRIES -->
        <div id="tab-inquiries" class="admin-tab-content">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px;">
            <h3 style="font-size: 1.4rem;">Submitted Quotation Requests (RFQ Leads)</h3>
            <button id="btnExportLeadsCSV" class="btn btn-gold" style="font-size: 0.85rem;">📊 Export CSV</button>
          </div>

          <div style="background: #FFF; border-radius: 16px; border: 1px solid var(--border-light); overflow: hidden; box-shadow: var(--shadow-sm);">
            <div style="overflow-x: auto;">
              <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
                <thead style="background: var(--primary); color: #FFF;">
                  <tr>
                    <th style="padding: 14px 16px;">Ref ID</th>
                    <th style="padding: 14px 16px;">Date</th>
                    <th style="padding: 14px 16px;">Buyer / Company</th>
                    <th style="padding: 14px 16px;">Country</th>
                    <th style="padding: 14px 16px;">Target Product</th>
                    <th style="padding: 14px 16px;">Qty / Incoterms</th>
                    <th style="padding: 14px 16px;">Status</th>
                    <th style="padding: 14px 16px; text-align: right;">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${inquiries.length === 0 ? `
                    <tr><td colspan="8" style="padding: 40px; text-align: center; color: var(--text-muted);">No quotation requests submitted yet. Test submitting an RFQ from any product page!</td></tr>
                  ` : inquiries.map(lead => `
                    <tr style="border-bottom: 1px solid var(--border-light);">
                      <td style="padding: 12px 16px; font-weight: 700; color: var(--primary); font-family: monospace;">${lead.id}</td>
                      <td style="padding: 12px 16px; font-size: 0.8rem; color: var(--text-muted);">${new Date(lead.timestamp).toLocaleDateString()}</td>
                      <td style="padding: 12px 16px;">
                        <div style="font-weight: 700;">${lead.fullName}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${lead.companyName || 'Individual Buyer'} | ${lead.email}</div>
                      </td>
                      <td style="padding: 12px 16px; font-weight: 600;">${lead.country}</td>
                      <td style="padding: 12px 16px; font-weight: 600; color: var(--accent-dark);">${lead.productName || 'General Inquiry'}</td>
                      <td style="padding: 12px 16px; font-size: 0.8rem;">${lead.quantity || 'N/A'} ${lead.incoterms ? '(' + lead.incoterms + ')' : ''}</td>
                      <td style="padding: 12px 16px;">
                        <select class="lead-status-select form-control" data-id="${lead.id}" style="padding: 3px 8px; font-size: 0.78rem; font-weight: 700; width: 110px;">
                          <option value="New" ${lead.status === 'New' ? 'selected' : ''}>🟡 New</option>
                          <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>🔵 Contacted</option>
                          <option value="Quoted" ${lead.status === 'Quoted' ? 'selected' : ''}>🟣 Quoted</option>
                          <option value="Closed" ${lead.status === 'Closed' ? 'selected' : ''}>🟢 Closed</option>
                        </select>
                      </td>
                      <td style="padding: 12px 16px; text-align: right;">
                        <a href="mailto:${lead.email}?subject=Quotation%20Response%20-%20Sharp%20Global%20Exim%20(${lead.productName || ''})" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.75rem;">Reply</a>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- PRODUCT MODAL -->
    <div id="productAdminModal" class="modal-overlay">
      <div class="modal-card" style="max-width: 720px;">
        <button class="modal-close" id="btnCloseProductModal">&times;</button>
        <h3 id="modalProductTitle" style="margin-bottom: 20px; font-size: 1.5rem;">Add / Edit Export Product</h3>
        <form id="formAdminProduct">
          <input type="hidden" id="adminProductId" />
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Product Name*</label>
              <input type="text" id="adminProdName" class="form-control" required placeholder="e.g. Alphonso Mangoes" />
            </div>
            <div class="form-group">
              <label class="form-label">Category*</label>
              <select id="adminProdCategory" class="form-control" required>
                ${categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">HS Code</label>
              <input type="text" id="adminProdHSCode" class="form-control" placeholder="e.g. 08045020" />
            </div>
            <div class="form-group">
              <label class="form-label">MOQ (Minimum Order Quantity)</label>
              <input type="text" id="adminProdMOQ" class="form-control" placeholder="e.g. 1 Metric Ton / 1x40ft Reefer" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Tagline</label>
            <input type="text" id="adminProdTagline" class="form-control" placeholder="Short luxury catchphrase" />
          </div>
          <div class="form-group">
            <label class="form-label">Hero Image URL</label>
            <input type="url" id="adminProdImage" class="form-control" placeholder="https://..." required />
          </div>
          <div class="form-group">
            <label class="form-label">Detailed Description (Overview)</label>
            <textarea id="adminProdDesc" class="form-control" rows="4" placeholder="Detailed product narrative..."></textarea>
          </div>
          <div style="text-align: right; margin-top: 20px;">
            <button type="submit" class="btn btn-gold" style="padding: 12px 30px;">Save Product</button>
          </div>
        </form>
      </div>
    </div>
  `;

  // Attach Admin Event Listeners
  initAdminTabs(container);
  initAdminProductHandlers(container);
  initAdminCategoryHandlers(container);
  initAdminVarietyHandlers(container);
  initAdminInquiryHandlers(container);
}

function initAdminTabs(container) {
  const tabs = container.querySelectorAll('.admin-tab-btn');
  const contents = container.querySelectorAll('.admin-tab-content');

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      const targetEl = container.querySelector('#' + targetId);
      if (targetEl) targetEl.classList.add('active');

      if (targetId === 'tab-varieties') {
        const select = container.querySelector('#selectVarietyProduct');
        if (select) renderVarietyManager(select.value, container);
      }
    });
  });

  // Global Actions
  const btnExportJSON = container.querySelector('#btnExportJSON');
  if (btnExportJSON) {
    btnExportJSON.addEventListener('click', () => {
      const data = localStorage.getItem('sharp_cms_data_v2');
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sharp_global_exim_catalog_backup.json';
      a.click();
    });
  }

  const btnResetCMS = container.querySelector('#btnResetCMS');
  if (btnResetCMS) {
    btnResetCMS.addEventListener('click', () => {
      if (confirm('Are you sure you want to reset CMS data to original factory defaults? All manual edits will be overwritten.')) {
        resetCMSToDefaults();
        window.location.reload();
      }
    });
  }
}

function initAdminProductHandlers(container) {
  const modal = container.querySelector('#productAdminModal');
  const btnAdd = container.querySelector('#btnAddProductModal');
  const btnClose = container.querySelector('#btnCloseProductModal');
  const form = container.querySelector('#formAdminProduct');

  if (btnAdd) {
    btnAdd.addEventListener('click', () => {
      form.reset();
      container.querySelector('#adminProductId').value = '';
      container.querySelector('#modalProductTitle').innerText = 'Add New Export Product';
      modal.classList.add('active');
    });
  }

  if (btnClose) {
    btnClose.addEventListener('click', () => modal.classList.remove('active'));
  }

  // Edit Product
  container.querySelectorAll('.btn-edit-product').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const products = getProducts();
      const p = products.find(prod => prod.id === id);
      if (p) {
        container.querySelector('#adminProductId').value = p.id;
        container.querySelector('#adminProdName').value = p.name || '';
        container.querySelector('#adminProdCategory').value = p.categoryId || '';
        container.querySelector('#adminProdHSCode').value = p.hsCode || '';
        container.querySelector('#adminProdMOQ').value = p.moq || '';
        container.querySelector('#adminProdTagline').value = p.tagline || '';
        container.querySelector('#adminProdImage').value = p.heroImage || '';
        container.querySelector('#adminProdDesc').value = p.description || p.overview || '';

        container.querySelector('#modalProductTitle').innerText = 'Edit Export Product: ' + p.name;
        modal.classList.add('active');
      }
    });
  });

  // Delete Product
  container.querySelectorAll('.btn-delete-product').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (confirm(`Are you sure you want to delete product "${id}"?`)) {
        deleteProduct(id);
        renderAdminDashboard(container);
      }
    });
  });

  // Submit Product Form
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = container.querySelector('#adminProductId').value || 'prod-' + Date.now();
      const categoryId = container.querySelector('#adminProdCategory').value;
      const categories = getCategories();
      const catObj = categories.find(c => c.id === categoryId);

      const productObj = {
        id,
        slug: id,
        categoryId,
        categoryName: catObj ? catObj.name : categoryId,
        name: container.querySelector('#adminProdName').value,
        hsCode: container.querySelector('#adminProdHSCode').value,
        moq: container.querySelector('#adminProdMOQ').value,
        tagline: container.querySelector('#adminProdTagline').value,
        heroImage: container.querySelector('#adminProdImage').value,
        description: container.querySelector('#adminProdDesc').value,
        overview: container.querySelector('#adminProdDesc').value
      };

      saveProduct(productObj);
      modal.classList.remove('active');
      renderAdminDashboard(container);
    });
  }
}

function initAdminCategoryHandlers(container) {
  container.querySelectorAll('.btn-delete-category').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (confirm(`Deleting category "${id}" will also remove associated products. Continue?`)) {
        deleteCategory(id);
        renderAdminDashboard(container);
      }
    });
  });
}

function initAdminVarietyHandlers(container) {
  const select = container.querySelector('#selectVarietyProduct');
  if (select) {
    select.addEventListener('change', () => {
      renderVarietyManager(select.value, container);
    });
    // render initial
    renderVarietyManager(select.value, container);
  }
}

function renderVarietyManager(productId, container) {
  const vContainer = container.querySelector('#varietyManagerContainer');
  if (!vContainer) return;

  const products = getProducts();
  const product = products.find(p => p.id === productId);

  if (!product) {
    vContainer.innerHTML = `<div style="padding: 20px; color: var(--text-muted);">Please select a valid product.</div>`;
    return;
  }

  const varieties = product.varieties || [];

  vContainer.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <h4 style="font-size: 1.1rem; color: var(--primary);">Varieties for: <strong>${product.name}</strong> (${varieties.length} configured)</h4>
    </div>

    <div style="background: var(--bg-light); padding: 20px; border-radius: 12px; border: 1px solid var(--border-light); margin-bottom: 20px;">
      <h5 style="font-size: 0.95rem; margin-bottom: 12px; color: var(--primary);">+ Add / Edit Variety</h5>
      <form id="formAddVariety">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Variety Name*</label>
            <input type="text" id="vName" class="form-control" required placeholder="e.g. Alphonso / Thompson Seedless" />
          </div>
          <div class="form-group">
            <label class="form-label">Harvest Season</label>
            <input type="text" id="vSeason" class="form-control" placeholder="e.g. April to May" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <input type="text" id="vDesc" class="form-control" placeholder="Key characteristics and flavor notes" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Origin States</label>
            <input type="text" id="vOrigin" class="form-control" placeholder="e.g. Ratnagiri (Maharashtra)" />
          </div>
          <div class="form-group">
            <label class="form-label">Sweetness / Brix / SHU</label>
            <input type="text" id="vSweetness" class="form-control" placeholder="e.g. 19° - 22° Brix" />
          </div>
        </div>
        <div style="text-align: right; margin-top: 10px;">
          <button type="submit" class="btn btn-gold" style="padding: 8px 20px; font-size: 0.85rem;">Save Variety</button>
        </div>
      </form>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 14px;">
      ${varieties.map(v => `
        <div style="background: #FFF; padding: 14px; border-radius: 12px; border: 1px solid var(--border-light); position: relative;">
          <button class="btn-delete-variety" data-product="${product.id}" data-name="${v.name}" style="position: absolute; top: 10px; right: 10px; background: none; border: none; color: #EF4444; font-weight: 700; cursor: pointer;">&times;</button>
          <div style="font-weight: 700; color: var(--primary); font-size: 0.95rem; margin-bottom: 4px;">${v.name}</div>
          <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">${v.desc || ''}</div>
          ${v.sweetness ? `<div style="font-size: 0.75rem; color: var(--accent-dark); font-weight: 600;">Sweetness: ${v.sweetness}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;

  // Submit Variety
  const vForm = vContainer.querySelector('#formAddVariety');
  if (vForm) {
    vForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const varietyObj = {
        name: vContainer.querySelector('#vName').value,
        desc: vContainer.querySelector('#vDesc').value,
        season: vContainer.querySelector('#vSeason').value,
        originStates: vContainer.querySelector('#vOrigin').value,
        sweetness: vContainer.querySelector('#vSweetness').value
      };
      saveVariety(product.id, varietyObj);
      renderVarietyManager(product.id, container);
    });
  }

  // Delete Variety
  vContainer.querySelectorAll('.btn-delete-variety').forEach(btn => {
    btn.addEventListener('click', () => {
      const vName = btn.getAttribute('data-name');
      if (confirm(`Delete variety "${vName}"?`)) {
        deleteVariety(product.id, vName);
        renderVarietyManager(product.id, container);
      }
    });
  });
}

function initAdminInquiryHandlers(container) {
  // Update lead status
  container.querySelectorAll('.lead-status-select').forEach(select => {
    select.addEventListener('change', (e) => {
      const id = select.getAttribute('data-id');
      updateInquiryStatus(id, e.target.value);
    });
  });

  // Export CSV
  const btnCSV = container.querySelector('#btnExportLeadsCSV');
  if (btnCSV) {
    btnCSV.addEventListener('click', () => {
      const inquiries = getInquiries();
      if (inquiries.length === 0) {
        alert('No inquiries available to export.');
        return;
      }

      let csv = 'Ref ID,Date,Name,Company,Email,Phone,Country,Product,Quantity,Incoterms,Status\n';
      inquiries.forEach(i => {
        csv += `"${i.id}","${i.timestamp}","${i.fullName}","${i.companyName || ''}","${i.email}","${i.phone || ''}","${i.country}","${i.productName || ''}","${i.quantity || ''}","${i.incoterms || ''}","${i.status}"\n`;
      });

      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sharp_rfq_leads_${Date.now()}.csv`;
      a.click();
    });
  }
}
