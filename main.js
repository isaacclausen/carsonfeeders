/* ==========================================================================
   CARSON FEEDERS INC. - INTERACTIVE JAVASCRIPT & BOT PROTECTION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 0. Bot & Spam Protection: Dynamically assemble phone numbers on client render
  // Spam harvesting bots parsing raw HTML source code will NOT see any phone numbers or tel: links!
  const pageLoadTime = Date.now();
  
  // Phone decoders
  document.querySelectorAll('.bot-protected-phone').forEach(el => {
    const p1 = el.dataset.p1, p2 = el.dataset.p2, p3 = el.dataset.p3;
    if (p1 && p2 && p3) {
      el.innerHTML = `<i data-lucide="phone" size="14"></i> <a href="tel:${p1}${p2}${p3}" style="color:inherit;">(${p1}) ${p2}-${p3}</a>`;
    }
  });

  document.querySelectorAll('.bot-protected-phone-link').forEach(el => {
    const p1 = el.dataset.p1, p2 = el.dataset.p2, p3 = el.dataset.p3;
    if (p1 && p2 && p3) {
      el.innerHTML = `<a href="tel:${p1}${p2}${p3}">(${p1}) ${p2}-${p3}</a>`;
    }
  });

  document.querySelectorAll('.bot-protected-phone-item').forEach(el => {
    const p1 = el.dataset.p1, p2 = el.dataset.p2, p3 = el.dataset.p3;
    if (p1 && p2 && p3) {
      el.innerHTML = `<a href="tel:${p1}${p2}${p3}">(${p1}) ${p2}-${p3}</a>`;
    }
  });

  // Contact form submission via Web3Forms with Honeypot, timing check, and hCaptcha validation
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');

  function showFormStatus(type, message) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    formStatus.hidden = false;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const hpInput = document.getElementById('hp-check');
      // If honeypot checkbox is checked, it's an automated spam bot! Block submission.
      if (hpInput && hpInput.checked) {
        console.warn('Bot submission blocked via Honeypot trap.');
        return;
      }

      // Block instant bot submissions (< 2 seconds after page load)
      if (Date.now() - pageLoadTime < 2000) {
        showFormStatus('error', 'Please wait a moment before submitting the form.');
        return;
      }

      const formData = new FormData(contactForm);
      const accessKey = formData.get('access_key');
      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        showFormStatus('error', 'Contact form is not configured yet (missing Web3Forms access key). Please call (712) 566-2054.');
        return;
      }

      const hCaptchaResponse = contactForm.querySelector('textarea[name="h-captcha-response"]');
      if (hCaptchaResponse && !hCaptchaResponse.value) {
        showFormStatus('error', 'Please complete the captcha verification before sending.');
        return;
      }

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      if (formStatus) {
        formStatus.hidden = true;
      }

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();

        if (response.ok && result.success) {
          showFormStatus('success', 'Thank you! Your message has been sent to Carson Feeders. We will get back to you soon.');
          contactForm.reset();
          if (window.hcaptcha) {
            window.hcaptcha.reset();
          }
        } else {
          showFormStatus('error', result.message || 'Unable to send message right now. Please try again or call (712) 566-2054.');
        }
      } catch (err) {
        showFormStatus('error', 'Network error while sending your message. Please try again or call (712) 566-2054.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }

  // Re-run Lucide icons for dynamically added phone/mail icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 1. Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const isExpanded = navLinks.classList.contains('active');
      mobileBtn.setAttribute('aria-expanded', isExpanded);
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // 2. Navbar Scroll Effect & Hero-to-Header Logo Migration
  const navbar = document.getElementById('navbar');

  function checkScrollState() {
    if (window.scrollY > 260) {
      navbar.classList.add('scrolled');
      document.body.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('scrolled');
      document.body.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', checkScrollState);
  checkScrollState(); // Check immediately on load

  // 3. Automated 5-Year History Milestone & Stewardship Stat Calculator
  // Carson Feeders Inc. was incorporated in 1989.
  const INCORPORATION_YEAR = 1989;
  const currentYear = new Date().getFullYear();
  const yearsPassed = currentYear - INCORPORATION_YEAR; // e.g. 2026 - 1989 = 37 years
  const fiveYearMilestone = Math.floor(yearsPassed / 5) * 5; // Rounds down to 35, 40, 45, etc.

  const historyMilestoneEl = document.getElementById('history-years-milestone');
  if (historyMilestoneEl) {
    historyMilestoneEl.textContent = fiveYearMilestone.toString();
  }

  const heroStatEl = document.getElementById('years-stewardship-stat');
  if (heroStatEl) {
    heroStatEl.textContent = `${fiveYearMilestone}+`;
  }

  // 4. Interactive Gallery Lightbox Modal with Next / Prev Navigation
  const modal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const modalClose = document.getElementById('modal-close');
  const modalNext = document.getElementById('modal-next');
  const modalPrev = document.getElementById('modal-prev');

  // Build gallery items array for sequential Lightbox navigation
  const historyCards = Array.from(document.querySelectorAll('.history-photo-card[data-index]')).slice(0, 14);
  const galleryData = historyCards.map(card => {
    const img = card.querySelector('img');
    const caption = card.querySelector('.history-photo-caption')?.textContent || img?.alt || '';
    return {
      src: img?.src || '',
      alt: img?.alt || '',
      caption: caption
    };
  });

  let currentGalleryIndex = 0;

  function updateLightbox(index) {
    if (galleryData.length === 0) return;
    currentGalleryIndex = (index + galleryData.length) % galleryData.length;
    const item = galleryData[currentGalleryIndex];

    lightboxImg.style.opacity = '0.3';
    setTimeout(() => {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      lightboxCaption.textContent = item.caption;
      if (lightboxCounter) {
        lightboxCounter.textContent = `Photo ${currentGalleryIndex + 1} of ${galleryData.length}`;
      }
      lightboxImg.style.opacity = '1';
    }, 150);
  }

  // Open Lightbox when clicking any historic photo or gallery item
  const allGalleryItems = document.querySelectorAll('.gallery-item');
  allGalleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const idxAttr = item.getAttribute('data-index');
      if (idxAttr !== null && !isNaN(parseInt(idxAttr))) {
        currentGalleryIndex = parseInt(idxAttr);
        updateLightbox(currentGalleryIndex);
      } else {
        const img = item.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxCaption.textContent = img.alt || '';
        if (lightboxCounter) lightboxCounter.textContent = '';
      }
      modal.classList.add('active');
    });
  });

  // Next & Prev button listeners
  if (modalNext) {
    modalNext.addEventListener('click', (e) => {
      e.stopPropagation();
      updateLightbox(currentGalleryIndex + 1);
    });
  }

  if (modalPrev) {
    modalPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      updateLightbox(currentGalleryIndex - 1);
    });
  }

  // Modal Close controls
  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  // Keyboard Navigation: Esc to close, Left Arrow for Prev, Right Arrow for Next
  document.addEventListener('keydown', (e) => {
    if (modal && modal.classList.contains('active')) {
      if (e.key === 'Escape') {
        modal.classList.remove('active');
      } else if (e.key === 'ArrowRight') {
        updateLightbox(currentGalleryIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        updateLightbox(currentGalleryIndex - 1);
      }
    }
  });

  // Set Current Year in Footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = currentYear.toString();
  }
});
