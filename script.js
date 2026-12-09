document.getElementById("printButton")?.addEventListener("click", () => window.print());

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const toast = document.getElementById("toast");
let toastTimer = null;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

const copyBtn = document.getElementById("copyEmailButton");
let copyResetTimer = null;
copyBtn?.addEventListener("click", async () => {
  const email = "fahrezakautsar9@gmail.com";
  let copied = false;
  try {
    await navigator.clipboard.writeText(email);
    copied = true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand("copy");
      ta.remove();
    } catch {
      copied = false;
    }
  }
  copyBtn.textContent = copied ? "Copied ✓" : email;
  clearTimeout(copyResetTimer);
  copyResetTimer = setTimeout(() => {
    copyBtn.textContent = "Copy Email";
  }, 2200);
  showToast(copied ? "Email copied: " + email : email);
});

/* Workspace navigation 2026-12-07 */

const mainNav=document.querySelector('.nav nav');
mainNav.id='portfolio-navigation';
const menu=document.createElement('button');menu.type='button';menu.className='nav-toggle';menu.textContent='Menu';menu.setAttribute('aria-controls',mainNav.id);menu.setAttribute('aria-expanded','false');mainNav.before(menu);
menu.onclick=()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);mainNav.classList.toggle('mobile-open',open);};
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');mainNav.classList.remove('mobile-open');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mainNav.classList.contains('mobile-open')){menu.click();menu.focus();}});
const skip=document.createElement('a');skip.href='#top';skip.textContent='Skip to content';skip.className='skip-link';document.body.prepend(skip);
const sections=[...mainNav.querySelectorAll('a')].map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
// Separate observers work in all evergreen browsers.
const sectionObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){mainNav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}},{rootMargin:'-15% 0px -55% 0px'});sections.forEach(s=>sectionObserver.observe(s));\n