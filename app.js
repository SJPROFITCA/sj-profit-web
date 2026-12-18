/* ==========================================================================
   SJ PROFIT, C.A. — Lógica interactiva Front-End (Vanilla JS limpio)
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Header con estado de scroll, Barra de Progreso y Menú Móvil */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const menuChevron = document.getElementById('menu-chevron');

  function updateHeaderScroll() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    if (progressBar) {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
  }

  function setMobileMenu(open) {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', open);
      iconClose.classList.toggle('hidden', !open);
    }
    if (menuChevron) {
      menuChevron.classList.toggle('rotate-180', open);
    }
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('click', (e) => {
      if (
        menuBtn.getAttribute('aria-expanded') === 'true' &&
        !mobileMenu.contains(e.target) &&
        !menuBtn.contains(e.target)
      ) {
        setMobileMenu(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
      }
    });
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  /* 2. Scrollspy para resaltar enlace activo del menú */
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"], .mobile-nav-btn[href^="#"]'));
  const observedSections = Array.from(document.querySelectorAll('.nav-link[href^="#"]'))
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* 3. Datos oficiales para Modales: Servicios, Flota y Nosotros */
  const SERVICIOS_DATA = {
    '01': {
      etiqueta: 'Línea de Negocio 01',
      titulo: 'Saneamiento Ambiental y Manejo de Desechos Peligrosos',
      selectValue: 'Saneamiento Ambiental y Manejo de Desechos Peligrosos',
      descripcion:
        'Remediación de suelos y cuerpos de agua afectados por hidrocarburos; recolección, transporte y manejo de desechos sólidos contaminados, aceites usados, filtros y estopas bajo normativa MINEC (RACDA Manejador N° 03-04-RMDP-2026-13273 y RACDA Generador).',
      alcances: [
        'Contención, recolección y saneamiento de derrames de crudo en suelos y cuerpos de agua adyacentes a facilidades de producción.',
        'Recolección, envasado, transporte y manejo controlado de desechos sólidos contaminados, aceites usados, filtros, envases y trapos/estopas contaminadas.',
        'Ejecución en sitio con personal entrenado, equipos propios y supervisión ambiental y SIAHO permanente.',
      ],
      normativas: [
        'MINEC — RACDA Manejador N° 03-04-RMDP-2026-13273',
        'MINEC — RACDA Generador',
        'Decreto 2.635 (Desechos Peligrosos)',
        'Estándares SIAHO / LOPCYMAT / PDVSA',
      ],
    },
    '02': {
      etiqueta: 'Línea de Negocio 02',
      titulo: 'Mantenimiento de Corredores de Oleoductos y Líneas de Flujo',
      selectValue: 'Mantenimiento de Corredores de Oleoductos y Líneas de Flujo',
      descripcion:
        'Poda selectiva de vegetación, desmalezamiento industrial mecanizado y manual, limpieza de derechos de vía e instalación de cercas perimetrales en instalaciones petroleras.',
      alcances: [
        'Desmalezamiento mecanizado y manual a lo largo de corredores de oleoductos, gasoductos y líneas de flujo.',
        'Poda selectiva controlada, despeje de derechos de vía, limpieza de macollas y estaciones de flujo.',
        'Suministro, reparación e instalación de cercas perimetrales en instalaciones operacionales.',
      ],
      normativas: [
        'Normativa SIAHO para áreas operacionales petroleras',
        'Regulaciones ambientales MINEC y control de vegetación',
        'LOPCYMAT y permisos de trabajo en instalaciones PDVSA',
      ],
    },
    '03': {
      etiqueta: 'Línea de Negocio 03',
      titulo: 'Obras Civiles, Vialidad y Remodelación',
      selectValue: 'Obras Civiles, Vialidad y Remodelación',
      descripcion:
        'Construcción, rehabilitación y mantenimiento de edificaciones industriales y administrativas, drenajes, alcantarillas, losas, movimiento de tierra y vialidad agrícola (extendido y compactación de material granular).',
      alcances: [
        'Construcción y rehabilitación de edificaciones administrativas e instalaciones industriales.',
        'Suministro, transporte y colocación de alcantarillas, construcción de losas de piso y obras de drenaje.',
        'Movimiento de tierra, conformación de vías de acceso, vialidad agrícola, extendido y compactación de material granular.',
      ],
      normativas: [
        'RACDA Generador MINEC para obras civiles y construcción',
        'Especificaciones técnicas de vialidad y concreto estructural',
        'Estándares SIAHO y LOPCYMAT en obra',
      ],
    },
    '04': {
      etiqueta: 'Línea de Negocio 04',
      titulo: 'Mantenimiento Industrial, Eléctrico y Mecánico',
      selectValue: 'Mantenimiento Industrial, Eléctrico y Mecánico',
      descripcion:
        'Instalación, calibración y mantenimiento de equipos rotativos, bombas, compresores, instrumentación, herrería/soldadura especializada y tendidos eléctricos de alta y baja tensión.',
      alcances: [
        'Mantenimiento preventivo y correctivo de equipos rotativos, bombas industriales y compresores.',
        'Calibración de instrumentación, herrería industrial y trabajos de soldadura especializada.',
        'Instalación y mantenimiento de redes y tendidos eléctricos de alta y baja tensión.',
      ],
      normativas: [
        'RACDA Generador MINEC para mantenimiento de redes eléctricas',
        'Procedimientos de bloqueo/etiquetado y seguridad eléctrica SIAHO',
        'Normativa técnica PDVSA y LOPCYMAT',
      ],
    },
    '05': {
      etiqueta: 'Línea de Negocio 05',
      titulo: 'Alquiler de Maquinaria Pesada, Transporte y Soporte Logístico',
      selectValue: 'Alquiler de Maquinaria Pesada, Transporte y Soporte Logístico',
      descripcion:
        'Suministro de retroexcavadoras, payloaders, camiones volteo, low boy con escolta, camiones NKR, camionetas 4x4, transporte de personal, ambulancia con paramédicos y supervisión SIAHO/Ambiental en sitio.',
      alcances: [
        'Disponibilidad de retroexcavadoras, payloaders, camiones volteo y traslado de equipos pesados en low boy con escolta.',
        'Unidades NKR de transporte de cuadrillas, camionetas operativas y vehículos de transporte de personal.',
        'Soporte integral en sitio con ambulancia equipada con paramédicos y supervisión SIAHO / Ambiental.',
      ],
      normativas: [
        'Mantenimiento preventivo documentado e inspecciones preoperacionales',
        'Certificación de operadores y vehículos conforme a normas SIAHO',
        'Cumplimiento Decreto 2.635 y normativa vial / petrolera vigente',
      ],
    },
    '06': {
      etiqueta: 'Línea de Negocio 06',
      titulo: 'Desmalezado y Mantenimiento de Áreas Operacionales',
      selectValue: 'Desmalezado y Mantenimiento de Áreas Operacionales',
      descripcion:
        'Limpieza, desmalezado y poda de vegetación en áreas operacionales y en instalaciones de PDVSA Distrito Guárico, División Boyacá.',
      alcances: [
        'Desmalezado mecanizado y manual en estaciones de flujo, macollas, patios de tanques y áreas operacionales.',
        'Poda técnica y control preventivo de vegetación alrededor de infraestructuras de producción y facilidades petroleras.',
        'Recolección y disposición ordenada de restos vegetales bajo estrictos permisos de trabajo y supervisión SIAHO en sitio.',
      ],
      normativas: [
        'Normativa SIAHO y permisos de trabajo PDVSA Distrito Guárico',
        'LOPCYMAT y dotación de EPP certificado para cuadrillas',
        'Regulaciones ambientales MINEC y control fitosanitario/vegetal',
      ],
    },
  };

  const FLOTA_DATA = {
    retro: {
      etiqueta: 'Maquinaria Pesada Propia',
      titulo: 'Retroexcavadora Caterpillar 416D',
      resumen: 'Equipo propio multipropósito de excavación, carga y movimiento de tierra para operaciones en campo petrolero y obras civiles.',
      aplicaciones: [
        'Excavación y remoción de suelos impactados en jornadas de saneamiento ambiental.',
        'Apertura de zanjas, colocación de alcantarillas, drenajes y conformación de vías de acceso.',
        'Carga de material granular y soporte directo en frentes de obra en Guárico y Anzoátegui.',
      ],
      fotos: [
        { src: '/public/images/campo/cat-campo-1.jpg', caption: 'Retroexcavadora Caterpillar operando en movimiento de tierra junto a patio de tanques' },
        { src: '/public/images/campo/saneamiento-cat.jpg', caption: 'Retroexcavadora Caterpillar cargando Camión Volteo Iveco en campo petrolero' },
        { src: '/public/images/campo/cat-campo-3.jpg', caption: 'Retroexcavadora Caterpillar rotulada SJPROFIT en convoy junto al Volteo Iveco' },
      ],
      servicioRelacionado: 'Alquiler de Maquinaria Pesada, Transporte y Soporte Logístico',
    },
    volteo: {
      etiqueta: 'Transporte de Carga Pesada',
      titulo: 'Camión Volteo Iveco / Unidades de carga pesada',
      resumen: 'Unidad propia de alto desempeño para acarreo de agregados, material granular y apoyo en saneamiento y vialidad.',
      aplicaciones: [
        'Transporte y descarga de material granular para construcción y rehabilitación de vías agrícolas y accesos a pozos.',
        'Acarreo de materiales de obra civil, escombros y soporte logístico a frentes de trabajo.',
        'Operación bajo inspecciones preoperacionales y protocolos SIAHO vigentes.',
      ],
      fotos: [
        { src: '/public/images/campo/volteo-1.jpg', caption: 'Camión Volteo Iveco descargando material granular en frente de obra' },
        { src: '/public/images/campo/volteo-2.jpg', caption: 'Camión Volteo Iveco en descarga supervisada bajo control SIAHO' },
        { src: '/public/images/campo/volteo-3.jpg', caption: 'Camión Volteo Iveco desplegado junto a maquinaria y personal operativo en campo' },
      ],
      servicioRelacionado: 'Alquiler de Maquinaria Pesada, Transporte y Soporte Logístico',
    },
    nkr: {
      etiqueta: 'Movilización de Cuadrillas',
      titulo: 'Unidad Chevrolet NKR para transporte de cuadrilla de personal',
      resumen: 'Unidad acondicionada y rotulada para el traslado seguro de cuadrillas operativas, herramientas menores y dotación SIAHO hacia locaciones petroleras.',
      aplicaciones: [
        'Traslado de cuadrillas de saneamiento ambiental y desmalezado de corredores en la Faja Petrolífera del Orinoco.',
        'Transporte organizado de herramientas, señalización de seguridad y equipos de contención.',
        'Identificación corporativa SJ PROFIT, C.A. y cumplimiento de normativa de transporte en áreas petroleras.',
      ],
      fotos: [
        { src: '/public/images/campo/nkr-1.jpg', caption: 'Unidad Chevrolet NKR rotulada SJPROFIT junto a la cuadrilla y balancín petrolero' },
        { src: '/public/images/campo/cuadrilla-nkr.jpg', caption: 'Cuadrilla operativa reunida junto a la unidad NKR antes del inicio de faena' },
        { src: '/public/images/campo/nkr-2.jpg', caption: 'Unidad Chevrolet NKR de transporte de personal rotulada con identidad oficial' },
      ],
      servicioRelacionado: 'Alquiler de Maquinaria Pesada, Transporte y Soporte Logístico',
    },
    bt50: {
      etiqueta: 'Supervisión y Traslado de Personal',
      titulo: 'Camioneta Mazda BT-50 4x2 y unidad de transporte de personal Chevrolet Express Van',
      resumen: 'Unidades livianas dedicadas a supervisión técnica en campo, logística operativa y movilización confortable de personal técnico.',
      aplicaciones: [
        'Desplazamiento de supervisores SIAHO, inspectores ambientales y coordinación de frentes de trabajo.',
        'Traslado seguro de personal operativo entre la Base de Operaciones en Valle de la Pascua y locaciones de campo.',
        'Soporte ágil de suministros y respuesta inmediata ante requerimientos contractuales.',
      ],
      fotos: [
        { src: '/public/images/campo/bt50-1.jpg', caption: 'Camioneta Mazda BT-50 rotulada SJPROFIT en estación de tanques petroleros' },
        { src: '/public/images/campo/bt50-2.jpg', caption: 'Vista trasera y lateral de Mazda BT-50 con identificación corporativa y cenefa vial' },
        { src: '/public/images/campo/bt50-3.jpg?v=2', caption: 'Camioneta Mazda BT-50 rotulada SJPROFIT en patio operacional petrolero', fit: 'contain', pos: 'center 40%' },
      ],
      servicioRelacionado: 'Alquiler de Maquinaria Pesada, Transporte y Soporte Logístico',
    },
    cuadrillas: {
      etiqueta: 'Talento Humano Certificado',
      titulo: 'Cuadrillas operativas dotadas con EPP certificado y supervisión SIAHO permanente',
      resumen: 'Personal técnico entrenado para ejecutar trabajos de alto estándar en instalaciones petroleras con cero accidentes.',
      aplicaciones: [
        'Dotación completa de Equipos de Protección Personal (EPP): bragas ignífugas/industriales, cascos, botas dieléctricas/seguridad, lentes y guantes.',
        'Charlas diarias de seguridad SIAHO, análisis de riesgos en el trabajo (ART) y permisos de trabajo en sitio.',
        'Supervisión técnica y ambiental permanente para garantizar calidad, puntualidad y cumplimiento normativo.',
      ],
      fotos: [
        { src: '/public/images/campo/cuadrilla-epps.jpg', caption: 'Cuadrilla operativa uniformada con EPP certificado y desmalezadoras listas para jornada', pos: 'center 35%' },
        { src: '/public/images/campo/cuadrilla-charla-siaho.jpg', caption: 'Charla diaria de seguridad SIAHO y Análisis de Riesgos en el Trabajo (ART) en campo' },
        { src: '/public/images/campo/cuadrilla-3.jpg', caption: 'Personal operativo junto a unidad Mazda BT-50 en inspección de área operacional' },
      ],
      servicioRelacionado: 'Saneamiento Ambiental y Manejo de Desechos Peligrosos',
    },
  };

  /* 4. Motor Universal de Ventanas Emergentes (Modales) */
  const modalRoot = document.getElementById('sj-modal');
  const modalTag = document.getElementById('sj-modal-tag');
  const modalTitle = document.getElementById('sj-modal-title');
  const modalBody = document.getElementById('sj-modal-body');
  const modalFooter = document.getElementById('sj-modal-footer');
  const modalCloseBtn = document.getElementById('sj-modal-close');
  let lastFocusedEl = null;

  function openModal({ tag, title, bodyHtml, footerHtml }) {
    if (!modalRoot || !modalTitle || !modalBody) return;
    lastFocusedEl = document.activeElement;
    if (modalTag) modalTag.textContent = tag || 'SJ PROFIT, C.A.';
    modalTitle.textContent = title || '';
    modalBody.innerHTML = bodyHtml || '';
    if (modalFooter) {
      if (footerHtml) {
        modalFooter.innerHTML = footerHtml;
        modalFooter.classList.remove('hidden');
      } else {
        modalFooter.innerHTML = '';
        modalFooter.classList.add('hidden');
      }
    }
    modalRoot.classList.remove('hidden');
    modalRoot.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalRoot || modalRoot.classList.contains('hidden')) return;
    modalRoot.classList.add('hidden');
    modalRoot.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function goToQuoteWithService(serviceValue) {
    closeModal();
    const servicioSelect = document.getElementById('servicio');
    if (servicioSelect && serviceValue) {
      servicioSelect.value = serviceValue;
    }
    const contactoSection = document.getElementById('contacto');
    if (contactoSection) {
      contactoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nombreInput = document.getElementById('nombre');
    if (nombreInput) {
      setTimeout(() => nombreInput.focus({ preventScroll: true }), 450);
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalRoot) {
    modalRoot.addEventListener('click', (e) => {
      if (e.target === modalRoot || e.target.hasAttribute('data-modal-backdrop')) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMobileMenu(false);
      closeModal();
    }
  });

  // Botones de Servicios → Modal Técnico
  document.querySelectorAll('[data-service-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.serviceModal;
      const s = SERVICIOS_DATA[id];
      if (!s) return;

      const alcancesList = s.alcances
        .map(
          (item) =>
            `<li class="flex items-start gap-2.5 text-sm text-[#233447] text-left">
              <span class="w-2 h-2 rounded-full bg-[#FFD100] mt-2 shrink-0"></span>
              <span>${item}</span>
            </li>`
        )
        .join('');

      const normativasChips = s.normativas
        .map(
          (norm) =>
            `<span class="inline-flex items-center px-3 py-1.5 rounded-md bg-[#0B2239] text-[#FFD100] text-xs font-semibold">${norm}</span>`
        )
        .join('');

      openModal({
        tag: s.etiqueta,
        title: s.titulo,
        bodyHtml: `
          <div class="space-y-5 text-left">
            <p class="text-sm sm:text-base text-[#233447] leading-relaxed sj-justify">${s.descripcion}</p>
            <div class="bg-[#F4F6F9] rounded-xl p-5 border border-[#DCE3EC]">
              <h4 class="font-display font-bold text-base text-[#0B2239] mb-3 uppercase tracking-wide">Alcance Técnico en Campo</h4>
              <ul class="space-y-2.5">${alcancesList}</ul>
            </div>
            <div>
              <h4 class="font-display font-bold text-sm text-[#0B2239] mb-2.5 uppercase tracking-wider">Normativas y Estándares Aplicables</h4>
              <div class="flex flex-wrap gap-2">${normativasChips}</div>
            </div>
          </div>
        `,
        footerHtml: `
          <button type="button" id="modal-quote-cta" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#FFD100] hover:bg-[#E6BC00] text-[#0B2239] font-display font-extrabold text-sm uppercase tracking-wide shadow-sm transition-colors">
            <span>Solicitar cotización de este servicio</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
          <button type="button" id="modal-secondary-close" class="w-full sm:w-auto px-5 py-3 rounded-md border border-[#DCE3EC] bg-white hover:bg-[#F4F6F9] text-[#0B2239] font-semibold text-sm transition-colors">
            Cerrar
          </button>
        `,
      });

      const quoteCta = document.getElementById('modal-quote-cta');
      if (quoteCta) quoteCta.addEventListener('click', () => goToQuoteWithService(s.selectValue));
      const secClose = document.getElementById('modal-secondary-close');
      if (secClose) secClose.addEventListener('click', closeModal);
    });
  });

  // Tarjetas de Flota → Drawer Ficha Técnica con Galería Interactiva de Fotos Reales
  document.querySelectorAll('[data-fleet-modal]').forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.dataset.fleetModal;
      const f = FLOTA_DATA[key];
      if (!f) return;

      const fotos = f.fotos || [];
      const firstPhoto = fotos[0];
      const thumbsHtml = fotos
        .map(
          (ph, idx) => `
            <button
              type="button"
              data-fleet-thumb="${idx}"
              class="fleet-thumb ${idx === 0 ? 'is-active' : ''} rounded-lg overflow-hidden border-2 ${idx === 0 ? 'border-[#FFD100]' : 'border-transparent'} bg-[#0B2239] aspect-[16/10] focus:outline-none"
              aria-label="Ver fotografía ${idx + 1} de ${f.titulo}"
            >
              <img src="${ph.src}" alt="${ph.caption}" class="w-full h-full object-cover" style="object-position: ${ph.pos || 'center'};" />
            </button>
          `
        )
        .join('');

      const mainImgBaseClass = firstPhoto && firstPhoto.fit === 'contain'
        ? 'w-full h-72 sm:h-80 object-contain bg-[#071728]'
        : 'w-full h-56 sm:h-64 object-cover';

      const photoBlock = firstPhoto
        ? `<div class="space-y-2.5">
             <div class="rounded-xl overflow-hidden border border-[#DCE3EC] bg-[#0B2239]">
               <img id="fleet-main-img" src="${firstPhoto.src}" alt="${firstPhoto.caption}" class="${mainImgBaseClass}" style="object-position: ${firstPhoto.pos || 'center'};" />
               <p id="fleet-main-caption" class="px-4 py-2.5 text-xs text-slate-200 bg-[#0B2239] text-left">${firstPhoto.caption}</p>
             </div>
             ${fotos.length > 1 ? `<div class="grid grid-cols-3 gap-2">${thumbsHtml}</div>` : ''}
           </div>`
        : '';

      const appsHtml = f.aplicaciones
        .map(
          (item) =>
            `<li class="flex items-start gap-2.5 text-sm text-[#233447] text-left">
              <span class="w-2 h-2 rounded-full bg-[#FFD100] mt-2 shrink-0"></span>
              <span>${item}</span>
            </li>`
        )
        .join('');

      openModal({
        tag: f.etiqueta,
        title: f.titulo,
        bodyHtml: `
          <div class="space-y-5 text-left">
            ${photoBlock}
            <p class="text-sm sm:text-base text-[#233447] leading-relaxed sj-justify">${f.resumen}</p>
            <div class="bg-[#F4F6F9] rounded-xl p-5 border border-[#DCE3EC]">
              <h4 class="font-display font-bold text-base text-[#0B2239] mb-3 uppercase tracking-wide">Aplicación en Campo</h4>
              <ul class="space-y-2.5">${appsHtml}</ul>
            </div>
          </div>
        `,
        footerHtml: `
          <button type="button" id="modal-fleet-quote" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#FFD100] hover:bg-[#E6BC00] text-[#0B2239] font-display font-extrabold text-sm uppercase tracking-wide shadow-sm transition-colors">
            <span>Consultar disponibilidad / cotizar</span>
          </button>
          <button type="button" id="modal-secondary-close" class="w-full sm:w-auto px-5 py-3 rounded-md border border-[#DCE3EC] bg-white hover:bg-[#F4F6F9] text-[#0B2239] font-semibold text-sm transition-colors">
            Cerrar
          </button>
        `,
      });

      const mainImg = document.getElementById('fleet-main-img');
      const mainCap = document.getElementById('fleet-main-caption');
      const thumbBtns = Array.from(document.querySelectorAll('[data-fleet-thumb]'));
      thumbBtns.forEach((tb) => {
        tb.addEventListener('click', () => {
          const idx = Number(tb.dataset.fleetThumb);
          const ph = fotos[idx];
          if (!ph || !mainImg) return;
          mainImg.src = ph.src;
          mainImg.alt = ph.caption;
          mainImg.className = ph.fit === 'contain'
            ? 'w-full h-72 sm:h-80 object-contain bg-[#071728]'
            : 'w-full h-56 sm:h-64 object-cover';
          mainImg.style.objectPosition = ph.pos || 'center';
          if (mainCap) mainCap.textContent = ph.caption;
          thumbBtns.forEach((b) => {
            const active = b === tb;
            b.classList.toggle('is-active', active);
            b.classList.toggle('border-[#FFD100]', active);
            b.classList.toggle('border-transparent', !active);
          });
        });
      });

      const fleetCta = document.getElementById('modal-fleet-quote');
      if (fleetCta) fleetCta.addEventListener('click', () => goToQuoteWithService(f.servicioRelacionado));
      const secClose = document.getElementById('modal-secondary-close');
      if (secClose) secClose.addEventListener('click', closeModal);
    });
  });

  // Tarjetas de Nosotros → 3 Modales (Misión y Visión / Valores / Políticas SIAHO y Calidad)
  document.querySelectorAll('[data-about-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.aboutModal;
      if (kind === 'mision-vision') {
        openModal({
          tag: 'Filosofía de Gestión',
          title: 'Misión y Visión',
          bodyHtml: `
            <div class="space-y-5 text-left">
              <div class="bg-[#0B2239] text-white rounded-xl p-6 border-t-4 border-t-[#FFD100]">
                <h4 class="font-display font-bold text-xl text-[#FFD100] mb-2.5">Misión</h4>
                <p class="text-sm sm:text-base text-slate-200 leading-relaxed sj-justify">
                  Ejecutar proyectos y servicios especializados en saneamiento ambiental, mantenimiento de corredores petroleros, obras civiles e ingeniería industrial, garantizando la máxima eficiencia operativa, seguridad laboral y preservación del entorno, mediante talento humano altamente calificado, flota propia y estricto apego a las normativas nacionales vigentes para superar las expectativas de nuestros clientes.
                </p>
              </div>
              <div class="bg-[#F4F6F9] rounded-xl p-6 border border-[#DCE3EC] border-t-4 border-t-[#0B2239]">
                <h4 class="font-display font-bold text-xl text-[#0B2239] mb-2.5">Visión</h4>
                <p class="text-sm sm:text-base text-[#233447] leading-relaxed sj-justify">
                  Consolidarnos como una empresa líder y referente a nivel nacional en soluciones ambientales, infraestructura y servicios petroleros, siendo reconocidos por nuestra capacidad de respuesta inmediata, solidez técnica, innovación operativa y compromiso inquebrantable con el desarrollo sostenible de las comunidades y la industria venezolana.
                </p>
              </div>
            </div>
          `,
          footerHtml: `
            <button type="button" id="modal-secondary-close" class="w-full sm:w-auto px-6 py-2.5 rounded-md bg-[#0B2239] hover:bg-[#133354] text-white font-display font-bold text-sm uppercase tracking-wide transition-colors">
              Cerrar
            </button>
          `,
        });
      } else if (kind === 'valores') {
        const valores = [
          {
            t: 'Compromiso SIAHO (Seguridad, Higiene y Ambiente)',
            d: 'Priorizamos la integridad física de nuestro personal y la protección de los ecosistemas en cada operación, cumpliendo rigurosamente las normas SIAHO y ambientales.',
          },
          {
            t: 'Excelencia Operativa',
            d: 'Ejecutamos cada obra y servicio bajo los más altos estándares de calidad, puntualidad y eficiencia técnica.',
          },
          {
            t: 'Integridad y Transparencia',
            d: 'Actuamos con ética profesional, responsabilidad legal y honestidad frente a nuestros clientes, aliados y colaboradores.',
          },
          {
            t: 'Compromiso y Sentido de Pertenencia',
            d: 'Asumimos cada proyecto como propio, trabajando en equipo con disciplina, pasión y vocación de servicio.',
          },
          {
            t: 'Respuesta Oportuna y Adaptabilidad',
            d: 'Mantenemos disponibilidad operativa y flexibilidad logística para resolver contingencias en campo de forma rápida y efectiva.',
          },
        ];
        const itemsHtml = valores
          .map(
            (v, idx) => `
              <div class="bg-[#F4F6F9] rounded-xl p-4 border border-[#DCE3EC] border-l-4 border-l-[#FFD100] text-left">
                <div class="flex items-center gap-2.5 mb-1.5">
                  <span class="w-6 h-6 rounded bg-[#0B2239] text-[#FFD100] font-display font-bold text-xs flex items-center justify-center shrink-0">0${idx + 1}</span>
                  <h4 class="font-display font-bold text-base text-[#0B2239]">${v.t}</h4>
                </div>
                <p class="text-sm text-[#35485C] leading-relaxed sj-justify">${v.d}</p>
              </div>
            `
          )
          .join('');

        openModal({
          tag: 'Cultura Corporativa',
          title: 'Valores Centrales',
          bodyHtml: `<div class="space-y-3.5 text-left">${itemsHtml}</div>`,
          footerHtml: `
            <button type="button" id="modal-secondary-close" class="w-full sm:w-auto px-6 py-2.5 rounded-md bg-[#0B2239] hover:bg-[#133354] text-white font-display font-bold text-sm uppercase tracking-wide transition-colors">
              Cerrar
            </button>
          `,
        });
      } else if (kind === 'politicas') {
        openModal({
          tag: 'Sistema Integrado de Gestión',
          title: 'Políticas SIAHO y Calidad',
          bodyHtml: `
            <div class="space-y-5 text-left">
              <div class="bg-[#F4F6F9] rounded-xl p-5 border border-[#DCE3EC] border-l-4 border-l-[#FFD100]">
                <h4 class="font-display font-bold text-lg text-[#0B2239] mb-2">Política SIAHO</h4>
                <p class="text-sm text-[#233447] leading-relaxed sj-justify">
                  En SJ PROFIT, C.A. consideramos la seguridad industrial, la higiene ocupacional y la protección ambiental como pilares fundamentales de todas nuestras operaciones. Nos comprometemos a identificar, evaluar y controlar los riesgos asociados a cada actividad en campo, dotando a nuestro personal de equipos de protección adecuados, promoviendo la capacitación continua y garantizando el cumplimiento estricto de la legislación venezolana vigente (LOPCYMAT, Decreto 2.635, normas PDVSA y regulaciones ambientales MINEC) para lograr cero accidentes y operaciones ambientalmente responsables.
                </p>
              </div>

              <div class="bg-[#F4F6F9] rounded-xl p-5 border border-[#DCE3EC] border-l-4 border-l-[#0B2239]">
                <h4 class="font-display font-bold text-lg text-[#0B2239] mb-2">Política y Objetivos de Calidad</h4>
                <p class="text-sm text-[#233447] leading-relaxed sj-justify mb-4">
                  Nos comprometemos a prestar servicios de saneamiento, construcción, mantenimiento y alquiler de maquinaria que cumplan con las especificaciones técnicas contractuales, optimizando nuestros procesos mediante la mejora continua, el mantenimiento preventivo de nuestra flota y la atención personalizada al cliente.
                </p>
                <div class="space-y-2.5">
                  <div class="bg-white rounded-lg p-3.5 border border-[#DCE3EC] flex items-start gap-2.5">
                    <span class="w-6 h-6 rounded bg-[#0B2239] text-[#FFD100] font-display font-bold text-xs flex items-center justify-center shrink-0">1</span>
                    <p class="text-xs sm:text-sm text-[#233447] leading-relaxed sj-justify">Garantizar la ejecución segura y puntual de cada contrato y valuación;</p>
                  </div>
                  <div class="bg-white rounded-lg p-3.5 border border-[#DCE3EC] flex items-start gap-2.5">
                    <span class="w-6 h-6 rounded bg-[#0B2239] text-[#FFD100] font-display font-bold text-xs flex items-center justify-center shrink-0">2</span>
                    <p class="text-xs sm:text-sm text-[#233447] leading-relaxed sj-justify">Mantener nuestra flota de maquinaria pesada y transporte en óptimas condiciones operativas;</p>
                  </div>
                  <div class="bg-white rounded-lg p-3.5 border border-[#DCE3EC] flex items-start gap-2.5">
                    <span class="w-6 h-6 rounded bg-[#0B2239] text-[#FFD100] font-display font-bold text-xs flex items-center justify-center shrink-0">3</span>
                    <p class="text-xs sm:text-sm text-[#233447] leading-relaxed sj-justify">Fomentar la formación y certificación técnica continua de nuestras cuadrillas y supervisores;</p>
                  </div>
                  <div class="bg-white rounded-lg p-3.5 border border-[#DCE3EC] flex items-start gap-2.5">
                    <span class="w-6 h-6 rounded bg-[#0B2239] text-[#FFD100] font-display font-bold text-xs flex items-center justify-center shrink-0">4</span>
                    <p class="text-xs sm:text-sm text-[#233447] leading-relaxed sj-justify">Asegurar la plena satisfacción del cliente mediante el cumplimiento normativo y técnico.</p>
                  </div>
                </div>
              </div>

              <p class="pt-3 border-t border-[#DCE3EC] text-xs sm:text-sm font-semibold text-[#0B2239] text-left">
                Aprobado por la Junta Directiva de SJ PROFIT, C.A. — Vigencia 2026
              </p>
            </div>
          `,
          footerHtml: `
            <button type="button" id="modal-secondary-close" class="w-full sm:w-auto px-6 py-2.5 rounded-md bg-[#0B2239] hover:bg-[#133354] text-white font-display font-bold text-sm uppercase tracking-wide transition-colors">
              Cerrar
            </button>
          `,
        });
      }

      const secClose = document.getElementById('modal-secondary-close');
      if (secClose) secClose.addEventListener('click', closeModal);
    });
  });

  /* 5. Filtros de Galería de Campo + Visor Ampliado (Lightbox en Drawer) */
  const filterBtns = Array.from(document.querySelectorAll('.gallery-filter'));
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });

      galleryCards.forEach((card) => {
        const matches = category === 'todos' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.lightboxSrc;
      const tag = btn.dataset.lightboxTag || 'Galería de Campo';
      const title = btn.dataset.lightboxTitle || 'SJ PROFIT, C.A.';
      const desc = btn.dataset.lightboxDesc || '';
      openModal({
        tag,
        title,
        bodyHtml: `
          <div class="space-y-4 text-left">
            <div class="rounded-xl overflow-hidden border border-[#DCE3EC] bg-[#0B2239]">
              <img src="${src}" alt="${title}" class="w-full max-h-[60vh] object-contain bg-[#071728]" />
            </div>
            <p class="text-sm sm:text-base text-[#233447] leading-relaxed sj-justify">${desc}</p>
          </div>
        `,
        footerHtml: `
          <button type="button" id="modal-secondary-close" class="w-full sm:w-auto px-6 py-2.5 rounded-md bg-[#0B2239] hover:bg-[#133354] text-white font-display font-bold text-sm uppercase tracking-wide transition-colors">
            Cerrar
          </button>
        `,
      });
      const secClose = document.getElementById('modal-secondary-close');
      if (secClose) secClose.addEventListener('click', closeModal);
    });
  });

  /* 5B. Animación Zoom-Out 3x3 de Portada al hacer Scroll (Estilo NABEP) */
  const heroTrack = document.getElementById('inicio');
  const heroGrid = document.getElementById('nabep-grid');
  const heroOverlay = document.getElementById('nabep-overlay');
  const heroContent = document.getElementById('nabep-content');
  const heroCue = document.getElementById('nabep-scroll-cue');

  if (heroTrack && heroGrid && heroOverlay && heroContent) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      let heroTicking = false;
      const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

      function updateHeroEffect() {
        heroTicking = false;
        const rect = heroTrack.getBoundingClientRect();
        const scrollable = Math.max(1, heroTrack.offsetHeight - window.innerHeight);
        const p = clamp(-rect.top / scrollable, 0, 1);

        const isMobile = window.innerWidth < 768;
        const startScale = isMobile ? 2.35 : 3.12;
        const scaleProgress = easeOutCubic(clamp(p / 0.92, 0, 1));
        const currentScale = startScale + (1.0 - startScale) * scaleProgress;
        heroGrid.style.transform = `scale3d(${currentScale.toFixed(4)}, ${currentScale.toFixed(4)}, 1)`;

        const textAlpha = 1 - clamp(p / 0.36, 0, 1);
        const textShift = clamp(p / 0.36, 0, 1) * -32;
        heroContent.style.opacity = textAlpha.toFixed(3);
        heroContent.style.transform = `translate3d(0, ${textShift.toFixed(1)}px, 0)`;
        heroContent.style.pointerEvents = textAlpha < 0.08 ? 'none' : 'auto';

        const overlayAlpha = 1 - clamp(p / 0.72, 0, 1);
        heroOverlay.style.opacity = overlayAlpha.toFixed(3);

        if (heroCue) {
          heroCue.style.opacity = (1 - clamp(p / 0.14, 0, 1)).toFixed(3);
        }
      }

      function onHeroScroll() {
        if (!heroTicking) {
          heroTicking = true;
          window.requestAnimationFrame(updateHeroEffect);
        }
      }

      window.addEventListener('scroll', onHeroScroll, { passive: true });
      window.addEventListener('resize', updateHeroEffect, { passive: true });
      updateHeroEffect();
    }
  }

  /* 6. Animación de aparición suave al hacer scroll */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 7. Formulario de Solicitud de Cotización (WhatsApp y Correo Corporativo) */
  const quoteForm = document.getElementById('quote-form');
  const formFeedback = document.getElementById('form-feedback');
  const emailSendBtn = document.getElementById('send-email-btn');

  function getQuoteData() {
    if (!quoteForm) return null;
    const data = new FormData(quoteForm);
    return {
      nombre: (data.get('nombre') || '').toString().trim(),
      empresa: (data.get('empresa') || '').toString().trim(),
      cargo: (data.get('cargo') || '').toString().trim(),
      telefono: (data.get('telefono') || '').toString().trim(),
      correo: (data.get('correo') || '').toString().trim(),
      servicio: (data.get('servicio') || '').toString().trim(),
      mensaje: (data.get('mensaje') || '').toString().trim(),
    };
  }

  function buildMessageText(d) {
    return [
      'SOLICITUD DE COTIZACIÓN — SJ PROFIT, C.A.',
      '----------------------------------------',
      `Nombre: ${d.nombre}`,
      `Empresa / Operadora: ${d.empresa}`,
      `Cargo: ${d.cargo || 'No especificado'}`,
      `Teléfono: ${d.telefono}`,
      `Correo: ${d.correo}`,
      `Línea de Servicio: ${d.servicio}`,
      `Mensaje / Alcance: ${d.mensaje}`,
    ].join('\n');
  }

  function showFeedback(message, isError) {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.classList.remove(
      'hidden',
      'bg-emerald-50',
      'text-emerald-900',
      'border-emerald-300',
      'bg-red-50',
      'text-red-900',
      'border-red-300'
    );
    if (isError) {
      formFeedback.classList.add('bg-red-50', 'text-red-900', 'border-red-300');
    } else {
      formFeedback.classList.add('bg-emerald-50', 'text-emerald-900', 'border-emerald-300');
    }
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!quoteForm.checkValidity()) {
        quoteForm.reportValidity();
        showFeedback('Por favor complete todos los campos obligatorios antes de enviar su solicitud.', true);
        return;
      }

      const d = getQuoteData();
      const text = encodeURIComponent(buildMessageText(d));
      const waUrl = `https://wa.me/584223161980?text=${text}`;

      showFeedback(
        'Solicitud preparada correctamente. Se abrirá WhatsApp con su alcance listo para enviar a la Sede Administrativa de SJ PROFIT, C.A.',
        false
      );
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (emailSendBtn && quoteForm) {
    const emailBtnLabel = emailSendBtn.querySelector('span') || emailSendBtn;
    const defaultEmailLabel = emailBtnLabel.textContent.trim();

    emailSendBtn.addEventListener('click', async () => {
      if (!quoteForm.checkValidity()) {
        quoteForm.reportValidity();
        showFeedback('Por favor complete todos los campos obligatorios antes de enviar su solicitud por correo.', true);
        return;
      }

      const d = getQuoteData();
      const honeyInput = quoteForm.querySelector('input[name="_honey"]');
      const honeyVal = honeyInput ? honeyInput.value : '';

      emailSendBtn.disabled = true;
      emailSendBtn.classList.add('opacity-70', 'cursor-wait');
      emailBtnLabel.textContent = 'Enviando...';
      showFeedback('Enviando su solicitud directamente a sjprofit2025@gmail.com...', false);

      try {
        const res = await fetch('https://formsubmit.co/ajax/sjprofit2025@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            Nombre: d.nombre,
            'Empresa / Operadora': d.empresa,
            Cargo: d.cargo || 'No especificado',
            Teléfono: d.telefono,
            Correo: d.correo,
            'Línea de Servicio': d.servicio,
            'Mensaje / Alcance': d.mensaje,
            _subject: `Solicitud de Cotización — ${d.empresa} (${d.servicio})`,
            _replyto: d.correo,
            _template: 'table',
            _captcha: 'false',
            _honey: honeyVal,
          }),
        });

        const result = await res.json().catch(() => ({}));
        const ok = res.ok && (result.success === true || result.success === 'true');

        if (ok) {
          showFeedback(
            '¡Solicitud enviada correctamente! Recibimos su requerimiento en sjprofit2025@gmail.com y nuestro equipo se pondrá en contacto a la brevedad.',
            false
          );
          quoteForm.reset();
        } else {
          throw new Error(result.message || 'Respuesta no confirmada por el servicio de correo');
        }
      } catch (_err) {
        showFeedback(
          'No se pudo completar el envío automático en este momento. Puede intentarlo nuevamente, enviar por WhatsApp o escribir a sjprofit2025@gmail.com.',
          true
        );
      } finally {
        emailSendBtn.disabled = false;
        emailSendBtn.classList.remove('opacity-70', 'cursor-wait');
        emailBtnLabel.textContent = defaultEmailLabel;
      }
    });
  }

  /* 8. Mapa Rectangular Interactivo de Google Maps con encuadre holgado para ambas sedes */
  const mapEl = document.getElementById('sj-sedes-map');
  if (mapEl && typeof window.L !== 'undefined') {
    const sedePrincipal = {
      coords: [10.20728, -64.63325],
      line1: 'Sede Principal',
      line2: 'Puerto La Cruz',
      titulo: 'Sede Principal (Domicilio Fiscal)',
      direccion:
        'Av. Municipal Nro. 153, Edificio Diario El Tiempo, Piso 1, Oficina P1-9, Zona Centro, Puerto La Cruz, Edo. Anzoátegui.',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Edificio+Diario+El+Tiempo+Avenida+Municipal+Puerto+La+Cruz+Anzoategui+Venezuela',
    };

    const baseOperaciones = {
      coords: [9.2185, -66.026],
      line1: 'Base de Operaciones',
      line2: 'Valle de la Pascua',
      titulo: 'Base de Operaciones Valle de la Pascua',
      direccion: 'Salida Chaguaramas, Km 2, Sector La Romana, Local S/N, Valle de la Pascua, Edo. Guárico.',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Salida+Chaguaramas+Sector+La+Romana+Valle+de+la+Pascua+Guarico+Venezuela',
    };

    const map = L.map(mapEl, {
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const googleStreets = L.tileLayer('https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      maxZoom: 20,
      subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
      attribution: 'Mapa © Google Maps | SJ PROFIT, C.A.',
    });

    const googleHybrid = L.tileLayer('https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
      maxZoom: 20,
      subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
      attribution: 'Satélite © Google Maps | SJ PROFIT, C.A.',
    });

    googleStreets.addTo(map);

    const pinIcon = L.divIcon({
      className: 'sj-map-pin-wrapper',
      html: '<div class="sj-map-pin"></div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    function buildTooltipHtml(sede) {
      return `
        <div class="sj-map-marker-wrap">
          <img src="/public/images/isotipo-sjprofit.png" alt="SJ PROFIT" class="sj-map-marker-logo" />
          <div class="sj-map-marker-pill">
            <div class="sj-map-marker-title">${sede.line1}</div>
            <div class="sj-map-marker-sub">${sede.line2}</div>
          </div>
        </div>
      `;
    }

    function buildPopup(sede) {
      return `
        <div style="min-width:220px;max-width:260px;text-align:left;">
          <p style="font-family:Barlow,sans-serif;font-weight:800;font-size:14px;color:#0B2239;margin:0 0 4px;">${sede.titulo}</p>
          <p style="font-size:12px;color:#35485C;line-height:1.45;margin:0 0 8px;">${sede.direccion}</p>
          <a href="${sede.mapsUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#0B2239;color:#FFD100;font-weight:700;font-size:11px;padding:5px 10px;border-radius:4px;text-decoration:none;">
            Abrir en Google Maps ↗
          </a>
        </div>
      `;
    }

    const markerPrincipal = L.marker(sedePrincipal.coords, { icon: pinIcon })
      .addTo(map)
      .bindTooltip(buildTooltipHtml(sedePrincipal), {
        permanent: true,
        direction: 'top',
        offset: [0, -18],
        className: 'sj-map-tooltip',
      })
      .bindPopup(buildPopup(sedePrincipal));

    const markerBase = L.marker(baseOperaciones.coords, { icon: pinIcon })
      .addTo(map)
      .bindTooltip(buildTooltipHtml(baseOperaciones), {
        permanent: true,
        direction: 'top',
        offset: [0, -18],
        className: 'sj-map-tooltip',
      })
      .bindPopup(buildPopup(baseOperaciones));

    L.polyline([sedePrincipal.coords, baseOperaciones.coords], {
      color: '#0B2239',
      weight: 2.5,
      opacity: 0.75,
      dashArray: '7 7',
    }).addTo(map);

    const bothBounds = L.latLngBounds([sedePrincipal.coords, baseOperaciones.coords]);

    function fitBoth() {
      const isMobile = window.innerWidth < 640;
      map.fitBounds(bothBounds, {
        paddingTopLeft: isMobile ? [100, 145] : [170, 155],
        paddingBottomRight: isMobile ? [100, 75] : [170, 75],
        maxZoom: isMobile ? 7 : 8,
      });
    }
    fitBoth();

    const focusBtns = Array.from(document.querySelectorAll('[data-map-focus]'));
    focusBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        focusBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        const target = btn.dataset.mapFocus;
        if (target === 'ambas') {
          map.closePopup();
          fitBoth();
        } else if (target === 'principal') {
          map.setView(sedePrincipal.coords, 16, { animate: true });
          markerPrincipal.openPopup();
        } else if (target === 'operaciones') {
          map.setView(baseOperaciones.coords, 14, { animate: true });
          markerBase.openPopup();
        }
      });
    });

    const layerBtns = Array.from(document.querySelectorAll('[data-map-layer]'));
    layerBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        layerBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (btn.dataset.mapLayer === 'satelite') {
          if (map.hasLayer(googleStreets)) map.removeLayer(googleStreets);
          googleHybrid.addTo(map);
        } else {
          if (map.hasLayer(googleHybrid)) map.removeLayer(googleHybrid);
          googleStreets.addTo(map);
        }
      });
    });
  }
})();
