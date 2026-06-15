document.addEventListener('DOMContentLoaded', () => {
  // --- 0. Автоматическое обновление контактов и соцсетей ---
  
  // Обновляем ссылку на Behance
  const behanceLink = document.querySelector('a[href*="behance.net"]') || document.createElement('a');
  behanceLink.href = 'https://www.behance.net/fe22eb8f';
  
  // Обновляем все ссылки на Telegram
  const tgLinks = document.querySelectorAll('a[href*="t.me"]');
  tgLinks.forEach(link => link.href = 'https://t.me/Belvared01');

  // Обновляем все ссылки на WhatsApp
  const waLinks = document.querySelectorAll('a[href*="wa.me"]');
  waLinks.forEach(link => link.href = 'https://wa.me/905378655509');

  // Удаляем кнопки Drawings и Illustrations из панели фильтров
  const buttonsToRemove = document.querySelectorAll('.filter-btn[data-filter="drawings"], .filter-btn[data-filter="illustrations"]');
  buttonsToRemove.forEach(btn => btn.remove());
  
  // --- 1. Custom Cyber Cursor with Lerp (Linear Interpolation) ---
  const cursor = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');
  
  let mouseX = 0, mouseY = 0; // Target coordinates
  let cursorX = 0, cursorY = 0; // Lerped coordinates for outer ring
  
  // Follow mouse movement
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot follows mouse instantly
    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });

  // Smooth lerp loop for the outer ring cursor
  function animateCursor() {
    if (cursor) {
      const lerpFactor = 0.12;
      cursorX += (mouseX - cursorX) * lerpFactor;
      cursorY += (mouseY - cursorY) * lerpFactor;
      
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states
  const interactives = document.querySelectorAll('a, button, .btn, .filter-btn, .mobile-nav-toggle');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor?.classList.add('link-hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor?.classList.remove('link-hovered');
    });
  });

  // Specific portfolio item cursor hover
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursor?.classList.add('hovered');
    });
    item.addEventListener('mouseleave', () => {
      cursor?.classList.remove('hovered');
    });
  });

  // --- 2. Ambient Aura Blobs Mouse Follower ---
  const bgGlow1 = document.querySelector('.bg-glow-1');
  const bgGlow2 = document.querySelector('.bg-glow-2');

  document.addEventListener('mousemove', (e) => {
    const xPct = (e.clientX / window.innerWidth - 0.5) * 40;
    const yPct = (e.clientY / window.innerHeight - 0.5) * 40;
    
    if (bgGlow1) bgGlow1.style.transform = `translate(${xPct}px, ${yPct}px)`;
    if (bgGlow2) bgGlow2.style.transform = `translate(${-xPct}px, ${-yPct}px)`;
  });

  // --- 3. Scroll Header Effect & Scroll Spy (Active Links) ---
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    let currentSectionId = '';
    sections.forEach(sec => {
      const sectionTop = sec.offsetTop - 150;
      const sectionHeight = sec.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = sec.getAttribute('id') || '';
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // --- 4. Mobile Menu Toggle ---
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('nav');

  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener('click', () => {
      mobileNavToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNavToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // --- 5. Portfolio Filter and Animations ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioGrid = document.querySelector('.portfolio-grid');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      const allItems = document.querySelectorAll('.portfolio-item');
      allItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        item.style.transform = 'scale(0.85)';
        item.style.opacity = '0';
        
        setTimeout(() => {
          if (filterValue === 'all' || itemCategory === filterValue) {
            item.classList.remove('hidden');
            setTimeout(() => {
              item.style.transform = 'scale(1)';
              item.style.opacity = '1';
            }, 50);
          } else {
            item.classList.add('hidden');
          }
        }, 300);
      });
    });
  });

  // --- 6. Project Details Modal ---
  const modal = document.querySelector('.modal');
  const modalMediaWrapper = document.querySelector('.modal-media-wrapper');
  const modalCategory = document.querySelector('.modal-category');
  const modalTitle = document.querySelector('.modal-title');
  const modalDesc = document.querySelector('.modal-desc');
  const modalTags = document.querySelector('.modal-tags');
  const modalCloseBtn = document.querySelector('.modal-close-btn');

  const dynamicContents = {};

  function setupModalClick(item) {
    item.addEventListener('click', () => {
      const id = item.getAttribute('data-id');
      const title = item.getAttribute('data-title');
      const category = item.getAttribute('data-category');
      const desc = item.getAttribute('data-desc');
      const tools = item.getAttribute('data-tools').split(',');
      const type = item.getAttribute('data-type');
      
      modalMediaWrapper.innerHTML = '';

      if (type === 'image') {
        const mediaSrc = item.getAttribute('data-media');
        const img = document.createElement('img');
        img.src = mediaSrc;
        img.alt = title;
        img.className = 'modal-media';
        modalMediaWrapper.appendChild(img);
      } else if (type === 'video') {
        const mediaSrc = item.getAttribute('data-media');
        const video = document.createElement('video');
        video.src = mediaSrc;
        video.className = 'modal-media';
        video.autoplay = true;
        video.controls = true;
        video.loop = true;
        video.muted = false;
        video.playsInline = true;
        modalMediaWrapper.appendChild(video);
      } else if (type === 'dynamic' && id) {
        modalMediaWrapper.innerHTML = dynamicContents[id] || '';
      }

      if (modalCategory) modalCategory.textContent = category;
      if (modalTitle) modalTitle.textContent = title;
      if (modalDesc) modalDesc.textContent = desc;

      if (modalTags) {
        modalTags.innerHTML = '';
        tools.forEach(tool => {
          const badge = document.createElement('span');
          badge.className = 'modal-tag';
          badge.textContent = tool.trim();
          modalTags.appendChild(badge);
        });
      }

      modal?.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  portfolioItems.forEach(item => setupModalClick(item));

  // Modal Closing Mechanics
  function closeModal() {
    modal?.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      modalMediaWrapper.innerHTML = '';
    }, 400);
  }

  modalCloseBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });

  // --- 7. Contact Form Transmission Simulator ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = contactForm?.querySelector('.submit-btn');

  if (contactForm && formStatus && submitBtn) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const origBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `TRANSMITTING DATA...`;

      formStatus.style.display = 'none';

      setTimeout(() => {
        submitBtn.innerHTML = origBtnHTML;
        submitBtn.disabled = false;
        contactForm.reset();

        formStatus.textContent = 'SECURE TRANSMISSION SECURED. MESSAGE DELIVERED TO TAMIRIS.';
        formStatus.className = 'form-status success';
        formStatus.style.display = 'block';
        
        setTimeout(() => {
          formStatus.style.opacity = '0';
          setTimeout(() => {
            formStatus.style.display = 'none';
            formStatus.style.opacity = '1';
          }, 400);
        }, 6000);

      }, 2000);
    });
  }

  // =========================================================================
  // --- ДОБАВЛЕНИЕ ЛОГОТИПА NUSA В САМЫЙ КОНЕЦ (ЧТОБЫ ВСЁ РАБОТАЛО) ---
  // =========================================================================
  if (portfolioGrid) {
    const nusaItem = document.createElement('div');
    nusaItem.className = 'portfolio-item';
    nusaItem.setAttribute('data-id', 'nusa-logo');
    nusaItem.setAttribute('data-title', 'Nusa Logo');
    nusaItem.setAttribute('data-category', 'logos'); 
    nusaItem.setAttribute('data-type', 'image');
    nusaItem.setAttribute('data-media', 'assets/nusa.logo.png'); 
    nusaItem.setAttribute('data-desc', 'Branding and logo design for Nusa project.'); 
    nusaItem.setAttribute('data-tools', 'Adobe Illustrator, Vector'); 
    
    nusaItem.innerHTML = `
      <img src="assets/nusa.logo.png" alt="Nusa Logo" class="portfolio-media">
      <div class="portfolio-overlay">
        <div class="portfolio-cat">Logos</div>
        <div class="portfolio-item-title">Nusa Logo</div>
        <div class="portfolio-item-tools">
          <span class="portfolio-tool-badge">Adobe Illustrator</span>
          <span class="portfolio-tool-badge">Vector</span>
        </div>
      </div>
    `;
    
    portfolioGrid.appendChild(nusaItem);

    nusaItem.addEventListener('mouseenter', () => {
      cursor?.classList.add('hovered');
    });
    nusaItem.addEventListener('mouseleave', () => {
      cursor?.classList.remove('hovered');
    });

    setupModalClick(nusaItem);
  }
});