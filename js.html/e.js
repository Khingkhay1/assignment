// Add new book
const form = document.getElementById('uploadForm');
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('bookTitle').value;
  const price = document.getElementById('bookPrice').value;
  const type = document.getElementById('bookType').value;

  const newBook = document.createElement('div');
  newBook.className = 'book-item';
  newBook.innerHTML = `<h3>${title}</h3><p>Price: <span class="price">₦${price}</span></p>`;

  if (type === 'novel') {
    document.getElementById('novel-list').appendChild(newBook);
  } else {
    document.getElementById('magazine-list').appendChild(newBook);
  }

  form.reset();
  alert('✅ New book added to Omokolade’s "Grade A" Library!');
});

// Handle currency change
const currencySelect = document.getElementById('currency');
// Store base prices in Naira for each book item
function getBasePrices() {
  const prices = document.querySelectorAll('.price');
  prices.forEach(price => {
    if (!price.dataset.naira) {
      // Save the original price in Naira
      price.dataset.naira = price.textContent.replace(/\D/g, '');
    }
  });
}

getBasePrices();

currencySelect.addEventListener('change', function() {
  const prices = document.querySelectorAll('.price');
  let symbol = '₦';
  let rate = 1;

  if (currencySelect.value === 'usd') {
    symbol = '$';
    rate = 1 / 1500;
  } else if (currencySelect.value === 'eur') {
    symbol = '€';
    rate = 1 / 1700;
  }

  prices.forEach(price => {
    let base = parseInt(price.dataset.naira);
    let converted = Math.round(base * rate);
    price.textContent = `${symbol}${converted}`;
  });
});

// When adding a new book, also set its base price in Naira
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('bookTitle').value;
  const price = document.getElementById('bookPrice').value;
  const type = document.getElementById('bookType').value;

  const newBook = document.createElement('div');
  newBook.className = 'book-item';
  newBook.innerHTML = `<h3>${title}</h3><p>Price: <span class="price" data-naira="${price}">₦${price}</span></p>`;

  if (type === 'novel') {
    document.getElementById('novel-list').appendChild(newBook);
  } else {
    document.getElementById('magazine-list').appendChild(newBook);
  }

  form.reset();
  alert('✅ New book added to Omokolade’s "Grade A" Library!');

  // Update base prices for new book
  getBasePrices();
});
