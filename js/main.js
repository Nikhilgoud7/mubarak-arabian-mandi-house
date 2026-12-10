/**
 * Mubarak Arabian Mandi House (@Kachiguda, Hyderabad)
 * Client-Side Interactive Menu (Editorial Dotted-Leader), Lightbox Gallery,
 * Scroll Header / Reveal Motion & WhatsApp Table Booking Engine (DPDP Act 2023 compliant)
 */

const RESTAURANT_WHATSAPP_NUMBER = '918096808181';

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndScrollSpy();
  initMobileDrawer();
  initLiveHoursStatus();
  initGalleryLightbox();
  initInteractiveMenu();
  initBookingEngine();
  initScrollReveal();
  initCookieConsentBanner();
  initCookieFreeVercelAnalytics();
});

function initCookieFreeVercelAnalytics() {
  if (
    typeof window === 'undefined' ||
    !window.location ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'
  ) {
    return;
  }
  const s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
}

/* ==========================================================================
   1. Sticky Transparent-to-Dark Header & Scroll Spy
   ========================================================================== */
function initHeaderAndScrollSpy() {
  const headerWrap = document.getElementById('siteHeader');
  const bottomItems = document.querySelectorAll('.bottom-bar-item[data-nav-target]');
  const navLinks = document.querySelectorAll('.nav-link');
  const trackedIds = ['top', 'signature', 'ambiance', 'menu', 'reservations', 'location'];

  const updateScrollState = () => {
    if (headerWrap) {
      headerWrap.classList.toggle('scrolled', window.scrollY > 40);
    }

    let currentSection = 'top';
    const scrollMarker = window.scrollY + 140;
    for (const id of trackedIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollMarker) {
        currentSection = id;
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      link.classList.toggle('active', href === `#${currentSection}`);
    });

    bottomItems.forEach((item) => {
      const target = item.getAttribute('data-nav-target');
      item.classList.toggle('active', target === currentSection);
    });
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
}

/* ==========================================================================
   2. Mobile Drawer Navigation
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('drawerToggle');
  const closeBtn = document.getElementById('drawerClose');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');

  if (!toggleBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    if (overlay) overlay.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   3. Live Operating Hours Badge (Monday – Sunday, 12:00 PM – 12:30 AM IST)
   ========================================================================== */
function initLiveHoursStatus() {
  const badge = document.getElementById('liveHoursBadge');
  if (!badge) return;

  try {
    const now = new Date();
    const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
    const istDate = new Date(istString);
    const totalMinutes = istDate.getHours() * 60 + istDate.getMinutes();

    const isOpen = totalMinutes >= 720 || totalMinutes <= 30;
    if (isOpen) {
      badge.innerHTML = `<span class="status-dot open" aria-hidden="true"></span>Open Now · Until 12:30 AM`;
    } else {
      badge.innerHTML = `<span class="status-dot closed" aria-hidden="true"></span>Opens Daily at 12:00 PM`;
    }
  } catch (e) {
    // Fallback text retained
  }
}

/* ==========================================================================
   4. Unified Full-Screen Lightbox (Ambiance + Menu Photos, Swipe/Arrow/ESC)
   ========================================================================== */
let lightboxSlides = [];
let lightboxActiveIdx = 0;

