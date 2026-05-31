// <!-- Scripts -->
    /* ========================================
   LUXSTORE - Main JavaScript
   ======================================== */

// ===== STATE =====
const Store = {
  cart: JSON.parse(localStorage.getItem('lux_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('lux_wishlist') || '[]'),
  products: [],

  saveCart() { localStorage.setItem('lux_cart', JSON.stringify(this.cart)); },
  saveWishlist() { localStorage.setItem('lux_wishlist', JSON.stringify(this.wishlist)); },

  addToCart(product, qty = 1) {
    const existing = this.cart.find(i => i.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({ ...product, qty });
    }
    this.saveCart();
    this.updateCartUI();
    Toast.show(`✓ تمت إضافة "${product.name}" إلى السلة`, 'success');
  },

  removeFromCart(id) {
    this.cart = this.cart.filter(i => i.id !== id);
    this.saveCart();
    this.updateCartUI();
    Cart.render();
  },

  updateQty(id, delta) {
    const item = this.cart.find(i => i.id === id);
    if (item) {
      item.qty = Math.max(1, item.qty + delta);
      this.saveCart();
      this.updateCartUI();
      Cart.render();
    }
  },

  toggleWishlist(id, name) {
    const idx = this.wishlist.indexOf(id);
    if (idx > -1) {
      this.wishlist.splice(idx, 1);
      Toast.show(`تم حذف المنتج من المفضلة`, 'info');
    } else {
      this.wishlist.push(id);
      Toast.show(`❤️ تمت إضافة "${name}" إلى المفضلة`, 'success');
    }
    this.saveWishlist();
    this.updateWishlistUI();
    document.querySelectorAll(`.wishlist-btn[data-id="${id}"]`).forEach(btn => {
      btn.classList.toggle('active', this.wishlist.includes(id));
      btn.innerHTML = this.wishlist.includes(id) ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
    });
  },

  get cartCount() { return this.cart.reduce((s, i) => s + i.qty, 0); },
  get cartTotal() { return this.cart.reduce((s, i) => s + i.price * i.qty, 0); },

  updateCartUI() {
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = this.cartCount);
    document.querySelectorAll('.cart-total-display').forEach(el => el.textContent = this.cartTotal.toLocaleString('ar-SA') + ' ر.س');
  },

  updateWishlistUI() {
    document.querySelectorAll('.wishlist-count').forEach(el => el.textContent = this.wishlist.length);
  }
};

// ===== PRODUCTS DATA =====
const PRODUCTS = [
  // Electronics
  { id: 1, name: 'سماعات لاسلكية احترافية AirMax Pro', brand: 'Sony', category: 'electronics', price: 349, oldPrice: 499, rating: 4.8, reviews: 2341, badge: 'sale', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' },
  { id: 2, name: 'ساعة ذكية Series X Ultra', brand: 'Apple', category: 'electronics', price: 1299, oldPrice: null, rating: 4.9, reviews: 5621, badge: 'new', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
  { id: 3, name: 'لابتوب GeForce RTX Gaming', brand: 'ASUS', category: 'electronics', price: 4599, oldPrice: 5200, rating: 4.7, reviews: 891, badge: 'hot', img: 'https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?w=400&q=80' },
  { id: 4, name: 'كاميرا مرايا احترافية EOS R6', brand: 'Canon', category: 'electronics', price: 7999, oldPrice: 9500, rating: 4.9, reviews: 432, badge: 'sale', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80' },
  { id: 5, name: 'تلفزيون OLED 4K 65 بوصة', brand: 'LG', category: 'electronics', price: 5499, oldPrice: 6800, rating: 4.8, reviews: 1204, badge: null, img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80' },
  // Fashion
  { id: 6, name: 'حقيبة جلد فاخرة كلاسيك', brand: 'Gucci', category: 'fashion', price: 2199, oldPrice: 2800, rating: 4.9, reviews: 678, badge: 'best', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80' },
  { id: 7, name: 'ساعة كلاسيكية ذهبية فاخرة', brand: 'Rolex', category: 'fashion', price: 18500, oldPrice: null, rating: 5.0, reviews: 94, badge: 'new', img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80' },
  { id: 8, name: 'عطر نسائي فلورال 100ml', brand: 'Chanel', category: 'fashion', price: 899, oldPrice: 1100, rating: 4.7, reviews: 3421, badge: 'sale', img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80' },
  { id: 9, name: 'أحذية رياضية Air Max', brand: 'Nike', category: 'fashion', price: 649, oldPrice: 799, rating: 4.6, reviews: 5892, badge: 'hot', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80' },
  { id: 10, name: 'نظارات شمسية UV400', brand: 'Ray-Ban', category: 'fashion', price: 449, oldPrice: 599, rating: 4.5, reviews: 2130, badge: null, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80' },
  // Home
  { id: 11, name: 'مكنسة روبوت ذكية iRobot', brand: 'Roomba', category: 'home', price: 1299, oldPrice: 1799, rating: 4.7, reviews: 4521, badge: 'sale', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
  { id: 12, name: 'قهوة اسبريسو ديلونجي', brand: 'DeLonghi', category: 'home', price: 2199, oldPrice: 2600, rating: 4.8, reviews: 892, badge: 'hot', img: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&q=80' },
  { id: 13, name: 'طقم مجلس فاخر L-شكل', brand: 'IKEA', category: 'home', price: 8500, oldPrice: 11000, rating: 4.6, reviews: 234, badge: 'sale', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80' },
  { id: 14, name: 'مصباح ذكي LED RGB', brand: 'Philips', category: 'home', price: 199, oldPrice: 260, rating: 4.4, reviews: 7823, badge: null, img: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&q=80' },
  { id: 15, name: 'مكيف انفرتر 24000 وحدة', brand: 'Samsung', category: 'home', price: 3999, oldPrice: 4800, rating: 4.5, reviews: 1562, badge: 'new', img: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80' },
  // Sports
  { id: 16, name: 'دراجة هوائية جبلية MTB Pro', brand: 'Trek', category: 'sports', price: 3200, oldPrice: 4000, rating: 4.8, reviews: 345, badge: 'sale', img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400&q=80' },
  { id: 17, name: 'جهاز ركض كهربائي ProFit', brand: 'NordicTrack', category: 'sports', price: 5500, oldPrice: 7200, rating: 4.7, reviews: 221, badge: 'hot', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80' },
  { id: 18, name: 'كرة قدم احترافية FIFA', brand: 'Adidas', category: 'sports', price: 349, oldPrice: 450, rating: 4.9, reviews: 1892, badge: 'best', img: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&q=80' },
  { id: 19, name: 'حقيبة رياضية Large Duffel', brand: 'Nike', category: 'sports', price: 399, oldPrice: 499, rating: 4.6, reviews: 2341, badge: null, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80' },
  { id: 20, name: 'قفازات ملاكمة احترافية', brand: 'Everlast', category: 'sports', price: 299, oldPrice: 380, rating: 4.7, reviews: 891, badge: 'new', img: 'https://images.unsplash.com/photo-1589701417590-ccbf637a44c7?w=400&q=80' },
];

// ===== TOAST =====
const Toast = {
  container: null,
  init() { this.container = document.getElementById('toast-container'); },
  show(message, type = 'info') {
    if (!this.container) return;
    const icons = { success: 'fa-check-circle', info: 'fa-info-circle', warning: 'fa-exclamation-circle', danger: 'fa-times-circle' };
    const colors = { success: '#27ae60', info: '#3498db', warning: '#f39c12', danger: '#e74c3c' };
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderRightColor = colors[type] || colors.info;
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}" style="color:${colors[type]}"></i><span>${message}</span>`;
    this.container.appendChild(toast);
    setTimeout(() => toast.style.opacity = '0', 2500);
    setTimeout(() => toast.remove(), 3000);
  }
};

// ===== CART SIDEBAR =====
const Cart = {
  sidebar: null,
  overlay: null,
  open() {
    this.sidebar.classList.add('open');
    this.overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    this.render();
  },
  close() {
    this.sidebar.classList.remove('open');
    this.overlay.classList.remove('open');
    document.body.style.overflow = '';
  },
  render() {
    const container = document.getElementById('cart-items');
    if (!container) return;
    if (Store.cart.length === 0) {
      container.innerHTML = `<div class="no-results"><i class="fas fa-shopping-cart"></i><h3>السلة فارغة</h3><p>أضف منتجات لتبدأ التسوق</p></div>`;
    } else {
      container.innerHTML = Store.cart.map(item => `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://via.placeholder.com/70'">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${(item.price * item.qty).toLocaleString('ar-SA')} ر.س</div>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="Store.updateQty(${item.id}, -1)">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="Store.updateQty(${item.id}, 1)">+</button>
              <button class="qty-btn" style="margin-right:auto;color:#e74c3c" onclick="Store.removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        </div>
      `).join('');
    }
    document.getElementById('cart-total').textContent = Store.cartTotal.toLocaleString('ar-SA') + ' ر.س';
  },
  init() {
    this.sidebar = document.getElementById('cart-sidebar');
    this.overlay = document.getElementById('cart-overlay');
    document.getElementById('cart-close')?.addEventListener('click', () => this.close());
    this.overlay?.addEventListener('click', () => this.close());
    document.querySelectorAll('.open-cart').forEach(btn => btn.addEventListener('click', () => this.open()));
  }
};

// ===== HERO SLIDER =====
const Slider = {
  current: 0,
  total: 0,
  interval: null,
  init() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.hero-dot');
    this.total = slides.length;
    const go = (n) => {
      this.current = (n + this.total) % this.total;
      document.querySelector('.hero-slides').style.transform = `translateX(${this.current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === this.current));
    };
    document.querySelector('.hero-arrow.prev')?.addEventListener('click', () => { go(this.current + 1); this.reset(); });
    document.querySelector('.hero-arrow.next')?.addEventListener('click', () => { go(this.current - 1); this.reset(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); this.reset(); }));
    this.interval = setInterval(() => go(this.current + 1), 5000);
    this.reset = () => { clearInterval(this.interval); this.interval = setInterval(() => go(this.current + 1), 5000); };
  }
};

// ===== COUNTDOWN =====
const Countdown = {
  end: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000),
  init() {
    const update = () => {
      const diff = this.end - Date.now();
      if (diff <= 0) return;
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const fmt = n => String(n).padStart(2, '0');
      document.getElementById('cd-days').textContent = fmt(d);
      document.getElementById('cd-hours').textContent = fmt(h);
      document.getElementById('cd-mins').textContent = fmt(m);
      document.getElementById('cd-secs').textContent = fmt(s);
    };
    update();
    setInterval(update, 1000);
  }
};

// ===== PRODUCTS =====
const Products = {
  renderCard(p) {
    const inWishlist = Store.wishlist.includes(p.id);
    const badgeMap = { sale: ['sale', 'تخفيض'], new: ['new', 'جديد'], hot: ['hot', 'الأكثر مبيعاً'], best: ['best', 'الأفضل'] };
    const badgeHTML = p.badge ? `<span class="p-badge ${badgeMap[p.badge][0]}">${badgeMap[p.badge][1]}</span>` : '';
    const saveAmount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    return `
      <div class="product-card fade-in" data-id="${p.id}" data-category="${p.category}">
        <div class="product-img">
          <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x300?text=Product'">
          <div class="product-badges">${badgeHTML}</div>
          <div class="product-actions">
            <button class="action-btn wishlist-btn ${inWishlist ? 'active' : ''}" data-id="${p.id}" data-name="${p.name}" title="أضف للمفضلة" onclick="Store.toggleWishlist(${p.id}, '${p.name}')">
              <i class="${inWishlist ? 'fas' : 'far'} fa-heart"></i>
            </button>
            <button class="action-btn" title="مقارنة" onclick="Toast.show('تمت الإضافة للمقارنة', 'info')"><i class="fas fa-balance-scale"></i></button>
          </div>
          <button class="quick-view" onclick="QuickView.show(${p.id})">عرض سريع</button>
        </div>
        <div class="product-info">
          <div class="product-brand">${p.brand}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-rating">
            <span class="stars">${'★'.repeat(Math.floor(p.rating))}${p.rating % 1 ? '☆' : ''}</span>
            <span class="rating-count">(${p.reviews.toLocaleString()})</span>
          </div>
          <div class="product-price">
            <span class="price-new">${p.price.toLocaleString('ar-SA')} ر.س</span>
            ${p.oldPrice ? `<span class="price-old">${p.oldPrice.toLocaleString('ar-SA')}</span><span class="price-save">وفر ${saveAmount}%</span>` : ''}
          </div>
          <button class="add-to-cart" onclick="Store.addToCart({id:${p.id},name:'${p.name}',price:${p.price},img:'${p.img}'})">
            <i class="fas fa-cart-plus"></i> أضف للسلة
          </button>
        </div>
      </div>
    `;
  },

  renderAll(container, products) {
    if (!container) return;
    container.innerHTML = products.map(p => this.renderCard(p)).join('');
    this.initFadeIn();
  },

  initFadeIn() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  },

  filter(category) {
    const filtered = category === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
    const container = document.getElementById('products-grid');
    this.renderAll(container, filtered);
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.cat === category));
  }
};

// ===== QUICK VIEW =====
const QuickView = {
  show(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const modal = document.getElementById('quick-view-modal');
    document.getElementById('qv-content').innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:start">
        <div><img src="${p.img}" style="width:100%;border-radius:12px;object-fit:cover;aspect-ratio:1" onerror="this.src='https://via.placeholder.com/400'"></div>
        <div>
          <p style="color:#8a8a8a;font-size:.8rem;text-transform:uppercase;letter-spacing:1px;margin-bottom:.5rem">${p.brand}</p>
          <h2 style="font-size:1.4rem;font-weight:800;margin-bottom:1rem">${p.name}</h2>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:1rem">
            <span style="color:#d4af37;font-size:1rem">${'★'.repeat(Math.floor(p.rating))}</span>
            <span style="color:#8a8a8a;font-size:.85rem">(${p.reviews.toLocaleString()} تقييم)</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:1.5rem">
            <span style="font-size:2rem;font-weight:900;color:#0a0a0a">${p.price.toLocaleString('ar-SA')} ر.س</span>
            ${p.oldPrice ? `<span style="font-size:1rem;color:#8a8a8a;text-decoration:line-through">${p.oldPrice.toLocaleString('ar-SA')}</span>` : ''}
          </div>
          <p style="color:#555;font-size:.9rem;line-height:1.8;margin-bottom:1.5rem">منتج ممتاز وعالي الجودة، مصنوع من أفضل المواد. يتميز بتصميم أنيق وأداء رائع يناسب جميع الأذواق.</p>
          <div style="display:flex;gap:10px">
            <button class="btn btn-primary" style="flex:1" onclick="Store.addToCart({id:${p.id},name:'${p.name}',price:${p.price},img:'${p.img}'}); QuickView.close()">
              <i class="fas fa-cart-plus"></i> أضف للسلة
            </button>
            <button class="btn btn-dark" onclick="Store.toggleWishlist(${p.id},'${p.name}')">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  },
  close() {
    document.getElementById('quick-view-modal').style.display = 'none';
    document.body.style.overflow = '';
  }
};

// ===== SEARCH =====
const Search = {
  init() {
    document.getElementById('search-form')?.addEventListener('submit', function(e) {
      e.preventDefault();
      const query = document.getElementById('search-input').value.trim().toLowerCase();
      if (!query) return;
      const results = PRODUCTS.filter(p => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query));
      const container = document.getElementById('products-grid');
      if (container) {
        if (results.length === 0) {
          container.innerHTML = `<div class="no-results" style="grid-column:1/-1"><i class="fas fa-search"></i><h3>لا توجد نتائج لـ "${query}"</h3><p>جرب كلمات بحث أخرى</p></div>`;
        } else {
          Products.renderAll(container, results);
        }
        document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
      }
      Toast.show(`تم البحث عن: ${query} (${results.length} نتيجة)`, 'info');
    });
  }
};

// ===== HEADER SCROLL =====
function initHeaderScroll() {
  const header = document.querySelector('.header');
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 50);
    btn?.classList.toggle('visible', window.scrollY > 300);
  });
  btn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===== LOADING =====
function hideLoading() {
  setTimeout(() => {
    document.getElementById('loading-screen')?.classList.add('hidden');
  }, 2000);
}

// ===== NEWSLETTER =====
function initNewsletter() {
  document.getElementById('newsletter-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    if (email) {
      Toast.show('✓ تم الاشتراك بنجاح! شكراً لك', 'success');
      this.reset();
    }
  });
}

// ===== STICKY CART =====
function initStickyCart() {
  document.getElementById('sticky-cart-btn')?.addEventListener('click', () => {
    Cart.open();
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Init modules
  Toast.init();
  Cart.init();
  Slider.init();
  Countdown.init();
  Search.init();
  initHeaderScroll();
  hideLoading();
  initNewsletter();
  initStickyCart();

  // Update UI with saved state
  Store.updateCartUI();
  Store.updateWishlistUI();

  // Render products
  const mainGrid = document.getElementById('products-grid');
  if (mainGrid) Products.renderAll(mainGrid, PRODUCTS);

  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) Products.renderAll(featuredGrid, PRODUCTS.filter(p => p.badge === 'hot' || p.badge === 'best').slice(0, 5));

  const newGrid = document.getElementById('new-grid');
  if (newGrid) Products.renderAll(newGrid, PRODUCTS.filter(p => p.badge === 'new').slice(0, 5));

  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => Products.filter(btn.dataset.cat));
  });

  // Quick view modal close
  document.getElementById('qv-overlay')?.addEventListener('click', () => QuickView.close());

  // Fade in initial elements
  Products.initFadeIn();
});
