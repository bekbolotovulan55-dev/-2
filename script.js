class Product {
  constructor(name, image, price, description, rating) {
    this.name = name;
    this.image = image;
    this.price = price;
    this.description = description;
    this.rating = rating;
  }

  addToCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!cart.find(item => item.name === this.name)) {
      cart.push(this);
      localStorage.setItem('cart', JSON.stringify(cart));
    }
    renderProducts();
    renderCart();
  }

  removeFromCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.name !== this.name);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderProducts();
    renderCart();
  }

  renderCard() {
    const card = document.createElement('div');
    card.className = 'card';

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const inCart = cart.find(item => item.name === this.name);

    card.innerHTML = `
      <img src="${this.image}" />
      <h3>${this.name}</h3>
      <p>${this.description}</p>
      <p><b>${this.price} ₽</b></p>
      <p>⭐ ${this.rating}</p>
      <button class="btn">${inCart ? 'Убрать из корзины' : 'В корзину'}</button>`
    ;

    card.querySelector('.btn').onclick = () => {
      if (inCart) this.removeFromCart(); else this.addToCart();
    };

    return card;
  }
}

const products = [
  new Product("Телефон", "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 15000, "Хороший телефон", 4.5),
  new Product("Наушники", "https://img5.lalafo.com/i/posters/api/b5/eb/0c/besprovodnye-nakladnye-nausniki-s-aktivnym-sumopodavleniem-id-77995989-858999466.jpeg", 3000, "Беспроводные", 4.8),
  new Product("Ноутбук", "https://itline.kg/upload/resize_cache/iblock/9e1/360_300_1/y2ss0zr9shinvfcsyfy19d5ij9lniiqi.png", 55000, "Мощный", 4.9),
  new Product("Часы", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZHoMNep_er6sXk_c51bCZ1Lj5_K6n0glaLg&s", 2000, "Стильные", 4.2),
  new Product("Колонка", "https://object.pscloud.io/cms/cms/Photo/img_0_84_260_0.jpg", 4000, "Громкая", 4.4),
  new Product("Мышка", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREc-CeDoNUWhOsEvScz6sBrMyyoy01nXZF8A&s", 1200, "Игровая", 4.3),
  new Product("Клавиатура", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1rxDXkhvdm-dElCsqeXs66dmJn6m0wn_VZg&s", 2500, "RGB", 4.6),
  new Product("Монитор", "https://www.myphone.kg/files/media/15/15626.webp", 17000, "1080p", 4.7),
  new Product("Планшет", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNsaU-0QFJM57y0NINUdmvjQyb46vWTO2PPw&s", 22000, "Для учебы", 4.4),
  new Product("Камера", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv0i-927wPc2a-pdoWU_Y8WKb6Hi96AhyRZA&s", 35000, "Профессиональная", 4.8)
];

function renderProducts() {
  const container = document.getElementById('productsContainer');
  container.innerHTML = '';
  products.forEach(p => container.appendChild(p.renderCard()));
}
function renderCart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const container = document.getElementById('cartContainer');
  container.innerHTML = '';

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <img src="${item.image}" />
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <p><b>${item.price} ₽</b></p>
      <button class="remove">Убрать</button>`
    ;
    div.querySelector('.remove').onclick = () => {
      const prod = products.find(p => p.name === item.name);
      prod.removeFromCart();
    };
    container.appendChild(div);
  });

  document.getElementById('cartCount').textContent = cart.length;
  document.getElementById('cartSum').textContent = cart.reduce((sum, p) => sum + p.price, 0);
}

document.getElementById('buyBtn').onclick = () => {
  alert('Успешно куплено');
  localStorage.setItem('cart', JSON.stringify([]));
  renderCart();
  renderProducts();
};

document.getElementById('navHome').onclick = () => {
  document.getElementById('homeSection').style.display = 'block';
  document.getElementById('cartSection').style.display = 'none';
};

document.getElementById('navCart').onclick = () => {
  document.getElementById('homeSection').style.display = 'none';
  document.getElementById('cartSection').style.display = 'block';
  renderCart();
};

renderProducts();
renderCart();