document.getElementById('year').textContent=new Date().getFullYear();
const filters=[...document.querySelectorAll('.filter-button')];
const cards=[...document.querySelectorAll('.product-card')];
const count=document.getElementById('filter-count');
filters.forEach(button=>button.addEventListener('click',()=>{const value=button.dataset.filter;filters.forEach(item=>{const active=item===button;item.classList.toggle('is-active',active);item.setAttribute('aria-pressed',String(active))});let visible=0;cards.forEach(card=>{const show=value==='all'||card.dataset.category===value;card.hidden=!show;if(show)visible++});count.textContent=`${String(visible).padStart(2,'0')} ${visible===1?'referência':'referências'}`}));
document.querySelectorAll('.product-cta').forEach(button=>button.addEventListener('click',()=>{const name=button.dataset.product;const message=`Oi, Janne! Vi a ${name} na vitrine da Artes Da Baiana e queria saber quais opções estão disponíveis.`;window.open(`https://wa.me/5584987437787?text=${encodeURIComponent(message)}`,'_blank','noopener')}));
