(() => {
  const form = document.getElementById('business-registration');
  if (!form) return;
  const steps = [...form.querySelectorAll('.partner-step')];
  const indicators = [...document.querySelectorAll('.partner-steps li')];
  const back = form.querySelector('.partner-back');
  const next = form.querySelector('.partner-next');
  const submit = form.querySelector('.partner-submit');
  const review = document.getElementById('partner-review');
  let current = 0;
  const labels = { category: 'Category', business: 'Business name', description: 'Description', year: 'Year established', employees: 'Employees', address: 'Address', city: 'City / town', district: 'District', pin: 'PIN code', contact: 'Contact name', phone: 'Phone / WhatsApp', email: 'Email', contactMethod: 'Preferred contact', website: 'Website or social media', notes: 'Additional information' };
  function showStep() {
    steps.forEach((step, index) => { step.hidden = index !== current; });
    indicators.forEach((item, index) => { item.classList.toggle('is-active', index === current); item.classList.toggle('is-complete', index < current); if (index === current) item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current'); });
    back.hidden = current === 0;
    next.hidden = current === steps.length - 1;
    submit.hidden = current !== steps.length - 1;
    if (current === steps.length - 1) {
      review.replaceChildren();
      for (const [name, label] of Object.entries(labels)) {
        const value = form.elements[name].value.trim();
        if (!value) continue;
        const row = document.createElement('div');
        const heading = document.createElement('strong');
        const content = document.createElement('span');
        heading.textContent = label;
        content.textContent = value;
        row.append(heading, content);
        review.append(row);
      }
    }
  }
  function validStep() { for (const field of steps[current].querySelectorAll('input, select, textarea')) { if (!field.reportValidity()) return false; } return true; }
  next.addEventListener('click', () => { if (validStep()) { current++; showStep(); steps[current].querySelector('h3').scrollIntoView({ block: 'nearest' }); } });
  back.addEventListener('click', () => { current--; showStep(); });
  document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => { form.elements.category.value = button.dataset.category; current = 0; showStep(); document.getElementById('partner-form').scrollIntoView({ behavior: 'smooth', block: 'start' }); form.elements.category.focus({ preventScroll: true }); }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validStep()) return;
    if (current < steps.length - 1) { current++; showStep(); return; }
    const details = Object.entries(labels).map(([name, label]) => `${label}: ${form.elements[name].value.trim() || 'Not provided'}`).join('\n');
    const subject = encodeURIComponent(`Walpakh partner enquiry: ${form.elements.business.value.trim()}`);
    window.location.href = `mailto:info@walpakh.com?subject=${subject}&body=${encodeURIComponent(`Hello Walpakh team,\n\nI would like to enquire about a partnership.\n\n${details}\n\nI agree to be contacted regarding this enquiry.`)}`;
  });
})();
