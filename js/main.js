/**
 * Mubarak Arabian Mandi House (@Kachiguda, Hyderabad)
 * Client-Side Interactive Menu with Unique Dish Photography, Portion Variant Selector, & WhatsApp Table Booking Engine
 * Complies with PRD Section 3, 4, 5 & 6 (DPDP Act 2023 client-side transit)
 */

const RESTAURANT_WHATSAPP_NUMBER = '918096808181';

document.addEventListener('DOMContentLoaded', () => {
  initMobileDrawer();
  initLiveHoursStatus();
  initInteractiveMenu();
  initBookingEngine();
});

/* ==========================================================================
   1. Mobile Drawer Navigation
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
   2. Operating Hours Status (Monday – Sunday, 12:00 PM – 12:30 AM IST)
   ========================================================================== */
function initLiveHoursStatus() {
  const badge = document.getElementById('liveHoursBadge');
  if (!badge) return;

  try {
    const now = new Date();
    const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
    const istDate = new Date(istString);
    const totalMinutes = istDate.getHours() * 60 + istDate.getMinutes();

    // Open from 12:00 PM (720) to 12:30 AM (30 mins past midnight)
    const isOpen = totalMinutes >= 720 || totalMinutes <= 30;
    if (isOpen) {
      badge.innerHTML = `<span class="status-dot open" aria-hidden="true"></span>Open Now · Until 12:30 AM`;
    } else {
      badge.innerHTML = `<span class="status-dot closed" aria-hidden="true"></span>Opens Daily at 12:00 PM`;
    }
  } catch (e) {
    // Keep default fallback
  }
}

/* ==========================================================================
   3. Icon Helper (Zero Emojis)
   ========================================================================== */
function renderSpiceIcon(spiceLevel) {
  if (spiceLevel === 'Spicy') {
    return `<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
  }
  if (spiceLevel === 'Medium') {
    return `<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2"/></svg>`;
  }
  return `<svg class="icon-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`;
}

/* ==========================================================================
   4. Interactive Digital Menu (Unique Dish Cards + Interactive Portions)
   ========================================================================== */
function initInteractiveMenu() {
  const menuGrid = document.getElementById('menuGridContainer');
  if (!menuGrid || typeof MENU_ITEMS === 'undefined') return;

  const searchInput = document.getElementById('menuSearchInput');
  const categoryTabs = document.querySelectorAll('.category-tab');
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
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: var(--bg-surface); border: 1px dashed var(--gold-hairline); border-radius: var(--radius-md);">
          <h3 style="font-size: var(--text-lg); margin-bottom: 8px;">No dishes match your filter</h3>
          <p style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: 16px;">Try clearing your search or switching back to All Offerings.</p>
          <button type="button" class="btn btn-outline-dark btn-sm" onclick="window.resetMenuFilters()">Reset Filters</button>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered
      .map((item) => {
        const spiceClass = item.spiceLevel === 'Spicy' ? 'spicy' : '';
        const defaultVariant = item.variants[0];
        const minPrice = Math.min(...item.variants.map((v) => v.price));
        const maxPrice = Math.max(...item.variants.map((v) => v.price));
        const priceRangeDisplay =
          minPrice === maxPrice
            ? `₹${minPrice.toLocaleString('en-IN')}`
            : `₹${defaultVariant.price.toLocaleString('en-IN')}`;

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

        return `
          <article class="menu-card" data-dish-id="${escapeHtml(item.id)}">
            <div class="menu-card-media">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy">
              <span class="menu-card-media-tag">${escapeHtml(item.subCategory)}</span>
            </div>
            <div class="menu-card-content">
              <div>
                <div class="menu-card-header">
                  <span class="fssai-mark ${item.isVeg ? 'veg' : 'non-veg'}" title="${item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}" aria-label="${item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
                  <div class="dish-title-wrap">
                    <h4 class="dish-name">${escapeHtml(item.name)}</h4>
                    ${item.tag ? `<div class="dish-subcat">${escapeHtml(item.tag)}</div>` : ''}
                  </div>
                  <div class="dish-price">${priceRangeDisplay}</div>
                </div>
                <p class="dish-desc">${escapeHtml(item.description)}</p>
                <div class="portion-pills-group" role="group" aria-label="Select portion for ${escapeHtml(item.name)}">
                  ${variantButtonsHtml}
                </div>
              </div>
              <div class="dish-meta-row">
                <span class="spice-pill ${spiceClass}">${renderSpiceIcon(item.spiceLevel)} ${escapeHtml(item.spiceLevel)}</span>
                <button
                  type="button"
                  class="btn btn-outline-dark btn-sm add-note-btn"
                  data-dish-name="${escapeHtml(item.name)}"
                  data-selected-portion="${escapeHtml(defaultVariant.portion)}"
                  data-selected-price="${defaultVariant.price}"
                  onclick="window.addDishToBookingNote(this)"
                >
                  Add to Note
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

  categoryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeCategory = tab.getAttribute('data-category');
      renderMenu();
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
    categoryTabs.forEach((t) => t.classList.toggle('active', t.getAttribute('data-category') === 'all'));
    dietButtons.forEach((b) => {
      b.classList.remove('active', 'veg-active', 'nonveg-active');
      if (b.getAttribute('data-diet') === 'all') b.classList.add('active');
    });
    renderMenu();
  };

  window.jumpToMenuCategory = (catId) => {
    const targetTab = document.querySelector(`.category-tab[data-category="${catId}"]`);
    if (targetTab) targetTab.click();
    const menuSection = document.getElementById('menu');
    if (menuSection) menuSection.scrollIntoView({ behavior: 'smooth' });
  };

  renderMenu();
}

/* ==========================================================================
   5. WhatsApp Table Booking Engine (PRD Section 4 & Section 6 Compliant)
   ========================================================================== */
function initBookingEngine() {
  const form = document.getElementById('table-booking-form');
  if (!form) return;

  const dateInput = document.getElementById('book_date');
  const guestInput = document.getElementById('guest_count');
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

  if (guestInput) guestInput.addEventListener('input', evaluateCohortRules);
  if (seatingInput) seatingInput.addEventListener('change', evaluateCohortRules);
  evaluateCohortRules();

  form.addEventListener('submit', submitBooking);
}

function submitBooking(event) {
  event.preventDefault();
  clearAllFormErrors();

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

  const phoneRegex = /^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$/;
  if (!phoneRegex.test(phone)) {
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
        <h3 id="modalHeading">WhatsApp Reservation Ready</h3>
        <p style="font-size: var(--text-sm); color: var(--text-light-muted); margin-top: 4px;">
          Zero-Database Direct WhatsApp Handshake · No Advance Fee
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
          <div style="background: rgba(122, 35, 46, 0.08); border: 1px solid var(--burgundy); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 16px; font-size: var(--text-sm); color: var(--espresso-dark);">
            <strong>Phone Confirmation Note:</strong> Parties over 10 guests or Private Dining Room (PDR) requests also require a quick phone confirmation at <strong>+91 80968 08181</strong>.
          </div>
        ` : ''}

        <p style="font-size: var(--text-xs); color: var(--text-muted); margin-bottom: 16px;">
          Reserved tables are held for 15–20 minutes past your slot during peak hours (7:30 PM – 10:30 PM).
        </p>

        <div style="display: flex; flex-direction: column; gap: 10px;">
          <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="width: 100%;">
            Open WhatsApp &amp; Send Request
          </a>
          <a href="tel:+918096808181" class="btn btn-outline-dark" style="width: 100%;">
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
   6. Utilities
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
