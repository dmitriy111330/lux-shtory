document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('[data-product]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    alert('Заказ оформлен: ' + btn.getAttribute('data-product'));
  });
});