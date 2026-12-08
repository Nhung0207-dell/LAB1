/* Chức năng riêng của từng trang */
function initPage(page) {
  ({ home: initHome, shop: initShop, details: initDetails, cart: initCart, checkout: initCheckout,
     blog: initBlog, 'blog-details': initBlogDetails, contact: initContact }[page] || (() => {}))();
}

/* ===== Trang chủ ===== */
function initHome() {
  $('#cat-grid').innerHTML = CATEGORIES.map(c => {
    const n = PRODUCTS.filter(p => p.cat === c.id).length;
    return `<a class="cat-card" href="shop-grid.html?cat=${c.id}"><img src="${c.img}" alt="${c.name}"><span><b>${c.name}</b><small>${n} sản phẩm</small></span></a>`;
  }).join('');
  const tabs = $('#feat-tabs'); const grid = $('#feat-grid');
  tabs.innerHTML = `<button class="active" data-c="all">Tất cả</button>` + CATEGORIES.map(c => `<button data-c="${c.id}">${c.name}</button>`).join('');
  const draw = c => { grid.innerHTML = PRODUCTS.filter(p => c === 'all' || p.cat === c).slice(0, 8).map(productCard).join(''); };
  tabs.onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('button', tabs).forEach(x => x.classList.remove('active')); b.classList.add('active'); draw(b.dataset.c); };
  draw('all');
  const byScore = [...PRODUCTS].sort((a, b) => b.sold - a.sold);
  $('#best').innerHTML = byScore.slice(0, 3).map(miniItem).join('');
  $('#newest').innerHTML = [...PRODUCTS].sort((a, b) => b.id - a.id).slice(0, 3).map(miniItem).join('');
  $('#top').innerHTML = PRODUCTS.filter(p => p.rating === 5).slice(0, 3).map(miniItem).join('');
  $('#home-blog').innerHTML = POSTS.slice(0, 3).map(blogCard).join('');
  startCountdown();
}
function startCountdown() {
  const el = $('#countdown'); if (!el) return;
  const end = Date.now() + 3 * 86400000 + 5 * 3600000;
  const tick = () => {
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60); s %= 60;
    el.innerHTML = [[d, 'Ngày'], [h, 'Giờ'], [m, 'Phút'], [s, 'Giây']].map(x => `<div><b>${String(x[0]).padStart(2, '0')}</b><small>${x[1]}</small></div>`).join('');
  };
  tick(); setInterval(tick, 1000);
}
function blogCard(b) {
  return `<article class="b-card"><a href="blog-details.html?id=${b.id}" class="b-img"><img src="${b.img}" alt="${b.title}" loading="lazy"></a>
    <div class="b-body"><small>📅 ${b.date} · ${b.cat}</small><h3><a href="blog-details.html?id=${b.id}">${b.title}</a></h3><p>${b.summary}</p><a class="more" href="blog-details.html?id=${b.id}">Đọc tiếp →</a></div></article>`;
}

