const wa = text => `https://wa.me/${SHG.whatsapp}?text=${encodeURIComponent(text)}`;

// الأزرار بتظهر بس لما بياناتها تتكتب في config.js
document.querySelectorAll('.wa').forEach(a => {
  if (SHG.whatsapp) a.href = wa(a.dataset.msg); else a.hidden = true;
});
[['call', SHG.phone && `tel:${SHG.phone}`], ['fb', SHG.facebook], ['ig', SHG.instagram]].forEach(([id, url]) => {
  const a = document.getElementById(id);
  if (url) a.href = url; else a.hidden = true;
});

const form = document.getElementById('orderForm');
if (SHG.whatsapp) {
  form.hidden = false;
  document.getElementById('orderSoon').hidden = true;
}
document.querySelectorAll('[data-weight]').forEach(a =>
  a.onclick = () => form.elements.weight.value = a.dataset.weight);

form.onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  location.href = wa(`طلب جديد من الموقع\nالاسم: ${d.name}\nالموبايل: ${d.phone}\nالعنوان: ${d.address}\nالعبوة: ${d.weight}\nالعدد: ${d.qty}`);
};
