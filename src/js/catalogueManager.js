/**
 * Catalogue Manager for Sharp Global Exim
 * Displays interactive catalogue modal and triggers download.
 */
export function initCatalogueManager() {
  const modal = document.getElementById('catalogueModal');
  const closeBtn = document.getElementById('catalogueModalClose');
  const downloadBtns = document.querySelectorAll('.download-catalogue-btn');

  if (!modal) return;

  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  const confirmDownloadBtn = document.getElementById('confirmDownloadBtn');
  if (confirmDownloadBtn) {
    confirmDownloadBtn.addEventListener('click', () => {
      // Simulate interactive PDF catalog creation & download
      const element = document.createElement('a');
      const blob = new Blob([
        `SHARP GLOBAL EXIM - INTERNATIONAL EXPORT CATALOGUE 2026\n` +
        `Connecting India's Finest Products with Global Markets\n\n` +
        `FEATURED CATEGORIES:\n` +
        `1. Fresh Vegetables: Green Chilli, Onions, Basmati Rice, Araku Coffee, Coconuts, Lemons, Moringa\n` +
        `2. Fresh Fruits: Alphonso Mangoes, Nashik Table Grapes, G9 Bananas, Nagpur Mandarins\n` +
        `3. Aqua Products: BAP Vannamei & Black Tiger Shrimp, Surmai, Pomfret, Yellowfin Tuna\n` +
        `4. Indian Spices: High-Curcumin Turmeric, Guntur Red Chilli, Malabar Black Pepper, Idukki Green Cardamom, Cumin, Coriander, Fennel, Cloves\n\n` +
        `CERTIFICATIONS: APEDA, USFDA, BRC, ISO 22000, FSSAI, GlobalGAP, MPEDA\n` +
        `CONTACT: trade@sharpglobalexim.com | +91 6302846370 | www.sharpglobalexim.com`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(blob);
      element.download = 'Sharp_Global_Exim_Export_Catalogue_2026.pdf';
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      modal.classList.remove('active');
    });
  }
}
