/* Chức năng dùng chung: định dạng, giỏ hàng, header/footer, thông báo */
const fmt = n => n.toLocaleString('vi-VN') + 'đ';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const qs = k => new URLSearchParams(location.search).get(k);
const prodImg = p => `images/products/p${String(p.id).padStart(2, '0')}.jpg`;
const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || '';
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);

/* ---------- Giỏ hàng (lưu localStorage) ---------- */
let memCart = [];
const Cart = {
  key: 'moc_cart',
  get() { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { return memCart; } },
  save(c) { memCart = c; try { localStorage.setItem(this.key, JSON.stringify(c)); } catch (e) {} updateBadge(); },
  add(id, qty = 1) {
    const c = this.get(); const it = c.find(i => i.id === id);
    if (it) it.qty += qty; else c.push({ id, qty });
    this.save(c);
  },
  setQty(id, qty) { const c = this.get(); const it = c.find(i => i.id === id); if (it) { it.qty = Math.max(1, qty); this.save(c); } },
  remove(id) { this.save(this.get().filter(i => i.id !== id)); },
  clear() { this.save([]); },
  lines() { return this.get().map(i => ({ p: PRODUCTS.find(p => p.id === i.id), qty: i.qty })).filter(l => l.p); },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); },
  subtotal() { return this.lines().reduce((s, l) => s + l.p.price * l.qty, 0); }
};
function shipFee(sub) { return sub === 0 || sub >= 500000 ? 0 : 30000; }
function discountRate() { try { return COUPONS[localStorage.getItem('moc_coupon')] || 0; } catch (e) { return 0; } }

function updateBadge() { $$('.cart-count').forEach(b => b.textContent = Cart.count()); const t = $('.cart-total'); if (t) t.textContent = fmt(Cart.subtotal()); }

/* ---------- Thông báo nhỏ ---------- */
function toast(msg, type = 'ok') {
  let box = $('#toasts'); if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const t = document.createElement('div'); t.className = 'toast ' + type; t.textContent = msg; box.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2600);
}

/* ---------- Thẻ sản phẩm ---------- */
function productCard(p) {
  const sale = p.old ? `<span class="badge">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : '';
  return `<div class="p-card">
    <a class="p-thumb" href="shop-details.html?id=${p.id}">${sale}<img src="${prodImg(p)}" alt="${p.name}" loading="lazy">
      <span class="p-actions"><button class="btn-add" data-add="${p.id}" title="Thêm vào giỏ">🛒 Thêm vào giỏ</button></span></a>
    <div class="p-info"><span class="p-cat">${catName(p.cat)}</span>
      <h3><a href="shop-details.html?id=${p.id}">${p.name}</a></h3>
      <div class="stars" aria-label="${p.rating} sao">${stars(p.rating)}</div>
      <div class="price">${fmt(p.price)} ${p.old ? `<del>${fmt(p.old)}</del>` : ''}</div></div></div>`;
}
function miniItem(p) {
  return `<a class="mini" href="shop-details.html?id=${p.id}"><img src="${prodImg(p)}" alt=""><div><h4>${p.name}</h4><span class="price">${fmt(p.price)}</span></div></a>`;
}

/* ---------- Header / Footer ---------- */
function renderLayout() {
  const page = document.body.dataset.page;
  const nav = [['index.html', 'Trang chủ', 'home'], ['shop-grid.html', 'Cửa hàng', 'shop'], ['blog.html', 'Góc handmade', 'blog'], ['contact.html', 'Liên hệ', 'contact']];
  const active = { home: 'home', shop: 'shop', details: 'shop', cart: 'shop', checkout: 'shop', blog: 'blog', 'blog-details': 'blog', contact: 'contact' }[page];
  $('#site-header').innerHTML = `
  <div class="topbar"><div class="container flex-between"><span>🚚 Miễn phí giao hàng cho đơn từ 500.000đ</span><span>📞 0901 234 567 &nbsp;|&nbsp; ✉ hello@mochandmade.vn</span></div></div>
  <header class="header"><div class="container flex-between">
    <a href="index.html" class="logo"><img src="images/logo.svg" alt="Mộc Handmade"></a>
    <button class="menu-btn" aria-label="Mở menu">☰</button>
    <nav class="nav">${nav.map(n => `<a href="${n[0]}" class="${active === n[2] ? 'active' : ''}">${n[1]}</a>`).join('')}</nav>
    <div class="head-right"><form class="search" action="shop-grid.html"><input name="q" placeholder="Tìm sản phẩm..." aria-label="Tìm kiếm"><button>🔍</button></form>
      <a href="shoping-cart.html" class="cart-link">🛒<span class="cart-count">0</span></a></div>
  </div></header>`;
  $('#site-footer').innerHTML = `
  <footer class="footer"><div class="container grid-4">
    <div><img src="images/logo.svg" alt="" class="foot-logo"><p>Mỗi sản phẩm là một câu chuyện được làm ra bằng đôi tay và sự tử tế.</p><p>Địa chỉ: 12 Hoa Giấy, Quận 3, TP.HCM</p></div>
    <div><h4>Danh mục</h4>${CATEGORIES.map(c => `<a href="shop-grid.html?cat=${c.id}">${c.name}</a>`).join('')}</div>
    <div><h4>Hỗ trợ</h4><a href="contact.html">Liên hệ</a><a href="blog.html">Góc handmade</a><a href="shoping-cart.html">Giỏ hàng</a><a href="checkout.html">Thanh toán</a></div>
    <div><h4>Nhận tin ưu đãi</h4><form id="news-form" class="news"><input type="email" placeholder="Email của bạn" required><button>Đăng ký</button></form><p class="small">Nhập mã <b>MOC10</b> khi thanh toán để giảm 10%.</p></div>
  </div><div class="copy">© 2026 Mộc Handmade — Bài thực hành LAB1 Thiết kế web · SV: Nguyễn Thị Hồng Nhung (6651071050)</div></footer>`;
  $('.menu-btn').onclick = () => $('.nav').classList.toggle('open');
  $('#news-form').onsubmit = e => { e.preventDefault(); toast('Cảm ơn bạn đã đăng ký nhận tin!'); e.target.reset(); };
  const q = qs('q'); if (q && $('.search input')) $('.search input').value = q;
  updateBadge();
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    e.preventDefault(); Cart.add(+b.dataset.add, 1); toast('Đã thêm vào giỏ hàng');
  });
}
document.addEventListener('DOMContentLoaded', () => { renderLayout(); if (window.initPage) initPage(document.body.dataset.page); });
