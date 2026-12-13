const GYAN360_CONFIG = window.GYAN360_CONFIG || {};
const langToggle = document.getElementById('langToggle');
let currentLang = 'en';
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.body.classList.toggle('hindi', lang === 'hi');
  document.querySelectorAll('[data-en][data-hi]').forEach(el => {
    const value = el.dataset[lang];
    if (value !== undefined) el.innerHTML = value;
  });
  langToggle.textContent = lang === 'en' ? 'हिंदी' : 'English';
}
langToggle.addEventListener('click', () => setLanguage(currentLang === 'en' ? 'hi' : 'en'));
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('demoForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const email = GYAN360_CONFIG.contactEmail || '';
  const subject = encodeURIComponent('Gyan 360 Demo Request - ' + data.get('name'));
  const body = encodeURIComponent(
    'Name: ' + data.get('name') + '\\nPhone: ' + data.get('phone') +
    '\\nBusiness: ' + data.get('business') + '\\nRequirement: ' + (data.get('message') || 'Not specified')
  );
  if (!email || email.includes('YOUR_')) {
    alert('Please add your business email in config.js before publishing this form. / कृपया publish करने से पहले config.js में अपना बिज़नेस ईमेल जोड़ें।');
    return;
  }
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});
