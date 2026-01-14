let cart = new Cart();
let count = 0;
let menuOpen = false;

const productCard = document.querySelector('#productCard');
const productCardLeft = document.querySelector('#productCardLeft');
const productCardRight = document.querySelector('#productCardRight');

// 4 products as a minimum
const scooterProducts = [
  [0, 'Urban Drift 200', 2000.99, 'Lightweight city scooter.', 'assets/images/scooter1.png'],
  [1, 'Night Shadow X', 150.99, 'LED underglow stylish scooter.', 'assets/images/scooter2.png'],
  [2, 'Coastal Rider Pro', 100.99, 'Built for longer rides.', 'assets/images/scooter3.png'],
  [3, 'Neon Flash Glide', 950.99, 'Bright, responsive braking.', 'assets/images/scooter4.png']
];

// Loaing  Products
for (let r = 0; r < scooterProducts.length; r++) {
  let productDiv = document.createElement('div');
  productDiv.classList.add('smallProduct');
  productDiv.setAttribute('onclick', `showCard(${r})`);

  let img = document.createElement('img');
  img.src = scooterProducts[r][4];
  img.classList.add('smallPic');
  productDiv.appendChild(img);

  let p = document.createElement('p');
  p.innerText = scooterProducts[r][1];
  productDiv.appendChild(p);

  document.querySelector('#products').appendChild(productDiv);
}

// next  Restore cart when page loads
window.onload = function () {
  count = cart.getCartCount();
  document.querySelector('#cartCounter').innerText = count;
  cart.displayCart();
};

// Toggle Functions
function toggleMenu() {
  menuOpen ? $('nav').animate({ right: -226 }, 260) : $('nav').animate({ right: 0 }, 320);
  menuOpen = !menuOpen;
}

function showCard(idx) {
  setProduct(idx);
  $('#productCard').animate({ top: 0 }, 320);
}

function hideCard() {
  $('#productCard').animate({ top: -1000 }, 220);
}

function showCart() {
  $('#cartPanel').animate({ bottom: 0 }, 320);
}

function hideCart() {
  $('#cartPanel').animate({ bottom: -600 }, 220);
}

//Product Card page setup
function setProduct(idx) {
  productCardLeft.innerHTML = '';
  productCardRight.innerHTML = '';

  let img = document.createElement('img');
  img.src = scooterProducts[idx][4];
  productCardLeft.appendChild(img);

  let h1 = document.createElement('h1');
  h1.innerText = scooterProducts[idx][1];
  productCardRight.appendChild(h1);

  let h3 = document.createElement('h3');
  h3.innerText = `$${scooterProducts[idx][2]}`;
  productCardRight.appendChild(h3);

  let p = document.createElement('p');
  p.innerText = scooterProducts[idx][3];
  productCardRight.appendChild(p);

  let btn = document.createElement('input');
  btn.type = 'button';
  btn.value = 'Add to Cart';
  btn.id = idx;
  btn.setAttribute('onclick', 'addItem(this.id)');
  productCardRight.appendChild(btn);
}

// Adding to Cart function Item(id) {
function addItem(idx) {
  count++;
  document.querySelector('#cartCounter').innerText = count;

  let item = new Item(parseInt(idx));
  cart.addItem(item);
  cart.displayCart();
}
