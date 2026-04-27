// ========== CUSTOM CURSOR (skipped on touch devices) ==========
(function() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  if (!cursor || !cursorRing) return;
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animCursor() {
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
  document.querySelectorAll('a, button, .skill-card, .project-card, .ach-card, .service-card, .testimonial-card, .social-link').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      cursor.style.background = 'var(--purple)';
      cursorRing.style.width = '50px';
      cursorRing.style.height = '50px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '12px';
      cursor.style.height = '12px';
      cursor.style.background = 'var(--cyan)';
      cursorRing.style.width = '36px';
      cursorRing.style.height = '36px';
    });
  });
})();

// ========== THREE.JS PARTICLES (skipped on small screens & reduced motion) ==========
window.addEventListener('load', function() {
  if (typeof THREE === 'undefined') return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmall = window.innerWidth < 768;
  if (reduceMotion || isSmall) {
    const c = document.getElementById('hero-canvas');
    if (c) c.style.display = 'none';
    return;
  }

  const canvas = document.getElementById('hero-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  const count = 2500;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    const r = Math.random();
    if (r < 0.5) { colors[i*3]=0; colors[i*3+1]=0.9; colors[i*3+2]=1; }
    else { colors[i*3]=0.48; colors[i*3+1]=0.18; colors[i*3+2]=1; }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, opacity: 0.7 });
  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  const lineGeo = new THREE.BufferGeometry();
  const linePos = [];
  for (let i = 0; i < 60; i++) {
    const x = (Math.random() - 0.5) * 20;
    const y = (Math.random() - 0.5) * 20;
    const z = (Math.random() - 0.5) * 10;
    linePos.push(x, y, z, x + (Math.random()-0.5)*3, y + (Math.random()-0.5)*3, z + (Math.random()-0.5)*2);
  }
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
  const lineMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.08 });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(lines);

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.003;
    particles.rotation.y = t * 0.1 + mouseX * 0.2;
    particles.rotation.x = t * 0.05 + mouseY * 0.1;
    lines.rotation.y = t * 0.05 + mouseX * 0.1;
    mat.opacity = 0.5 + Math.sin(t) * 0.2;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    canvas.style.opacity = Math.max(0, 1 - scrollY / vh);
  });
});

// ========== SCROLL REVEAL ==========
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

const tlItems = document.querySelectorAll('.tl-item');
const tlObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.2 });
tlItems.forEach(el => tlObs.observe(el));

// ========== GLITCH TYPEWRITER (skipped on reduced motion) ==========
(function() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const heroName = document.querySelector('.hero-name .line1');
  if (!heroName) return;
  const text = heroName.textContent;
  let idx = 0;
  heroName.textContent = '';
  setTimeout(() => {
    const interval = setInterval(() => {
      heroName.textContent += text[idx];
      idx++;
      if (idx >= text.length) clearInterval(interval);
    }, 80);
  }, 600);
})();

// ========== INTL TEL INPUT INITIALIZATION ==========
const phoneInputField = document.querySelector("#phoneInput");
let iti = null;
if (phoneInputField) {
  iti = window.intlTelInput(phoneInputField, {
    initialCountry: "bd", // Default to Bangladesh
    showSelectedDialCode: true,
    utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@23.0.4/build/js/utils.js",
  });
}

// ========== CONTACT FORM (Telegram API + WhatsApp Optional) ==========
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> SENDING...';
    btn.disabled = true;

    const data = new FormData(form);
    const name = data.get('name');
    const email = data.get('email');
    const subject = data.get('subject');
    const message = data.get('message');
    
    // Extract formatted phone number from intl-tel-input
    const fullPhone = iti ? iti.getNumber() : data.get('phone');

    // Telegram API Config
    const BOT_TOKEN = '8608656933:AAEbh09HAg7DeL-L2kXDo9qPIwng69Yk1vo';
    const CHAT_ID = '6486407613';
    const telegramMessage = `🚀 *New Portfolio Contact*\n\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n📱 *Phone:* ${fullPhone}\n📌 *Subject:* ${subject}\n\n💬 *Message:*\n${message}`;
    
    const telegramUrl = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    try {
      const response = await fetch(telegramUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: telegramMessage,
          parse_mode: 'Markdown'
        })
      });

      if (response.ok) {
        // Form submitted successfully to Telegram
        form.reset();
        
        // Show success and optional WhatsApp button
        const whatsappPhone = '8801604337358';
        const waMessage = encodeURIComponent(`Hi Shahriyar, I just sent you a message from your portfolio regarding: ${subject}`);
        const waUrl = `https://wa.me/${whatsappPhone}?text=${waMessage}`;
        
        status.innerHTML = `
          <div style="margin-bottom:15px; color:var(--green);"><i class="fa-solid fa-circle-check"></i> Message sent successfully!</div>
          <a href="${waUrl}" target="_blank" style="display:inline-flex; align-items:center; justify-content:center; gap:10px; background:#25D366; color:#000; padding:12px 24px; border-radius:30px; text-decoration:none; font-family:var(--orbitron); font-size:0.85rem; font-weight:700; transition:all 0.3s ease; box-shadow:0 0 20px rgba(37,211,102,0.3); width:100%; max-width:300px; margin:0 auto;">
            <i class="fa-brands fa-whatsapp" style="font-size:1.2rem;"></i> CONTINUE ON WHATSAPP
          </a>
        `;
        status.className = 'form-status success';
        
      } else {
        throw new Error('Telegram API Error');
      }
    } catch (error) {
      status.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Error sending message. Please try WhatsApp directly.';
      status.className = 'form-status error';
    } finally {
      btn.innerHTML = originalText;
      btn.disabled = false;
    }
  });
}

// ========== NAVBAR SCROLL ==========
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(3,8,16,0.97)';
    nav.style.borderBottomColor = 'rgba(0,229,255,0.25)';
  } else {
    nav.style.background = 'rgba(3,8,16,0.85)';
    nav.style.borderBottomColor = 'rgba(0,229,255,0.15)';
  }
});

// ========== MOBILE NAV TOGGLE ==========
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = navToggle.querySelector('i');
    if (icon) icon.className = navLinks.classList.contains('open') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = navToggle.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-bars';
  }));
}

// ========== SMOOTH ANCHOR SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ========== TESTIMONIALS SWIPER ==========
const swiper = new Swiper('.testimonials-swiper', {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  grabCursor: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1200: {
      slidesPerView: 3,
    }
  }
});
