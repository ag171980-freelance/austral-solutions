(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const MAIL = 'info@australsolutions.com.ar';

  /* ---------- Movimiento: carga, nieve y aparición al bajar ---------- */
  const raiz = document.documentElement;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
  const hero = $('.hero');

  // Nieve: cae durante la carga y sigue sobre el inicio. Se frena si no se ve.
  function nevar() {
    const lienzo = document.createElement('canvas');
    lienzo.className = 'nieve';
    lienzo.setAttribute('aria-hidden', 'true');
    hero.append(lienzo);
    const c = lienzo.getContext('2d');
    if (!c) return;
    let ancho = 0;
    let alto = 0;
    let copos = [];
    let visible = true;
    let cuadro = 0;
    let antes = 0;
    const copo = (y) => {
      const z = Math.random(); // cercanía: los de adelante son más grandes y rápidos
      return { x: Math.random() * ancho, y, r: 0.8 + z * z * 2.6, v: 22 + z * 46, a: 0.3 + z * 0.5, f: Math.random() * 6.3 };
    };
    function medir() {
      const w = lienzo.clientWidth;
      const h = lienzo.clientHeight;
      if (w === ancho && h === alto) return;
      const d = Math.min(devicePixelRatio || 1, 1.5);
      const nuevoAncho = w !== ancho;
      ancho = w;
      alto = h;
      lienzo.width = w * d;
      lienzo.height = h * d;
      c.setTransform(d, 0, 0, d, 0, 0);
      c.fillStyle = '#fff';
      if (nuevoAncho) copos = Array.from({ length: Math.min(130, Math.round(w / 13)) }, () => copo(Math.random() * h));
    }
    function pintar(t) {
      const dt = Math.min((t - antes) / 1000, 0.05);
      antes = t;
      c.clearRect(0, 0, ancho, alto);
      copos.forEach((p, i) => {
        p.y += p.v * dt;
        p.x += (Math.sin(t / 1700 + p.f) * 12 + 9) * dt;
        if (p.y > alto + 5) copos[i] = copo(-5);
        if (p.x > ancho + 5) p.x = -5;
        c.globalAlpha = p.a;
        c.beginPath();
        c.arc(p.x, p.y, p.r, 0, 6.2832);
        c.fill();
      });
      cuadro = requestAnimationFrame(pintar);
    }
    const revisarNieve = () => {
      const va = visible && !document.hidden;
      if (va && !cuadro) { antes = performance.now(); cuadro = requestAnimationFrame(pintar); }
      if (!va && cuadro) { cancelAnimationFrame(cuadro); cuadro = 0; }
    };
    new ResizeObserver(medir).observe(lienzo);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; revisarNieve(); }).observe(lienzo);
    document.addEventListener('visibilitychange', revisarNieve);
    medir();
    revisarNieve();
  }

  // Lo que aparece al bajar. Cada grupo entra escalonado.
  function prepararAparicion() {
    const grupos = ['.resuelve > h2', '.pantalla', '.casos', '.proyectos > h2', '.trabajo', '.valores h2', '.valores dl > *', '.proceso h2',
      '.proceso li', '.autor > *', '.preguntas > h2', '.lista details', '.contacto-txt > *', '#form'];
    const lista = [];
    grupos.forEach((s) => document.querySelectorAll(s).forEach((el, i) => {
      el.classList.add('ap');
      el.style.setProperty('--i', i);
      lista.push(el);
    }));
    const foto = $('.valores-foto');
    foto.classList.add('ap-foto');
    return () => {
      // El margen de arriba cuenta como visto lo que se pasó de largo al bajar rápido
      const ver = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('visto');
        if (e.target === foto.parentElement) foto.classList.add('visto');
        ver.unobserve(e.target);
      }), { threshold: 0.1, rootMargin: '99999px 0px -6% 0px' });
      lista.forEach((el) => ver.observe(el));
      ver.observe(foto.parentElement); // la foto arranca recortada: se mira su sección
    };
  }

  async function arrancar() {
    const mostrar = quieto ? null : prepararAparicion();
    if (!quieto) nevar();
    const foto = $('.hero-foto');
    const lista = Promise.all([foto.decode().catch(() => {}), document.fonts.ready]);
    // Al menos lo que tarda el dibujo; como mucho 4 segundos, aunque la conexión sea lenta.
    await Promise.all([Promise.race([lista, esperar(4000)]), esperar(quieto ? 0 : 1650)]);
    raiz.classList.add('saliendo', 'entrada');
    raiz.classList.remove('cargando');
    if (mostrar) { await esperar(450); mostrar(); }
    await esperar(quieto ? 0 : 750);
    raiz.classList.remove('saliendo');
    $('.carga').remove();
  }
  arrancar();

  /* Menú: una placa clara descansa en la sección que se ve y se desliza a la opción señalada */
  const menu = $('.nav-opcs');
  const opciones = [...menu.children];
  let senalada = null;
  let actual = null;
  function ubicar() {
    const op = senalada || actual;
    opciones.forEach((o) => o.classList.toggle('sobre', o === op));
    // Si estaba oculta aparece en su lugar; si ya se veía, se desliza.
    menu.classList.toggle('desliza', menu.classList.contains('marcado'));
    menu.classList.toggle('marcado', !!op);
    if (!op) return;
    menu.style.setProperty('--x', op.offsetLeft + 'px');
    menu.style.setProperty('--w', op.offsetWidth + 'px');
  }
  opciones.forEach((o) => {
    o.addEventListener('pointerenter', () => { senalada = o; ubicar(); });
    o.addEventListener('focus', () => { if (o.matches(':focus-visible')) { senalada = o; ubicar(); } });
    o.addEventListener('blur', () => { senalada = null; ubicar(); });
  });
  menu.addEventListener('pointerleave', () => { senalada = null; ubicar(); });
  new ResizeObserver(ubicar).observe(menu);

  // Sección actual: la que cruza el centro de la pantalla
  const secciones = ['resolvemos', 'proyectos', 'valores', 'proceso', 'sobre-mi', 'preguntas'].map((id) => document.getElementById(id));
  const enCentro = new Set();
  const centro = new IntersectionObserver((es) => {
    es.forEach((e) => enCentro[e.isIntersecting ? 'add' : 'delete'](e.target));
    const s = secciones.find((x) => enCentro.has(x));
    const id = s && (s.id === 'proceso' ? 'valores' : s.id); // los pasos son parte de "Cómo trabajamos"
    actual = opciones.find((o) => o.hash === '#' + id) || null;
    opciones.forEach((o) => (o === actual ? o.setAttribute('aria-current', 'true') : o.removeAttribute('aria-current')));
    ubicar();
  }, { rootMargin: '-50% 0px -50% 0px' });
  secciones.forEach((s) => centro.observe(s));

  /* Menú desplegable (pantallas chicas) */
  const nav = $('.nav');
  const burger = $('#burger');
  opciones.forEach((o, i) => o.style.setProperty('--i', i));
  function abrirMenu(si) {
    nav.classList.toggle('abierto', si);
    burger.setAttribute('aria-expanded', String(si));
    burger.setAttribute('aria-label', si ? 'Cerrar el menú' : 'Abrir el menú');
  }
  const abierto = () => nav.classList.contains('abierto');
  burger.addEventListener('click', () => abrirMenu(!abierto()));
  opciones.forEach((o) => o.addEventListener('click', () => abrirMenu(false)));
  document.addEventListener('click', (e) => { if (abierto() && !nav.contains(e.target)) abrirMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && abierto()) { abrirMenu(false); burger.focus(); } });
  nav.addEventListener('focusout', (e) => { if (abierto() && e.relatedTarget && !nav.contains(e.relatedTarget)) abrirMenu(false); });
  matchMedia('(min-width: 1100px)').addEventListener('change', () => abrirMenu(false));

  /* WhatsApp flotante: se esconde mientras se ve Contacto */
  new IntersectionObserver(([e]) => $('#wa').classList.toggle('oculto', e.isIntersecting), { rootMargin: '0px 0px -20% 0px' }).observe($('#contacto'));

  /* ¿Te pasa algo de esto?: al elegir un caso se muestra su imagen */
  const casos = $('.casos');
  const caso = [...casos.children];
  const pantallas = [...$('.pantalla').children];
  function elegir(n) {
    caso.forEach((c, i) => {
      c.classList.toggle('activo', i === n);
      c.querySelector('button').setAttribute('aria-pressed', String(i === n));
      pantallas[i].classList.toggle('activo', i === n);
    });
    casos.style.setProperty('--y', caso[n].offsetTop + 'px');
    casos.style.setProperty('--h', caso[n].offsetHeight + 'px');
  }
  const pasarA = (i) => { casos.classList.add('desliza'); elegir(i); };
  caso.forEach((c, i) => {
    c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pasarA(i); });
    c.querySelector('button').addEventListener('click', () => pasarA(i));
  });
  new ResizeObserver(() => elegir(caso.findIndex((c) => c.classList.contains('activo')))).observe(casos);

  /* Detalle de cada proyecto */
  document.querySelectorAll('[data-abre]').forEach((b) => b.addEventListener('click', () => {
    const d = document.getElementById(b.dataset.abre);
    d.showModal();
    d.scrollTop = 0;
  }));
  // En la galería, tocar cualquier parte de la imagen también abre el detalle
  document.querySelectorAll('.trabajo-img').forEach((t) => t.addEventListener('click', (e) => {
    if (!e.target.closest('a, button')) t.querySelector('[data-abre]').click();
  }));
  document.querySelectorAll('.detalle').forEach((d) => d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('.cerrar')) d.close(); // fondo o cruz
  }));

  /* Tema */
  const root = document.documentElement;
  const tema = $('#tema');
  tema.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  tema.addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    tema.setAttribute('aria-pressed', String(t === 'dark'));
    try { localStorage.setItem('austral-theme', t); } catch (e) { /* sin guardar */ }
  });

  /* Formulario: lo recibe contacto.php, que valida otra vez y manda el mail.
     Estas validaciones ayudan a quien escribe, no son una barrera. */
  const form = $('#form');
  const aviso = $('#aviso');
  const boton = form.querySelector('[type=submit]');
  const ESPERA_MS = 15000;
  let enviando = false;
  form.noValidate = true;

  // Saca caracteres de control e invisibles (los que se usan para disfrazar texto) y espacios de más.
  const limpiar = (v) => v.normalize('NFC')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, ' ')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const letras = (v) => (v.match(/\p{L}/gu) || []).length;

  const REGLAS = {
    nombre: (v) => {
      if (!v) return 'Escribí tu nombre.';
      if (letras(v) < 2 || /[<>{}@]|https?:/i.test(v)) return 'Escribí tu nombre solo con letras.';
      return '';
    },
    contacto: (v) => {
      if (!v) return 'Dejanos un WhatsApp o un mail para responderte.';
      if (v.includes('@')) {
        const ok = v.length <= 100 && /^[\w.%+-]+@([a-z\d]([a-z\d-]*[a-z\d])?\.)+[a-z]{2,}$/i.test(v) && !/\.\.|^\.|\.@/.test(v);
        return ok ? '' : 'Revisá el mail, por ejemplo: nombre@gmail.com';
      }
      const n = v.replace(/\D/g, '').length;
      if (!/^\+?[\d\s().-]+$/.test(v)) return 'Escribí un mail o un número de WhatsApp.';
      return n >= 10 && n <= 15 ? '' : 'Revisá el número: ponelo con código de área, por ejemplo 11 5555 4444.';
    },
    mensaje: (v) => {
      if (!v) return 'Contanos algo de tu negocio o de lo que necesitás.';
      return letras(v) >= 10 ? '' : 'Contanos un poco más, así podemos ayudarte.';
    },
  };
  const campos = Object.keys(REGLAS);
  function revisar(nombre) {
    const el = form.elements[nombre];
    const msg = REGLAS[nombre](limpiar(el.value));
    el.setAttribute('aria-invalid', String(!!msg));
    document.getElementById(el.getAttribute('aria-describedby')).textContent = msg;
    return !msg;
  }
  campos.forEach((n) => {
    const el = form.elements[n];
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') revisar(n); });
    el.addEventListener('blur', () => { if (el.value.trim()) revisar(n); });
  });

  // Notificación: verde si se envió, roja si no. La verde se va sola; la roja queda hasta cerrarla o reintentar.
  const TOAST_MS = 10000;
  let relojToast = 0;
  const cerrarToast = () => { clearTimeout(relojToast); aviso.hidden = true; };
  const contarToast = () => {
    clearTimeout(relojToast);
    if (aviso.classList.contains('ok')) relojToast = setTimeout(cerrarToast, TOAST_MS);
  };
  aviso.querySelector('button').addEventListener('click', cerrarToast);
  aviso.addEventListener('pointerenter', () => clearTimeout(relojToast));
  aviso.addEventListener('pointerleave', contarToast);

  function avisar(ok, titulo, texto, conMail) {
    const p = aviso.querySelector('.toast-texto');
    aviso.querySelector('.toast-titulo').textContent = titulo;
    p.textContent = texto; // textContent: nunca se interpreta como HTML
    if (conMail) {
      const v = (n) => limpiar(form.elements[n].value);
      const cuerpo = `${v('mensaje')}\n\n${v('nombre')}\n${v('contacto')}\nBusca: ${v('busca')}`;
      const a = document.createElement('a');
      a.href = `mailto:${MAIL}?subject=${encodeURIComponent('Consulta desde la web')}&body=${encodeURIComponent(cuerpo)}`;
      a.textContent = 'mandalo por mail';
      p.append(' Probá de nuevo o ', a, '.');
    }
    aviso.classList.toggle('ok', ok);
    aviso.classList.toggle('mal', !ok);
    aviso.hidden = false;
    contarToast();
  }

  // Pase contra robots: contacto.php lo firma con la hora y no acepta envíos antes de 3 segundos
  let pase = null;
  async function pedirPase(signal) {
    const r = await fetch(`${form.action}?pase`, { cache: 'no-store', signal });
    if (!r.ok) throw new Error(r.status);
    pase = { valor: (await r.json()).pase, hora: Date.now() };
    return pase;
  }
  form.addEventListener('focusin', () => { pedirPase().catch(() => { /* se pide de nuevo al enviar */ }); }, { once: true });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (enviando) return;
    const malos = campos.filter((n) => !revisar(n));
    if (malos.length) { form.elements[malos[0]].focus(); return; }

    const datos = new URLSearchParams();
    new FormData(form).forEach((v, k) => datos.append(k, limpiar(String(v))));
    cerrarToast();
    enviando = true;
    let rechazado = true; // seguro que no se envió: todavía no salió o el servidor contestó que no
    boton.disabled = true;
    boton.textContent = 'Enviando...';
    const corte = new AbortController();
    const reloj = setTimeout(() => corte.abort(), ESPERA_MS);
    try {
      const mandar = async () => {
        const p = pase && Date.now() - pase.hora < 3600000 ? pase : await pedirPase(corte.signal);
        await esperar(Math.max(0, p.hora + 3500 - Date.now()));
        datos.set('pase', p.valor);
        rechazado = false;
        const resp = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
          body: datos.toString(),
          signal: corte.signal,
        });
        rechazado = !resp.ok;
        return resp;
      };
      let r = await mandar();
      if (r.status === 403) { pase = null; r = await mandar(); } // pase rechazado: se prueba una vez con otro
      const res = await r.json(); // si no es JSON, contestó otra cosa y no se da por enviado
      if (r.status === 422 || r.status === 429) { avisar(false, 'El mensaje no se envió', res.mensaje); return; }
      if (!r.ok || !res.ok) throw new Error(r.status);
      form.reset();
      campos.forEach((n) => form.elements[n].removeAttribute('aria-invalid'));
      avisar(true, 'Mensaje enviado', 'Lo recibimos. Gracias por escribirnos.');
    } catch (e) {
      avisar(false, rechazado ? 'El mensaje no se envió' : 'No pudimos confirmar el envío', 'Tus datos siguen en el formulario.', true);
    } finally {
      clearTimeout(reloj);
      enviando = false;
      boton.disabled = false;
      boton.textContent = 'Enviar mensaje';
    }
  });
})();
