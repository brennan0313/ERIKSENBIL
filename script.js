const listingForm = document.getElementById('listingForm');
const tradeInForm = document.getElementById('tradeInForm');
const inventoryGrid = document.getElementById('inventoryGrid');
const yearSpan = document.getElementById('year');

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

if (listingForm && inventoryGrid) {
  listingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(listingForm);
    const title = formData.get('carTitle');
    const price = formData.get('price');
    const mileage = formData.get('mileage');
    const drivetrain = formData.get('drivetrain');
    const fuel = formData.get('fuel');
    const notes = formData.get('notes');

    const card = document.createElement('article');
    card.className = 'car-card new-listing';
    card.innerHTML = `
      <div class="car-image placeholder" aria-hidden="true"></div>
      <div class="car-content">
        <h3>${title}</h3>
        <p class="price">${price}</p>
        <ul class="car-details">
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
  });
}

if (tradeInForm) {
  tradeInForm.addEventListener('submit', (event) => {
    event.preventDefault();
    tradeInForm.reset();
    alert('Takk! En rådgiver tar kontakt innen én arbeidsdag.');
  });
}
