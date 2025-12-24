const listingForm = document.getElementById('listingForm');
const inventoryGrid = document.getElementById('inventoryGrid');
const leadForm = document.getElementById('leadForm');
const yearSpan = document.getElementById('year');

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

if (listingForm && inventoryGrid) {
  listingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(listingForm);
    const title = String(formData.get('carTitle') || '').trim();
    const price = String(formData.get('price') || '').trim();
    const regNumber = String(formData.get('regNumber') || '').trim().toUpperCase();
    const mileage = String(formData.get('mileage') || '').trim();
    const drivetrain = String(formData.get('drivetrain') || '').trim();
    const fuel = String(formData.get('fuel') || '').trim();
    const notes = String(formData.get('notes') || '').trim();
    const files = listingForm.querySelector('#gallery').files;
    const previewUrl = files.length ? URL.createObjectURL(files[0]) : '';

    const card = document.createElement('article');
    card.className = 'car-card new-listing';
    const imageSection = previewUrl
      ? `<div class="car-image"><img src="${previewUrl}" alt="${title}"></div>`
      : '<div class="car-image placeholder" aria-hidden="true"></div>';

    card.innerHTML = `
      ${imageSection}
      <div class="car-content">
        <h3>${title}</h3>
        <p class="price">${price}</p>
        <ul class="car-details">
          <li>Reg.nr: ${regNumber}</li>
          <li>${mileage}</li>
          <li>${drivetrain}</li>
          ${fuel ? `<li>${fuel}</li>` : ''}
        </ul>
        ${notes ? `<p class="notes">${notes}</p>` : ''}
        <a class="link" href="#kontakt">Kontakt selger</a>
      </div>
    `;

    inventoryGrid.prepend(card);
    listingForm.reset();
    listingForm.querySelector('input, textarea').focus();

    if (previewUrl) {
      const imageElement = card.querySelector('img');
      imageElement.addEventListener('load', () => {
        URL.revokeObjectURL(previewUrl);
      }, { once: true });
    }
  });
}

if (leadForm) {
  leadForm.addEventListener('submit', (event) => {
    event.preventDefault();
    leadForm.reset();
    alert('Takk! Vi tar kontakt så snart som mulig.');
  });
}
