'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if(event.key === 'Escape') closeMenu(); });
document.getElementById('year').textContent = new Date().getFullYear();
const filters = document.querySelector('.filters');
const filterButtons = Array.from(document.querySelectorAll('.filter'));
const projects = Array.from(document.querySelectorAll('.project-card'));
filters.hidden = false;
filterButtons.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filterButtons.forEach(item => { const selected = item === button; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); });
  let count = 0;
  projects.forEach(project => { const matches = category === 'all' || project.dataset.category.split(' ').includes(category); project.hidden = !matches; if(matches) count++; });
  document.getElementById('filter-status').textContent = count + (count === 1 ? ' project displayed' : ' projects displayed');
}));
const photo = document.getElementById('profile-photo');
const portraitFallback = document.querySelector('.portrait-placeholder');
function showPhoto(){ photo.hidden = false; portraitFallback.hidden = true; }
function showPortraitFallback(){ photo.hidden = true; portraitFallback.hidden = false; }
photo.addEventListener('load', showPhoto);
photo.addEventListener('error', showPortraitFallback);
if(photo.complete) { if(photo.naturalWidth) showPhoto(); else showPortraitFallback(); }