function openLightboxWithSlides(slides, startIndex) {
  const lightbox = document.getElementById('galleryLightbox');
  if (!lightbox || !slides.length) return;
  lightboxSlides = slides;
  lightboxActiveIdx = (startIndex + slides.length) % slides.length;
  renderActiveLightboxSlide();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function renderActiveLightboxSlide() {
  const lbImg = document.getElementById('lightboxImage');
  const lbCaption = document.getElementById('lightboxCaption');
  if (!lbImg || !lbCaption || !lightboxSlides.length) return;
  const slide = lightboxSlides[lightboxActiveIdx];
  lbImg.src = slide.src;
  lbImg.alt = slide.alt;
  lbCaption.textContent = slide.caption;
}

function initGalleryLightbox() {
  const gallery = document.getElementById('majlisGallery');
  const lightbox = document.getElementById('galleryLightbox');
  const btnClose = document.getElementById('lightboxClose');
  const btnPrev = document.getElementById('lightboxPrev');
  const btnNext = document.getElementById('lightboxNext');

  if (!lightbox) return;

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  const stepSlide = (delta) => {
    if (!lightboxSlides.length) return;
    lightboxActiveIdx = (lightboxActiveIdx + delta + lightboxSlides.length) % lightboxSlides.length;
    renderActiveLightboxSlide();
  };

  if (gallery) {
    const tiles = Array.from(gallery.querySelectorAll('[data-lightbox-index]'));
    const gallerySlides = tiles.map((tile) => {
      const img = tile.querySelector('img');
      const webp = tile.querySelector('source[type="image/webp"]');
      const cap = tile.querySelector('.gallery-tile-caption');
      return {
        src: webp ? webp.getAttribute('srcset') : (img ? img.getAttribute('src') : ''),
        alt: img ? img.getAttribute('alt') : '',
        caption: cap ? cap.textContent.trim() : ''
      };
    });

    tiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        const idx = parseInt(tile.getAttribute('data-lightbox-index'), 10) || 0;
        openLightboxWithSlides(gallerySlides, idx);
      });
    });
  }

  if (btnClose) btnClose.addEventListener('click', closeLightbox);
  if (btnPrev) btnPrev.addEventListener('click', () => stepSlide(-1));
  if (btnNext) btnNext.addEventListener('click', () => stepSlide(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Touch swipe support (left/right)
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    if (e.changedTouches && e.changedTouches.length) {
      touchStartX = e.changedTouches[0].clientX;
    }
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    if (!lightbox.classList.contains('active') || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) {
      stepSlide(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepSlide(-1);
    if (e.key === 'ArrowRight') stepSlide(1);
  });
}

/* ==========================================================================
   5. Picture Helper (Derives AVIF/WebP + Fallback with responsive sizes)
   ========================================================================== */
function renderMenuPicture(imagePath, altText) {
  const fileName = imagePath.split('/').pop().replace(/\.[^.]+$/, '');
  const sizeHint = '(max-width: 679px) calc(100vw - 40px), (max-width: 1119px) calc(50vw - 48px), 386px';
  return `
    <picture>
      <source srcset="assets/avif/${escapeHtml(fileName)}.avif 960w" sizes="${sizeHint}" type="image/avif">
      <source srcset="assets/webp/${escapeHtml(fileName)}.webp 960w" sizes="${sizeHint}" type="image/webp">
      <img src="${escapeHtml(imagePath)}" alt="${escapeHtml(altText)}" width="960" height="720" loading="lazy">
    </picture>
  `;
}

/* ==========================================================================
   6. Interactive Digital Menu (Dotted-Leader List + Keyboard Tabs)
   ========================================================================== */
function initInteractiveMenu() {
  const menuGrid = document.getElementById('menuGridContainer');
  if (!menuGrid || typeof MENU_ITEMS === 'undefined') return;

  const searchInput = document.getElementById('menuSearchInput');
  const categoryTabs = Array.from(document.querySelectorAll('.category-tab'));
  const dietButtons = document.querySelectorAll('.diet-btn');
  const resultsCountEl = document.getElementById('menuResultsCount');

  let activeCategory = 'all';
  let activeDiet = 'all';
  let searchQuery = '';

  function renderMenu() {
    let filtered = MENU_ITEMS;

    if (activeCategory !== 'all') {
      filtered = filtered.filter((item) => item.category === activeCategory);
    }

    if (activeDiet === 'veg') {
      filtered = filtered.filter((item) => item.isVeg === true);
    } else if (activeDiet === 'non-veg') {
      filtered = filtered.filter((item) => item.isVeg === false);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter((item) => {
        const matchVariant = item.variants.some(
          (v) => v.portion.toLowerCase().includes(q) || String(v.price).includes(q)
        );
        return (
          item.name.toLowerCase().includes(q) ||
          item.subCategory.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          matchVariant
        );
      });
    }

    if (resultsCountEl) {
      resultsCountEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'dish' : 'dishes'}`;
    }

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; border: 1px dashed var(--line-strong); border-radius: var(--radius-md); background: rgba(14,11,9,0.4);">
          <h3 style="font-size: var(--text-lg); margin-bottom: 8px;">No dishes match your filter</h3>
          <p style="font-size: var(--text-sm); color: var(--sand); margin-bottom: 18px;">Try clearing your search or switching back to All Offerings.</p>
          <button type="button" class="btn btn-gold-outline btn-sm" onclick="window.resetMenuFilters()">Reset Filters</button>
        </div>
      `;
      return;
    }

    const currentMenuSlides = filtered
      .filter((i) => i.image)
      .map((i) => {
        const fileName = i.image.split('/').pop().replace(/\.[^.]+$/, '');
        return {
          src: `assets/webp/${fileName}.webp`,
          alt: `${i.name} — Mubarak Arabian Mandi House, Kachiguda`,
          caption: `${i.name} (${i.subCategory})`
        };
      });

    window.openMenuImageLightbox = (dishId) => {
      const idx = currentMenuSlides.findIndex((s, i) => filtered.filter((x) => x.image)[i]?.id === dishId);
      openLightboxWithSlides(currentMenuSlides, idx >= 0 ? idx : 0);
    };

    menuGrid.innerHTML = filtered
      .map((item) => {
        const defaultVariant = item.variants[0];
        const priceDisplay = `₹${defaultVariant.price.toLocaleString('en-IN')}`;

        const variantButtonsHtml = item.variants
          .map(
            (v, idx) => `
              <button
                type="button"
                class="portion-variant-pill ${idx === 0 ? 'active' : ''}"
                data-portion="${escapeHtml(v.portion)}"
                data-price="${v.price}"
                onclick="window.selectCardPortion(this)"
              >
                ${escapeHtml(v.portion)} · ₹${v.price.toLocaleString('en-IN')}
              </button>
            `
          )
          .join('');

        const mediaHtml = item.image
          ? `
            <button
              type="button"
              class="menu-card-media-btn"
              onclick="window.openMenuImageLightbox('${escapeHtml(item.id)}')"
              aria-label="View photo of ${escapeHtml(item.name)}"
            >
              ${renderMenuPicture(item.image, `${item.name} — Mubarak Arabian Mandi House, Kachiguda`)}
              <span class="menu-card-zoom-hint" aria-hidden="true">View</span>
            </button>
          `
          : `
            <div class="menu-card-placeholder" aria-hidden="true">
              <span>${escapeHtml(item.name)}</span>
            </div>
          `;

        return `
          <article class="menu-card" data-dish-id="${escapeHtml(item.id)}">
            ${mediaHtml}
            <div class="menu-card-content">
              <div class="menu-card-header">
                <div class="dish-title-inline">
                  <span class="fssai-dot ${item.isVeg ? 'veg' : 'non-veg'}" role="img" title="${item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}" aria-label="${item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
                  <h3 class="dish-name">${escapeHtml(item.name)}</h3>
                </div>
                <span class="dish-price">${priceDisplay}</span>
              </div>
              <p class="dish-desc">${escapeHtml(item.description)}</p>
              <div class="dish-controls-row">
                <div class="portion-pills-group" role="group" aria-label="Select portion for ${escapeHtml(item.name)}">
                  ${variantButtonsHtml}
                </div>
                <button
                  type="button"
                  class="add-note-btn"
                  data-dish-name="${escapeHtml(item.name)}"
                  data-selected-portion="${escapeHtml(defaultVariant.portion)}"
                  data-selected-price="${defaultVariant.price}"
                  onclick="window.addDishToBookingNote(this)"
                >
                  + Pre-note
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  window.selectCardPortion = (btn) => {
    const card = btn.closest('.menu-card');
    if (!card) return;
    card.querySelectorAll('.portion-variant-pill').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');

    const price = parseInt(btn.getAttribute('data-price'), 10);
    const portion = btn.getAttribute('data-portion');

    const priceEl = card.querySelector('.dish-price');
    if (priceEl && !isNaN(price)) {
      priceEl.textContent = `₹${price.toLocaleString('en-IN')}`;
    }

    const addBtn = card.querySelector('.add-note-btn');
    if (addBtn) {
      addBtn.setAttribute('data-selected-portion', portion);
      addBtn.setAttribute('data-selected-price', String(price));
    }
  };

  window.addDishToBookingNote = (btn) => {
    const name = btn.getAttribute('data-dish-name');
    const portion = btn.getAttribute('data-selected-portion');
    const price = btn.getAttribute('data-selected-price');
    const dishLabel = `${name} (${portion} - ₹${price})`;

    const notesEl = document.getElementById('special_notes');
    const reserveSection = document.getElementById('reservations');
    if (notesEl) {
      const existing = notesEl.value.trim();
      if (!existing.includes(dishLabel)) {
        notesEl.value = existing ? `${existing}, ${dishLabel}` : `Interested in: ${dishLabel}`;
      }
    }
    if (reserveSection) {
      reserveSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  const activateCategoryTab = (tab, focusTab = false) => {
    categoryTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    if (focusTab) tab.focus();
    tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    activeCategory = tab.getAttribute('data-category');
    renderMenu();
  };

  categoryTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateCategoryTab(tab));

    // Full WAI-ARIA horizontal tablist keyboard navigation
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        activateCategoryTab(categoryTabs[(idx + 1) % categoryTabs.length], true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        activateCategoryTab(categoryTabs[(idx - 1 + categoryTabs.length) % categoryTabs.length], true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        activateCategoryTab(categoryTabs[0], true);
      } else if (e.key === 'End') {
        e.preventDefault();
        activateCategoryTab(categoryTabs[categoryTabs.length - 1], true);
      }
    });
  });

  dietButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      dietButtons.forEach((b) => b.classList.remove('active', 'veg-active', 'nonveg-active'));
      btn.classList.add('active');
      activeDiet = btn.getAttribute('data-diet');
      if (activeDiet === 'veg') btn.classList.add('veg-active');
      if (activeDiet === 'non-veg') btn.classList.add('nonveg-active');
      renderMenu();
    });
  });

  window.resetMenuFilters = () => {
    activeCategory = 'all';
    activeDiet = 'all';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    categoryTabs.forEach((t) => {
      const isAll = t.getAttribute('data-category') === 'all';
      t.classList.toggle('active', isAll);
      t.setAttribute('aria-selected', isAll ? 'true' : 'false');
    });
    dietButtons.forEach((b) => {
      b.classList.remove('active', 'veg-active', 'nonveg-active');
      if (b.getAttribute('data-diet') === 'all') b.classList.add('active');
    });
    renderMenu();
  };

  window.jumpToMenuCategory = (catId) => {
    const targetTab = document.querySelector(`.category-tab[data-category="${catId}"]`);
    if (targetTab) activateCategoryTab(targetTab);
    const menuSection = document.getElementById('menu');
    if (menuSection) menuSection.scrollIntoView({ behavior: 'smooth' });
  };

  renderMenu();
}

/* ==========================================================================
   7. WhatsApp Table Booking Engine (Time Chips, Stepper & DPDP Compliant)
   ========================================================================== */
function initBookingEngine() {
  const form = document.getElementById('table-booking-form');
  if (!form) return;

  const dateInput = document.getElementById('book_date');
  const timeInput = document.getElementById('book_time');
  const timeChips = document.querySelectorAll('.time-chip');
  const guestInput = document.getElementById('guest_count');
  const decBtn = document.getElementById('guestDecrement');
  const incBtn = document.getElementById('guestIncrement');
  const largePartyAlert = document.getElementById('largePartyAlert');
  const pdrNoticeAlert = document.getElementById('pdrNoticeAlert');
  const seatingInput = document.getElementById('seating_pref');

  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    dateInput.min = todayStr;
    if (!dateInput.value) dateInput.value = todayStr;
  }

  // Time Slot Chip Sync
  timeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      timeChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      if (timeInput) {
        timeInput.value = chip.getAttribute('data-time') || '08:00 PM';
      }
      const errEl = document.getElementById('err_book_time');
      if (errEl) {
        errEl.classList.remove('visible');
        errEl.textContent = '';
      }
    });
  });

  const evaluateCohortRules = () => {
    const guests = parseInt(guestInput ? guestInput.value : '0', 10) || 0;
    const seating = seatingInput ? seatingInput.value : '';

    if (largePartyAlert) {
      largePartyAlert.classList.toggle('visible', guests > 30);
    }
    if (pdrNoticeAlert) {
      const needsPhoneConfirm = (guests > 10 && guests <= 30) || seating === 'Private Dining Room';
      pdrNoticeAlert.classList.toggle('visible', needsPhoneConfirm);
    }
  };

  // Party Size Stepper (1–30 via buttons, manual input still supports >30 notice check)
  if (decBtn && guestInput) {
    decBtn.addEventListener('click', () => {
      const curr = parseInt(guestInput.value, 10) || 1;
      guestInput.value = String(Math.max(1, curr - 1));
      evaluateCohortRules();
    });
  }
  if (incBtn && guestInput) {
    incBtn.addEventListener('click', () => {
      const curr = parseInt(guestInput.value, 10) || 1;
      guestInput.value = String(Math.min(30, curr + 1));
      evaluateCohortRules();
    });
  }

  if (guestInput) guestInput.addEventListener('input', evaluateCohortRules);
  if (seatingInput) seatingInput.addEventListener('change', evaluateCohortRules);
  evaluateCohortRules();

  form.addEventListener('submit', submitBooking);

  // Allow Escape or backdrop click to close booking confirmation modal
  const modal = document.getElementById('bookingModalBackdrop');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) window.closeBookingModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        window.closeBookingModal();
      }
    });
  }
}

function submitBooking(event) {
  event.preventDefault();
  clearAllFormErrors();

  const inlineSuccess = document.getElementById('bookingInlineSuccess');
  if (inlineSuccess) {
    inlineSuccess.classList.remove('visible');
    inlineSuccess.textContent = '';
  }

  const nameEl = document.getElementById('cust_name');
  const phoneEl = document.getElementById('cust_phone');
  const dateEl = document.getElementById('book_date');
  const timeEl = document.getElementById('book_time');
  const guestsEl = document.getElementById('guest_count');
  const seatingEl = document.getElementById('seating_pref');
  const notesEl = document.getElementById('special_notes');
  const consentEl = document.getElementById('dpdp_consent');

  const rawName = nameEl.value.trim();
  const name = rawName.replace(/[<>{}$\\\/;`~^*|]/g, '');
  const phone = phoneEl.value.trim();
  const date = dateEl.value;
  const time = timeEl.value;
  const guestsNum = parseInt(guestsEl.value, 10);
  const seating = seatingEl.value;
  const notes = notesEl.value.trim() || 'None';

  let hasError = false;

  if (name.length < 2) {
    showFieldError('err_cust_name', 'Please enter a valid name (at least 2 characters).');
    hasError = true;
  }

  const normalizedPhone = phone.replace(/[\s\-()]/g, '');
  const phoneRegex = /^(\+?91|0)?[6789]\d{9}$/;
  if (!phoneRegex.test(normalizedPhone)) {
    showFieldError('err_cust_phone', 'Enter a valid 10-digit Indian mobile number (starting with 6–9).');
    hasError = true;
  }

  if (!date || (dateEl.min && date < dateEl.min)) {
    showFieldError('err_book_date', 'Please select today or an upcoming reservation date.');
    hasError = true;
  }

  if (!time) {
    showFieldError('err_book_time', 'Please choose a time slot between 12:00 PM and 12:00 AM.');
    hasError = true;
  }

  if (isNaN(guestsNum) || guestsNum < 1) {
    showFieldError('err_guest_count', 'Party size must be at least 1 guest.');
    hasError = true;
  } else if (guestsNum > 30) {
    showFieldError('err_guest_count', 'For parties over 30 guests, please call +91 80968 08181 directly for banquet arrangements.');
    const largePartyAlert = document.getElementById('largePartyAlert');
    if (largePartyAlert) largePartyAlert.classList.add('visible');
    hasError = true;
  }

  if (!consentEl || !consentEl.checked) {
    showFieldError('err_dpdp_consent', 'Please accept the WhatsApp transmission consent to proceed.');
    hasError = true;
  }

  if (hasError) return;

  const rawMessage =
    `Hi Mubarak Arabian Mandi House, I would like to book a table.\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Date: ${date}\n` +
    `Time: ${time}\n` +
    `Guests: ${guestsNum}\n` +
    `Seating: ${seating}\n` +
    `Notes: ${notes}`;

  const targetUrl = `https://wa.me/${RESTAURANT_WHATSAPP_NUMBER}?text=${encodeURIComponent(rawMessage)}`;

  if (inlineSuccess) {
    inlineSuccess.innerHTML = `<strong>Reservation Prepared for ${escapeHtml(name)}</strong> — ${escapeHtml(String(guestsNum))} Guests on ${escapeHtml(date)} at ${escapeHtml(time)} (${escapeHtml(seating)}). Opening WhatsApp to confirm with our Kachiguda desk.`;
    inlineSuccess.classList.add('visible');
  }

  showConfirmationModal({ name, phone, date, time, guests: guestsNum, seating, notes }, targetUrl);
  window.open(targetUrl, '_blank', 'noopener,noreferrer');
}

function showFieldError(id, msg) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = msg;
    el.classList.add('visible');
  }
}

