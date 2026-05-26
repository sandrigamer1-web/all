const foods = [

  {
    id: 1,
    title: 'ხინკალი',
    price: 2,

    image:
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200'
  },

  {
    id: 2,
    title: 'აჭარული ხაჭაპური',
    price: 18,

    image:
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200'
  },

  {
    id: 3,
    title: 'ლიმონათი',
    price: 5,

    image:
    'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200'
  }

];

const menuContainer =
document.getElementById('menu-container');

const cartItems =
document.getElementById('cart-items');

const total =
document.getElementById('total');

const cartCount =
document.getElementById('cart-count');

let cart = [];

function renderFoods(){

  foods.forEach(food => {

    menuContainer.innerHTML += `

      <div class="card">

        <img src="${food.image}">

        <div class="card-content">

          <h3>${food.title}</h3>

          <p class="price">
            ${food.price} ₾
          </p>

          <button onclick="addToCart(${food.id})">
            კალათაში დამატება
          </button>

        </div>

      </div>

    `;

  });

}

renderFoods();

function addToCart(id){

  const item =
  foods.find(food => food.id === id);

  cart.push(item);

  renderCart();

}

function renderCart(){

  cartItems.innerHTML = '';

  let totalPrice = 0;

  cart.forEach(item => {

    totalPrice += item.price;

    cartItems.innerHTML += `

      <div class="cart-item">

        <h4>${item.title}</h4>

        <p>${item.price} ₾</p>

      </div>

    `;

  });

  total.innerText = totalPrice;

  cartCount.innerText = cart.length;

}