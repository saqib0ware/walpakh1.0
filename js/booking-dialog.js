(() => {
  let dialog;
  let opener;

  function createDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'booking-dialog';
    dialog.setAttribute('aria-labelledby', 'booking-dialog-title');
    dialog.innerHTML = `<div class="booking-dialog__header"><div><span>Walpakh booking</span><h2 id="booking-dialog-title">Your trip</h2><p id="booking-dialog-code"></p></div><button class="booking-dialog__close" type="button" aria-label="Close booking form">&times;</button></div>
      <div class="booking-dialog__body"><div class="booking-dialog__trip" id="booking-trip-details" hidden></div>
      <form id="booking-details-form" autocomplete="on">
        <div class="booking-dialog__fields">
          <label>Full name<input name="name" type="text" autocomplete="name" required></label>
          <label>Contact number<input name="contact" type="tel" autocomplete="tel" required></label>
          <label class="booking-dialog__wide">Address<textarea name="address" rows="2" autocomplete="street-address" required></textarea></label>
          <label>Email<input name="email" type="email" autocomplete="email" required></label>
          <label>Aadhaar<input type="text" disabled placeholder="Secure collection coming soon" aria-describedby="booking-security-note"></label>
          <label>Trip date<input name="date" type="date" required></label>
          <label>Number of travellers<input name="travellers" type="number" min="1" step="1" inputmode="numeric" required></label>
        </div>
        <p class="booking-dialog__note" id="booking-security-note">Online booking and secure Aadhaar collection are not yet available. Please do not share Aadhaar details until the secure service is connected. This form does not save or send your information.</p>
        <button class="booking-dialog__submit" type="button" disabled>Continue to booking — coming soon</button>
      </form></div>`;
    document.body.append(dialog);
    dialog.querySelector('.booking-dialog__close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
      dialog.querySelector('form').reset();
      dialog.querySelector('#booking-trip-details').replaceChildren();
      opener?.focus();
    });
    dialog.querySelector('form').addEventListener('submit', event => event.preventDefault());
  }

  window.openBookingDialog = (options = {}) => {
    if (!dialog) createDialog();
    opener = document.activeElement;
    const form = dialog.querySelector('form');
    form.reset();
    dialog.querySelector('#booking-dialog-title').textContent = options.title || 'Your trip';
    dialog.querySelector('#booking-dialog-code').textContent = options.code ? `Package ${options.code}` : 'Custom trip';
    ['name', 'contact', 'email', 'date', 'travellers'].forEach(key => {
      if (options[key] != null) form.elements[key].value = options[key];
    });
    const details = dialog.querySelector('#booking-trip-details');
    details.replaceChildren();
    (options.details || []).forEach(([label, value]) => {
      if (!value) return;
      const row = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      row.append(strong, document.createTextNode(value));
      details.append(row);
    });
    details.hidden = !details.childElementCount;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    dialog.querySelector('.booking-dialog__close').focus();
  };
})();