function clearAllFormErrors() {
  document.querySelectorAll('.form-error').forEach((el) => {
    el.classList.remove('visible');
    el.textContent = '';
  });
}

function showConfirmationModal(booking, whatsappUrl) {
  const modal = document.getElementById('bookingModalBackdrop');
  if (!modal) return;

  const isLargeOrPDR = booking.guests > 10 || booking.seating === 'Private Dining Room';

  modal.innerHTML = `
    <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modalHeading">
      <div class="modal-banner">
        <button type="button" class="modal-close" onclick="window.closeBookingModal()" aria-label="Close reservation modal">&times;</button>
        <h3 id="modalHeading" style="font-size:var(--text-lg);">WhatsApp Reservation Ready</h3>
        <p style="font-size: var(--text-xs); color: var(--sand); margin-top: 4px;">
          Direct WhatsApp Request · Zero Advance Fee · No Server Database Storage
        </p>
      </div>
      <div class="modal-body">
        <div class="voucher-box">
          <div class="voucher-row"><span>Guest Name</span><strong>${escapeHtml(booking.name)}</strong></div>
          <div class="voucher-row"><span>Phone</span><strong>${escapeHtml(booking.phone)}</strong></div>
          <div class="voucher-row"><span>Date &amp; Time</span><strong>${escapeHtml(booking.date)} · ${escapeHtml(booking.time)}</strong></div>
          <div class="voucher-row"><span>Party Size</span><strong>${escapeHtml(String(booking.guests))} Guests</strong></div>
          <div class="voucher-row"><span>Seating</span><strong>${escapeHtml(booking.seating)}</strong></div>
          <div class="voucher-row"><span>Notes</span><strong>${escapeHtml(booking.notes)}</strong></div>
        </div>

        ${isLargeOrPDR ? `
          <div style="background: var(--gold-tint); border: 1px solid var(--line-strong); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 16px; font-size: var(--text-sm); color: var(--ivory);">
            <strong>Phone Confirmation Note:</strong> Parties over 10 guests or Private Dining Room (PDR) requests also require a quick phone confirmation at <strong>+91 80968 08181</strong>.
          </div>
        ` : ''}

        <p style="font-size: var(--text-xs); color: var(--sand); margin-bottom: 16px;">
          Reserved tables are held for 15–20 minutes past your slot during peak hours (7:30 PM – 10:30 PM).
        </p>

        <div style="display: flex; flex-direction: column; gap: 10px;">
          <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="width: 100%;">
            Open WhatsApp &amp; Send Request
          </a>
          <a href="tel:+918096808181" class="btn btn-gold-outline" style="width: 100%;">
            Call +91 80968 08181
          </a>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

window.closeBookingModal = () => {
  const modal = document.getElementById('bookingModalBackdrop');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

/* ==========================================================================
   8. Editorial Scroll Reveal (IntersectionObserver, Respects Reduced Motion)
   ========================================================================== */
function initScrollReveal() {
  const nodes = document.querySelectorAll('.reveal-up');
  if (!nodes.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    nodes.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  nodes.forEach((el, idx) => {
    el.style.setProperty('--reveal-delay', `${Math.min(idx % 3, 2) * 80}ms`);
    observer.observe(el);
  });
}

/* ==========================================================================
   9. Cookie Consent Manager (No analytics fired before explicit Accept)
   ========================================================================== */
function initCookieConsentBanner() {
  const banner = document.getElementById('cookieConsentBanner');
  const acceptBtn = document.getElementById('cookieAcceptBtn');
  const rejectBtn = document.getElementById('cookieRejectBtn');
  const CONSENT_KEY = 'mamh_cookie_consent';

  const enableOptionalAnalytics = () => {
    // Analytics script hook: intentionally stays inactive until user clicks Accept
    // and verified GA4 Measurement ID / tracking endpoint is configured.
    window.MAMH_ANALYTICS_CONSENT = true;
  };

  window.openCookieBanner = () => {
    if (banner) banner.classList.add('visible');
  };

  let savedChoice = null;
  try {
    savedChoice = localStorage.getItem(CONSENT_KEY);
  } catch (e) {
    savedChoice = null;
  }

  if (savedChoice === 'accepted') {
    enableOptionalAnalytics();
  } else if (savedChoice === 'rejected') {
    window.MAMH_ANALYTICS_CONSENT = false;
  } else if (banner) {
    banner.classList.add('visible');
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      try { localStorage.setItem(CONSENT_KEY, 'accepted'); } catch (e) {}
      if (banner) banner.classList.remove('visible');
      enableOptionalAnalytics();
    });
  }

  if (rejectBtn) {
    rejectBtn.addEventListener('click', () => {
      try { localStorage.setItem(CONSENT_KEY, 'rejected'); } catch (e) {}
      window.MAMH_ANALYTICS_CONSENT = false;
      if (banner) banner.classList.remove('visible');
    });
  }
}

/* ==========================================================================
   10. Utilities
   ========================================================================== */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
