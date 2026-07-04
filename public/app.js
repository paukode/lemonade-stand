'use strict';

const PRICE_CENTS = 250;

const cups = document.getElementById('cups');
const addBtn = document.getElementById('add-btn');
const orderList = document.getElementById('order-list');
const total = document.getElementById('total');
const coupon = document.getElementById('coupon');
const applyBtn = document.getElementById('apply-coupon');
const couponMsg = document.getElementById('coupon-msg');

let sumCents = 0;
let discount = 0;

function renderTotal() {
  const cents = Math.round(sumCents * (1 - discount));
  total.textContent = 'Total: $' + (cents / 100).toFixed(2);
}

addBtn.addEventListener('click', () => {
  const n = Number(cups.value) || 0;
  if (n <= 0) return;
  sumCents += n * PRICE_CENTS;
  const li = document.createElement('li');
  li.textContent = n + ' cup(s) of classic lemonade';
  orderList.appendChild(li);
  renderTotal();
});

applyBtn.addEventListener('click', () => {
  if (coupon.value.trim().toUpperCase() === 'LEMON10') {
    discount = 0.1;
    couponMsg.textContent = 'Coupon applied: 10% off.';
  } else {
    discount = 0;
    couponMsg.textContent = 'Invalid coupon code.';
  }
  renderTotal();
});

async function loadMenu() {
  const menuList = document.getElementById('menu-list');
  try {
    const res = await fetch('/api/menu');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    menuList.replaceChildren();
    for (const item of data.items) {
      const li = document.createElement('li');
      li.textContent = item.name + ' · ' + item.label;
      menuList.appendChild(li);
    }
  } catch (err) {
    const li = document.createElement('li');
    li.className = 'menu-error';
    li.textContent = 'Menu unavailable right now.';
    menuList.replaceChildren(li);
  }
}

loadMenu();
