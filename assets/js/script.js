'use strict';
// Sabor & Alma - Interacciones y accesibilidad

// NAVBAR sticky color on scroll + mobile toggle
(function(){
  const header = document.querySelector('.header');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  function onScroll(){
    if(window.scrollY > 12){ header.classList.add('scrolled'); }
    else{ header.classList.remove('scrolled'); }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  toggle?.addEventListener('click', ()=>{
    const opened = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
  });

  links?.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
    if(links.classList.contains('open')){
      links.classList.remove('open');
      toggle?.setAttribute('aria-expanded','false');
    }
  }));
})();

// IntersectionObserver for scroll animations
(function(){
  const observer = new IntersectionObserver((entries)=>{
    for(const e of entries){
      if(e.isIntersecting){ e.target.classList.add('in-view'); observer.unobserve(e.target); }
    }
  }, { threshold: 0.2 });

  document.querySelectorAll('.animate').forEach(el=>observer.observe(el));
})();

// Back-to-top button
(function(){
  const btn = document.querySelector('.back-to-top');
  function toggle(){ btn?.classList.toggle('show', window.scrollY > 320); }
  window.addEventListener('scroll', toggle, {passive:true});
  toggle();
  btn?.addEventListener('click', ()=>window.scrollTo({top:0, behavior:'smooth'}));
})();

// Year in footer
(function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear().toString();
})();

// Form validation (real-time)
(function(){
  const form = document.getElementById('reserva-form');
  if(!form) return;

  const fields = Array.from(form.querySelectorAll('input[required], textarea[required]'));
  const statusEl = form.querySelector('.form-status');

  const rules = {
    nombre: v => v.trim().length >= 2 || 'Introduce tu nombre (mín. 2 caracteres).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Introduce un email válido.',
    telefono: v => /^[0-9\s+()-]{6,}$/.test(v) || 'Introduce un teléfono válido.',
    fecha: v => !!v || 'Selecciona una fecha.',
    hora: v => !!v || 'Selecciona una hora.',
    personas: v => (+v >= 1 && +v <= 20) || 'El número de personas debe estar entre 1 y 20.'
  };

  function validateField(input){
    const id = input.id;
    const value = input.value;
    const errorEl = input.parentElement.querySelector('.error');
    const rule = rules[id];
    let valid = true, msg = '';
    if(rule){
      const res = rule(value);
      valid = res === true;
      msg = valid ? '' : res;
    } else if(input.required) {
      valid = !!value;
      msg = valid ? '' : 'Campo requerido.';
    }
    if(errorEl){ errorEl.textContent = msg; }
    input.setAttribute('aria-invalid', String(!valid));
    return valid;
  }

  fields.forEach(i=>{
    i.addEventListener('input', ()=> validateField(i));
    i.addEventListener('blur', ()=> validateField(i));
  });

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    statusEl.textContent = '';

    const allValid = fields.every(validateField);
    if(!allValid){
      statusEl.textContent = 'Por favor, corrige los errores.';
      return;
    }

    // EmailJS integration example
    try{
      await loadEmailJS();
      emailjs.init('PUBLIC_KEY_AQUI'); // Reemplaza con tu Public Key
      const serviceID = 'service_xxxxxx'; // Reemplaza
      const templateID = 'template_xxxxxx'; // Reemplaza

      const res = await emailjs.sendForm(serviceID, templateID, form);
      if(res.status === 200){
        statusEl.textContent = 'Reserva enviada. Te contactaremos pronto.';
        statusEl.style.color = '#2f8f5b';
        form.reset();
      } else {
        throw new Error('Fallo al enviar.');
      }
    } catch(err){
      console.error(err);
      statusEl.textContent = 'No se pudo enviar la reserva. Intenta de nuevo más tarde.';
      statusEl.style.color = '#b53838';
    }
  });

  function loadEmailJS(){
    return new Promise((resolve, reject)=>{
      if(window.emailjs){ resolve(); return; }
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
      s.async = true;
      s.onload = ()=> resolve();
      s.onerror = ()=> reject(new Error('No se pudo cargar EmailJS'));
      document.head.appendChild(s);
    });
  }
})();
