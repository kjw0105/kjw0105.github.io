'use strict';

const menu = document.querySelector('.nav-links');
const toggle = document.querySelector('.nav-toggle');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  menu.classList.toggle('is-open', open);
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-inner')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});
matchMedia('(min-width: 801px)').addEventListener('change', () => setMenu(false));

const sectionLinks = [...menu.querySelectorAll('a[href^="/#"]')];
const sections = [...document.querySelectorAll('.home-page main > section')];
function updateNavigation() {
  const threshold = innerHeight * 0.34;
  const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
  const current = atBottom ? 'contact' : sections.filter(s => s.getBoundingClientRect().top < threshold).pop()?.id;
  sectionLinks.forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
if (sections.length) {
  addEventListener('scroll', updateNavigation, {passive:true});
  addEventListener('resize', updateNavigation);
  updateNavigation();
} else {
  const path = location.pathname;
  const target = path.startsWith('/projects/') ? '/#projects' : path.startsWith('/activities/') ? '/activities/' :
    path.startsWith('/experience/') ? '/#experience' : path.startsWith('/contact/') ? '/#contact' : '/#about';
  menu.querySelector('a[href="' + target + '"]')?.setAttribute('aria-current','page');
}

// All experiences stay readable when scripts are disabled.
document.querySelectorAll('[data-experience]').forEach(root => {
  const tabs = root.querySelector('.chooser');
  const buttons = [...tabs.querySelectorAll('button')];
  const vertical = matchMedia('(min-width: 801px)');
  tabs.setAttribute('role', 'tablist');
  const orient = () => tabs.setAttribute('aria-orientation', vertical.matches ? 'vertical' : 'horizontal');
  orient();
  vertical.addEventListener('change', orient);
  const panels = buttons.map(btn => document.getElementById(btn.getAttribute('aria-controls')));
  function select(index, focus) {
    buttons.forEach((btn, i) => {
      const active = i === index;
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (focus) {
      buttons[index].focus({preventScroll: true});
      if (!vertical.matches) {
        const delta = buttons[index].getBoundingClientRect().left - tabs.getBoundingClientRect().left;
        tabs.scrollLeft += delta - (tabs.clientWidth - buttons[index].offsetWidth) / 2;
      }
    }
  }
  buttons.forEach((btn, i) => {
    btn.setAttribute('role','tab');
    panels[i].setAttribute('role','tabpanel');
    panels[i].setAttribute('aria-labelledby',btn.id);
    panels[i].tabIndex = 0;
    btn.addEventListener('click', () => select(i,true));
    btn.addEventListener('keydown', event => {
      const count = buttons.length;
      const keys = vertical.matches ? ['ArrowUp','ArrowDown'] : ['ArrowLeft','ArrowRight'];
      const map = {Home: 0, End: count - 1, [keys[0]]:(i+count-1)%count, [keys[1]]:(i+1)%count};
      if (Object.hasOwn(map,event.key)) {
        event.preventDefault();
        select(map[event.key],true);
      }
    });
  });
  select(0,false);
  tabs.hidden = false;
});

// Decorative, static line art only. The research figures on the case pages use the original data.
function drawCover(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height) return;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.scale(ratio * width/360, ratio * height/152);
  ctx.lineWidth = 1.1;
  const kind = Number(canvas.dataset.drawing);
  const colors = ['7,115,92','78,80,184','21,97,165'];
  function path(n,point,alpha) {
    ctx.beginPath();
    for(let i=0; i<=n; i++) {
      const [x,y] = point(i/n);
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.strokeStyle = 'rgba('+colors[kind]+','+alpha+')';
    ctx.stroke();
  }
  if (kind===0) {
    for(let k=0;k<26;k++){
      path(130,t=>{
        const x=146+t*225;
        const ridge = 100*Math.exp(-(((x-298-k*1.5)/43)**2)) + 31*Math.exp(-(((x-238+k)/21)**2));
        return [x,137+k*2.5-ridge*(1-k/38)+6*Math.sin(x/13+k/5)];
      },.22+.016*k);
    }
    ctx.beginPath();ctx.arc(298,32,5.2,0,Math.PI*2);ctx.fillStyle='#007b60';ctx.fill();
  } else if(kind===1) {
    for(let i=0;i<74;i++) {
      const x=182+i*2.55;
      const height=(7 + 48*Math.pow(Math.sin((x-175)*0.039),6) + 16*Math.pow(Math.sin(x/7),2))*Math.min(1,i/38);
      path(1,t=>[x,87+height*(2*t-1)],.22+.5*i/74);
    }
  } else {
    for(let k=0;k<29;k++) path(120,t=>{
      const x=167+t*202;
      return [x,114+1.85*k+Math.sin(t*6+k/13)*34-65*t];
    },.15+.015*k);
  }
}
document.querySelectorAll('[data-drawing]').forEach(canvas=>{
  drawCover(canvas);
  if ('ResizeObserver' in window) new ResizeObserver(() => drawCover(canvas)).observe(canvas);
});
