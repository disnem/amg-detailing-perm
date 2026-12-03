'use strict';
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Открыть меню');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('is-open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
window.matchMedia('(min-width:961px)').addEventListener('change',closeMenu);
document.querySelectorAll('[data-body-filter]').forEach(button=>button.addEventListener('click',()=>{const body=button.dataset.bodyFilter;document.querySelectorAll('[data-body-filter]').forEach(other=>{const selected=other===button;other.classList.toggle('active',selected);other.setAttribute('aria-pressed',String(selected));});document.querySelectorAll('table [data-body]').forEach(cell=>{cell.hidden=body!=='all'&&cell.dataset.body!==body;});}));
const search=document.querySelector('#price-search');
const normalize=value=>value.normalize('NFC').toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
function filterPrices(){const query=normalize(search.value);let matches=0;document.querySelectorAll('.searchable').forEach(row=>{const visible=!query||normalize(row.dataset.search).includes(query);row.hidden=!visible;if(visible)matches++;});document.querySelector('.wash-prices').hidden=![...document.querySelectorAll('tbody .searchable')].some(row=>!row.hidden);document.querySelector('.additional-prices').hidden=![...document.querySelectorAll('.price-list .searchable')].some(row=>!row.hidden);document.querySelector('#no-results').hidden=matches>0;}
search.addEventListener('input',filterPrices);document.querySelector('#reset-search').addEventListener('click',()=>{search.value='';filterPrices();search.focus();});
const dialog=document.querySelector('#photo-dialog');
const largeImage=document.querySelector('#large-photo');
const galleryButtons=[...document.querySelectorAll('[data-photo]')];
const photos=galleryButtons.map(button=>({src:button.querySelector('img').getAttribute('src'),caption:button.querySelector('img').alt}));
let currentPhoto=0;let opener=null;
function showPhoto(index){currentPhoto=(index+photos.length)%photos.length;largeImage.src=photos[currentPhoto].src;largeImage.alt=photos[currentPhoto].caption;document.querySelector('#photo-caption').textContent=photos[currentPhoto].caption;document.querySelector('#photo-counter').textContent=`${currentPhoto+1} / ${photos.length}`;}
galleryButtons.forEach(button=>button.addEventListener('click',()=>{opener=button;showPhoto(Number(button.dataset.photo));dialog.showModal();document.body.classList.add('modal-open');}));
document.querySelector('#close-photo').addEventListener('click',()=>dialog.close());document.querySelector('#previous-photo').addEventListener('click',()=>showPhoto(currentPhoto-1));document.querySelector('#next-photo').addEventListener('click',()=>showPhoto(currentPhoto+1));
dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight')showPhoto(currentPhoto+1);if(event.key==='ArrowLeft')showPhoto(currentPhoto-1);});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(opener)opener.focus();});
dialog.addEventListener('click',event=>{if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();}});
