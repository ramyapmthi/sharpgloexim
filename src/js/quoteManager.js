import countryCodes from '../data/countryCodes.js';
import { saveInquiry } from './cmsStore.js';

/**
 * Quotation & WhatsApp Integration System
 */
export function initQuoteManager() {
  const modal = document.getElementById('rfqModal');
  const closeBtn = document.getElementById('rfqModalClose');
  const form = document.getElementById('rfqForm');
  const countryCodeSelect = document.getElementById('rfqCountryCode');

  if (!modal || !form) return;

  // Populate Country Dialing Codes
  if (countryCodeSelect && countryCodeSelect.options.length <= 1) {
    countryCodeSelect.innerHTML = countryCodes.map(c => 
      `<option value="${c.code}">${c.flag} ${c.code} (${c.iso})</option>`
    ).join('');
  }

  // Close modal event listeners
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  // Form submit handler -> Save to CMS Store & Redirect to WhatsApp
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('rfqName').value.trim();
    const companyName = document.getElementById('rfqCompany').value.trim();
    const email = document.getElementById('rfqEmail').value.trim();
    const country = document.getElementById('rfqCountry').value.trim();
    const code = document.getElementById('rfqCountryCode').value;
    const mobile = document.getElementById('rfqMobile').value.trim();
    const productName = document.getElementById('rfqProduct').value.trim();
    const variantName = document.getElementById('rfqVariant').value.trim() || 'Standard';
    const quantityVal = document.getElementById('rfqQuantity').value.trim();
    const unit = document.getElementById('rfqUnit').value;
    const destination = document.getElementById('rfqDestination').value.trim();
    const message = document.getElementById('rfqMessage').value.trim() || 'None';

    // Save lead to local CMS store for Admin Dashboard
    saveInquiry({
      fullName,
      companyName,
      email,
      country,
      phone: `${code} ${mobile}`,
      productName,
      variantName,
      quantity: `${quantityVal} ${unit}`,
      destination,
      incoterms: 'FOB / CIF',
      message
    });

    const whatsappMessage = `Hello Sharp Global Exim,

I would like to request a formal quotation.

Name: ${fullName}
Company: ${companyName}
Email: ${email}
Country: ${country}
Phone: ${code} ${mobile}
Product: ${productName}
Variant: ${variantName}
Quantity: ${quantityVal} ${unit}
Destination Port: ${destination}
Notes: ${message}

Please share your best FOB/CIF quotation, specification sheet, packaging options, and delivery lead time.

Thank you.`;

    const encodedMsg = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/916302846370?text=${encodedMsg}`;

    // Close modal & reset form
    modal.classList.remove('active');
    form.reset();

    // Show toast confirmation
    alert('Thank you! Your quotation request has been recorded. Redirecting to WhatsApp for instant response...');

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
  });
}

/**
 * Open RFQ Modal prefilled with product and variant
 */
export function openRFQModal(productName = '', variantName = '') {
  const modal = document.getElementById('rfqModal');
  const productInput = document.getElementById('rfqProduct');
  const variantInput = document.getElementById('rfqVariant');

  if (!modal) return;

  if (productInput) productInput.value = productName;
  if (variantInput) variantInput.value = variantName;

  modal.classList.add('active');
}
