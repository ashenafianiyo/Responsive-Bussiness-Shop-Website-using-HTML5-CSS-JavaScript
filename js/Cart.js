class Cart {
  constructor() {
    this.items = []; // store cart items
  }

  // Adding  a product to the cart
  addItem(item) {
    this.items.push(item);
    this.displayCart(); //this  update cart automatically
  }

  // Getting  total number of items
  getCartCount() {
    return this.items.length;
  }

  // Display cart contents and total
  displayCart() {
    this.total = 0;
    const cartPanel = document.querySelector('#cartPanel');
    cartPanel.innerHTML = ''; // clear previous content

    // Close button
    const closeIcon = document.createElement('div');
    closeIcon.classList.add('closeIcon');
    closeIcon.textContent = 'X';
    closeIcon.addEventListener('click', () => (cartPanel.style.display = 'none'));
    cartPanel.appendChild(closeIcon);

    // Loop through items
    this.items.forEach(item => {
      const product = scooterProducts[item.id];

      const lineItem = document.createElement('div');
      lineItem.classList.add('lineItem');

      const prodName = document.createElement('div');
      prodName.classList.add('nameItem');
      prodName.textContent = product[1];
      lineItem.appendChild(prodName);

      const prodPrice = document.createElement('div');
      prodPrice.classList.add('priceItem');
      prodPrice.textContent = `$${Number(product[2]).toFixed(2)}`;
      lineItem.appendChild(prodPrice);

      cartPanel.appendChild(lineItem);

      this.total += Number(product[2]);
    });

    // Total amount
    const cartTotal = document.createElement('div');
    cartTotal.classList.add('totalItem');
    cartTotal.textContent = `Total: $${this.total.toFixed(2)}`;
    cartPanel.appendChild(cartTotal);

    cartPanel.style.display = 'block';
  }
}