/* ===== Cửa hàng: lọc, sắp xếp, phân trang ===== */
function initShop() {
  const PER = 6; let page = 1;
  const st = { cat: qs('cat') || 'all', q: (qs('q') || '').toLowerCase(), max: 400000, sort: 'default', sale: false };
  $('#shop-cats').innerHTML = `<a data-c="all" href="#">Tất cả <span>${PRODUCTS.length}</span></a>` +
    CATEGORIES.map(c => `<a data-c="${c.id}" href="#">${c.name} <span>${PRODUCTS.filter(p => p.cat === c.id).length}</span></a>`).join('');
  $('#sale-list').innerHTML = PRODUCTS.filter(p => p.old).slice(0, 3).map(miniItem).join('');
  const range = $('#price-range'); const pv = $('#price-val'); const qi = $('#shop-q'); qi.value = qs('q') || '';
  const draw = () => {
    let list = PRODUCTS.filter(p => (st.cat === 'all' || p.cat === st.cat) && p.price <= st.max && (!st.sale || p.old) &&
      (!st.q || (p.name + ' ' + catName(p.cat)).toLowerCase().includes(st.q)));
    const s = { 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, name: (a, b) => a.name.localeCompare(b.name, 'vi'), sold: (a, b) => b.sold - a.sold }[st.sort];
    if (s) list.sort(s);
    const pages = Math.max(1, Math.ceil(list.length / PER)); if (page > pages) page = pages;
    $('#shop-count').innerHTML = `Tìm thấy <b>${list.length}</b> sản phẩm`;
    $('#shop-grid').innerHTML = list.length ? list.slice((page - 1) * PER, page * PER).map(productCard).join('') : '<p class="empty">Không tìm thấy sản phẩm phù hợp.</p>';
    $('#pager').innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button class="${i + 1 === page ? 'active' : ''}" data-p="${i + 1}">${i + 1}</button>`).join('') : '';
    $$('#shop-cats a').forEach(a => a.classList.toggle('active', a.dataset.c === st.cat));
    pv.textContent = fmt(st.max);
  };
  $('#shop-cats').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); st.cat = a.dataset.c; page = 1; draw(); };
  range.oninput = () => { st.max = +range.value; page = 1; draw(); };
  $('#shop-sort').onchange = e => { st.sort = e.target.value; draw(); };
  $('#only-sale').onchange = e => { st.sale = e.target.checked; page = 1; draw(); };
  $('#shop-search').onsubmit = e => { e.preventDefault(); st.q = qi.value.trim().toLowerCase(); page = 1; draw(); };
  $('#pager').onclick = e => { const b = e.target.closest('button'); if (!b) return; page = +b.dataset.p; draw(); scrollTo({ top: 150, behavior: 'smooth' }); };
  draw();
}

/* ===== Chi tiết sản phẩm ===== */
function initDetails() {
  const p = PRODUCTS.find(x => x.id === +qs('id')) || PRODUCTS[0];
  document.title = p.name + ' – Mộc Handmade';
  $('#crumb-name').textContent = p.name;
  $('#d-main').src = prodImg(p); $('#d-main').alt = p.name;
  $('#d-thumbs').innerHTML = `<img src="${prodImg(p)}" class="active" alt="${p.name}">`;
  $('#d-thumbs').onclick = e => { const i = e.target.closest('img'); if (!i) return; $$('#d-thumbs img').forEach(x => x.classList.remove('active')); i.classList.add('active'); $('#d-main').src = i.src; };
  $('#d-name').textContent = p.name;
  $('#d-stars').innerHTML = `<span class="stars">${stars(p.rating)}</span> <small>(${Math.round(p.sold / 4)} đánh giá · đã bán ${p.sold})</small>`;
  $('#d-price').innerHTML = `${fmt(p.price)} ${p.old ? `<del>${fmt(p.old)}</del>` : ''}`;
  $('#d-short').textContent = p.desc;
  $('#d-meta').innerHTML = `<li><b>Tình trạng:</b> ${p.stock > 0 ? `Còn hàng (${p.stock})` : 'Hết hàng'}</li><li><b>Danh mục:</b> <a href="shop-grid.html?cat=${p.cat}">${catName(p.cat)}</a></li><li><b>Giao hàng:</b> 2–4 ngày làm việc</li><li><b>Chia sẻ:</b> <a href="#">Facebook</a> · <a href="#">Zalo</a> · <a href="#">Pinterest</a></li>`;
  const qty = $('#d-qty');
  $('#q-minus').onclick = () => qty.value = Math.max(1, +qty.value - 1);
  $('#q-plus').onclick = () => qty.value = Math.min(p.stock, +qty.value + 1);
  qty.onchange = () => { qty.value = Math.min(p.stock, Math.max(1, parseInt(qty.value) || 1)); };
  $('#d-add').onclick = () => { Cart.add(p.id, +qty.value); toast(`Đã thêm ${qty.value} × ${p.name}`); };
  $('#d-buy').onclick = () => { Cart.add(p.id, +qty.value); location.href = 'checkout.html'; };
  $('#tab-desc').innerHTML = `<p>${p.desc}</p><p>Mỗi sản phẩm được làm thủ công nên có thể có sai lệch nhỏ về màu sắc và kích thước, đó chính là nét riêng của đồ handmade.</p>`;
  $('#tab-info').innerHTML = `<table class="info-table"><tr><th>Chất liệu</th><td>${p.material}</td></tr><tr><th>Kích thước</th><td>${p.size}</td></tr><tr><th>Cân nặng</th><td>${p.weight}</td></tr><tr><th>Bảo quản</th><td>Nơi khô ráo, tránh ánh nắng trực tiếp</td></tr></table>`;
  const reviews = [['Minh Anh', 5, 'Sản phẩm đẹp hơn trong ảnh, đóng gói rất kỹ!'], ['Thu Hà', 4, 'Giao nhanh, chất lượng ổn so với giá.'], ['Quốc Bảo', 5, 'Mua tặng bạn gái, bạn rất thích.']];
  const drawRv = () => $('#rv-list').innerHTML = reviews.map(r => `<div class="review"><b>${r[0]}</b> <span class="stars">${stars(r[1])}</span><p>${r[2]}</p></div>`).join('');
  drawRv();
  $('#rv-form').onsubmit = e => { e.preventDefault(); const f = e.target; if (f.name.value.trim().length < 2 || f.text.value.trim().length < 5) { toast('Vui lòng nhập tên và nội dung đánh giá', 'err'); return; }
    reviews.unshift([f.name.value.trim(), +f.star.value, f.text.value.trim()]); drawRv(); f.reset(); toast('Cảm ơn bạn đã đánh giá!'); };
  $$('.tabs button').forEach(b => b.onclick = () => { $$('.tabs button').forEach(x => x.classList.remove('active')); b.classList.add('active'); $$('.tab-pane').forEach(t => t.classList.toggle('show', t.id === b.dataset.t)); });
  $('#related').innerHTML = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).concat(PRODUCTS.filter(x => x.cat !== p.cat)).slice(0, 4).map(productCard).join('');
}

/* ===== Giỏ hàng ===== */
function initCart() {
  const body = $('#cart-body');
  const draw = () => {
    const lines = Cart.lines();
    $('#cart-empty').style.display = lines.length ? 'none' : 'block';
    $('#cart-wrap').style.display = lines.length ? 'grid' : 'none';
    body.innerHTML = lines.map(l => `<tr data-id="${l.p.id}"><td class="c-prod"><img src="${prodImg(l.p)}" alt=""><a href="shop-details.html?id=${l.p.id}">${l.p.name}</a></td>
      <td>${fmt(l.p.price)}</td><td><div class="qty"><button data-d="-1">−</button><input value="${l.qty}" aria-label="Số lượng"><button data-d="1">+</button></div></td>
      <td><b>${fmt(l.p.price * l.qty)}</b></td><td><button class="x" data-rm title="Xóa">✕</button></td></tr>`).join('');
    const sub = Cart.subtotal(); const rate = discountRate(); const disc = Math.round(sub * rate); const ship = shipFee(sub);
    $('#s-sub').textContent = fmt(sub); $('#s-disc').textContent = disc ? '−' + fmt(disc) : '0đ';
    $('#s-ship').textContent = ship ? fmt(ship) : 'Miễn phí'; $('#s-total').textContent = fmt(sub - disc + ship);
    updateBadge();
  };
  body.onclick = e => {
    const tr = e.target.closest('tr'); if (!tr) return; const id = +tr.dataset.id;
    if (e.target.matches('[data-rm]')) { Cart.remove(id); draw(); toast('Đã xóa sản phẩm'); }
    const d = e.target.dataset.d; if (d) { Cart.setQty(id, Cart.get().find(i => i.id === id).qty + +d); draw(); }
  };
  body.onchange = e => { if (e.target.tagName === 'INPUT') { Cart.setQty(+e.target.closest('tr').dataset.id, parseInt(e.target.value) || 1); draw(); } };
  $('#clear-cart').onclick = () => { Cart.clear(); draw(); };
  $('#coupon-form').onsubmit = e => {
    e.preventDefault(); const c = e.target.code.value.trim().toUpperCase();
    if (COUPONS[c]) { try { localStorage.setItem('moc_coupon', c); } catch (x) {} toast(`Áp dụng mã ${c}: giảm ${COUPONS[c] * 100}%`); } else toast('Mã giảm giá không hợp lệ', 'err');
    draw();
  };
  draw();
}

/* ===== Thanh toán ===== */
function initCheckout() {
  const lines = Cart.lines();
  const sub = Cart.subtotal(); const disc = Math.round(sub * discountRate()); const ship = shipFee(sub); const total = sub - disc + ship;
  $('#co-items').innerHTML = lines.length ? lines.map(l => `<li><span>${l.p.name} × ${l.qty}</span><b>${fmt(l.p.price * l.qty)}</b></li>`).join('') : '<li>Giỏ hàng đang trống. <a href="shop-grid.html">Mua sắm ngay</a></li>';
  $('#co-sub').textContent = fmt(sub); $('#co-disc').textContent = disc ? '−' + fmt(disc) : '0đ'; $('#co-ship').textContent = ship ? fmt(ship) : 'Miễn phí'; $('#co-total').textContent = fmt(total);
  const rules = { fullname: v => v.trim().length >= 3 || 'Họ tên tối thiểu 3 ký tự', phone: v => /^0\d{9}$/.test(v.trim()) || 'Số điện thoại gồm 10 số, bắt đầu bằng 0',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Email không hợp lệ', city: v => !!v || 'Vui lòng chọn tỉnh/thành', address: v => v.trim().length >= 8 || 'Địa chỉ quá ngắn' };
  const form = $('#co-form');
  form.onsubmit = e => {
    e.preventDefault(); let ok = true;
    Object.keys(rules).forEach(k => { const el = form.elements[k]; const r = rules[k](el.value); const m = el.parentElement.querySelector('.err');
      if (r !== true) { ok = false; m.textContent = r; el.classList.add('bad'); } else { m.textContent = ''; el.classList.remove('bad'); } });
    if (!lines.length) { toast('Giỏ hàng đang trống', 'err'); return; }
    if (!ok) { toast('Vui lòng kiểm tra lại thông tin', 'err'); return; }
    const code = 'MOC' + Date.now().toString().slice(-6);
    $('#order-code').textContent = code; $('#order-total').textContent = fmt(total); $('#order-modal').classList.add('show');
    Cart.clear(); try { localStorage.removeItem('moc_coupon'); } catch (x) {}
  };
}

/* ===== Blog ===== */
function initBlog() {
  const cats = [...new Set(POSTS.map(p => p.cat))]; let cur = 'all', q = '';
  $('#blog-cats').innerHTML = `<a href="#" data-c="all">Tất cả</a>` + cats.map(c => `<a href="#" data-c="${c}">${c}</a>`).join('');
  $('#blog-recent').innerHTML = POSTS.slice(0, 3).map(b => `<a class="mini" href="blog-details.html?id=${b.id}"><img src="${b.img}" alt=""><div><h4>${b.title}</h4><small>${b.date}</small></div></a>`).join('');
  const draw = () => {
    const l = POSTS.filter(b => (cur === 'all' || b.cat === cur) && (!q || b.title.toLowerCase().includes(q)));
    $('#blog-grid').innerHTML = l.length ? l.map(blogCard).join('') : '<p class="empty">Không có bài viết phù hợp.</p>';
    $$('#blog-cats a').forEach(a => a.classList.toggle('active', a.dataset.c === cur));
  };
  $('#blog-cats').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); cur = a.dataset.c; draw(); };
  $('#blog-search').onsubmit = e => { e.preventDefault(); q = e.target.q.value.trim().toLowerCase(); draw(); };
  draw();
}
function initBlogDetails() {
  const b = POSTS.find(x => x.id === +qs('id')) || POSTS[0];
  document.title = b.title + ' – Mộc Handmade';
  $('#b-title').textContent = b.title; $('#b-meta').textContent = `📅 ${b.date} · ${b.cat}`;
  $('#b-img').src = b.img; $('#b-body').innerHTML = `<p class="lead">${b.summary}</p>` + b.body.map(t => `<p>${t}</p>`).join('');
  $('#b-related').innerHTML = POSTS.filter(x => x.id !== b.id).slice(0, 3).map(blogCard).join('');
  const comments = [['Lan Phương', 'Bài viết hữu ích quá, cảm ơn shop!']];
  const dr = () => $('#cmt-list').innerHTML = comments.map(c => `<div class="review"><b>${c[0]}</b><p>${c[1]}</p></div>`).join('');
  dr();
  $('#cmt-form').onsubmit = e => { e.preventDefault(); const f = e.target; if (!f.name.value.trim() || f.text.value.trim().length < 5) { toast('Nhập tên và bình luận (ít nhất 5 ký tự)', 'err'); return; }
    comments.unshift([f.name.value.trim(), f.text.value.trim()]); dr(); f.reset(); toast('Đã gửi bình luận'); };
}

/* ===== Liên hệ ===== */
function initContact() {
  $('#ct-form').onsubmit = e => {
    e.preventDefault(); const f = e.target;
    if (f.name.value.trim().length < 3) return toast('Vui lòng nhập họ tên', 'err');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value)) return toast('Email không hợp lệ', 'err');
    if (f.message.value.trim().length < 10) return toast('Nội dung tối thiểu 10 ký tự', 'err');
    toast('Đã gửi tin nhắn! Shop sẽ phản hồi trong 24 giờ.'); f.reset();
  };
}
