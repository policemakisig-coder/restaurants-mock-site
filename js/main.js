// EDIT: Menu category filtering (menu.html) - Add or update category names to match HTML data-filter / data-category
const filterButtons = document.querySelectorAll('.filter-btn');
const menuSections = document.querySelectorAll('.menu-section');

if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selected = btn.dataset.filter;
      menuSections.forEach((section) => {
        if (selected === 'all' || section.dataset.category === selected) {
          section.style.display = 'block';
        } else {
          section.style.display = 'none';
        }
      });
    });
  });
}

// EDIT: Reservation form confirmation message (contacts.html)
const reservationForm = document.getElementById('reservation-form');
const formStatus = document.getElementById('form-status');

if (reservationForm) {
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const date = document.getElementById('date').value;
    const guests = document.getElementById('guests').value;
    // EDIT: Customize the confirmation text shown after submitting the form
    formStatus.textContent = `Thanks, ${name}! Your table request for ${guests} guests on ${date} has been received.`;
    reservationForm.reset();
  });
}
