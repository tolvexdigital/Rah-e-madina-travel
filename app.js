(() => {
  'use strict';

  // Official WhatsApp number for Rah-e-Madina Travel (03214869959 -> 923214869959)
  const WHATSAPP_NUMBER = '923214869959';

  /**
   * Opens WhatsApp chat with a pre-filled UTF-8 encoded message.
   */
  function openWhatsApp(message) {
    const encoded = encodeURIComponent(message.trim());
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // Package Catalog matching Economy, 3-Star, 4-Star, and 5-Star tiers across 7, 10, 14 & 21 nights
  const PACKAGES = [
    // Economy
    {
      id: 'eco-7',
      tier: 'economy',
      tierLabel: 'Economy',
      nights: 7,
      title: '7 Nights Economy Umrah Package',
      price: 'PKR 195,000',
      makkahHotel: 'Al Kiswah Towers / Shuttle (1.2 km)',
      madinahHotel: 'Markazia Standard / 650m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'AC Bus', 'Ziyarat']
    },
    {
      id: 'eco-10',
      tier: 'economy',
      tierLabel: 'Economy',
      nights: 10,
      title: '10 Nights Economy Umrah Package',
      price: 'PKR 215,000',
      makkahHotel: 'Al Kiswah Towers / Shuttle (1.2 km)',
      madinahHotel: 'Markazia Standard / 650m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'AC Bus', 'Ziyarat']
    },
    {
      id: 'eco-14',
      tier: 'economy',
      tierLabel: 'Economy',
      nights: 14,
      title: '14 Nights Economy Umrah Package',
      price: 'PKR 238,000',
      makkahHotel: 'Aziziya / Shuttle Hotel (1.5 km)',
      madinahHotel: 'Emaar Royal / 600m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'AC Bus', 'Ziyarat']
    },
    {
      id: 'eco-21',
      tier: 'economy',
      tierLabel: 'Economy',
      nights: 21,
      title: '21 Nights Economy Umrah Package',
      price: 'PKR 268,000',
      makkahHotel: 'Aziziya / Shuttle Hotel (1.5 km)',
      madinahHotel: 'Emaar Royal / 600m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'AC Bus', 'Ziyarat']
    },

    // 3 Star
    {
      id: '3s-7',
      tier: '3-star',
      tierLabel: '3 Star',
      nights: 7,
      title: '7 Nights 3-Star Umrah Package',
      price: 'PKR 235,000',
      makkahHotel: 'Emaar Andalusia / 550m',
      madinahHotel: 'Saja Al Madinah / 350m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'AC Transport', 'Ziyarat']
    },
    {
      id: '3s-10',
      tier: '3-star',
      tierLabel: '3 Star',
      nights: 10,
      title: '10 Nights 3-Star Umrah Package',
      price: 'PKR 258,000',
      makkahHotel: 'Emaar Andalusia / 550m',
      madinahHotel: 'Saja Al Madinah / 350m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'AC Transport', 'Ziyarat']
    },
    {
      id: '3s-14',
      tier: '3-star',
      tierLabel: '3 Star',
      nights: 14,
      title: '14 Nights 3-Star Umrah Package',
      price: 'PKR 285,000',
      makkahHotel: 'Snood Ajyad / 500m',
      madinahHotel: 'Odyssey Al Madinah / 300m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'AC Transport', 'Ziyarat']
    },
    {
      id: '3s-21',
      tier: '3-star',
      tierLabel: '3 Star',
      nights: 21,
      title: '21 Nights 3-Star Umrah Package',
      price: 'PKR 325,000',
      makkahHotel: 'Snood Ajyad / 500m',
      madinahHotel: 'Odyssey Al Madinah / 300m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'AC Transport', 'Ziyarat']
    },

    // 4 Star
    {
      id: '4s-7',
      tier: '4-star',
      tierLabel: '4 Star',
      nights: 7,
      title: '7 Nights 4-Star Umrah Package',
      price: 'PKR 295,000',
      makkahHotel: 'Voco Makkah / 350m',
      madinahHotel: 'Emaar Elite / 200m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'Breakfast', 'Private Transfer']
    },
    {
      id: '4s-10',
      tier: '4-star',
      tierLabel: '4 Star',
      nights: 10,
      title: '10 Nights 4-Star Umrah Package',
      price: 'PKR 335,000',
      makkahHotel: 'Voco Makkah / 350m',
      madinahHotel: 'Emaar Elite / 200m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'Breakfast', 'Private Transfer']
    },
    {
      id: '4s-14',
      tier: '4-star',
      tierLabel: '4 Star',
      nights: 14,
      title: '14 Nights 4-Star Umrah Package',
      price: 'PKR 380,000',
      makkahHotel: 'Elaf Kinda / 250m',
      madinahHotel: 'Dallah Taibah / 180m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'Breakfast', 'Private Transfer']
    },
    {
      id: '4s-21',
      tier: '4-star',
      tierLabel: '4 Star',
      nights: 21,
      title: '21 Nights 4-Star Umrah Package',
      price: 'PKR 445,000',
      makkahHotel: 'Elaf Kinda / 250m',
      madinahHotel: 'Dallah Taibah / 180m',
      inclusions: ['Umrah Visa', 'Return Ticket', 'Breakfast', 'Private Transfer']
    },

    // 5 Star
    {
      id: '5s-7',
      tier: '5-star',
      tierLabel: '5 Star Luxury',
      nights: 7,
      title: '7 Nights 5-Star Executive Package',
      price: 'PKR 415,000',
      makkahHotel: 'Swissotel / Clock Tower (0m Haram)',
      madinahHotel: 'Pullman Zamzam / 100m',
      inclusions: ['Umrah Visa', 'Direct Flight', 'Buffet Breakfast', 'VIP GMC']
    },
    {
      id: '5s-10',
      tier: '5-star',
      tierLabel: '5 Star Luxury',
      nights: 10,
      title: '10 Nights 5-Star Executive Package',
      price: 'PKR 485,000',
      makkahHotel: 'Swissotel / Clock Tower (0m Haram)',
      madinahHotel: 'Pullman Zamzam / 100m',
      inclusions: ['Umrah Visa', 'Direct Flight', 'Buffet Breakfast', 'VIP GMC']
    },
    {
      id: '5s-14',
      tier: '5-star',
      tierLabel: '5 Star Luxury',
      nights: 14,
      title: '14 Nights 5-Star Haram View Package',
      price: 'PKR 565,000',
      makkahHotel: 'Fairmont / Hilton Convention (0m)',
      madinahHotel: 'Anwar Al Madinah Movenpick (50m)',
      inclusions: ['Umrah Visa', 'Direct Flight', 'Buffet Breakfast', 'VIP GMC']
    },
    {
      id: '5s-21',
      tier: '5-star',
      tierLabel: '5 Star Luxury',
      nights: 21,
      title: '21 Nights 5-Star Haram View Package',
      price: 'PKR 690,000',
      makkahHotel: 'Fairmont / Hilton Convention (0m)',
      madinahHotel: 'Anwar Al Madinah Movenpick (50m)',
      inclusions: ['Umrah Visa', 'Direct Flight', 'Buffet Breakfast', 'VIP GMC']
    }
  ];

  let activeTier = 'all';
  let activeNights = 'all';

  const packagesGrid = document.getElementById('packagesGrid');
  const tierTabs = document.querySelectorAll('.tier-tab');
  const durationPills = document.querySelectorAll('.duration-pill');

  function renderPackages() {
    if (!packagesGrid) return;
    const filtered = PACKAGES.filter((pkg) => {
      const tierOk = activeTier === 'all' || pkg.tier === activeTier;
      const nightsOk = activeNights === 'all' || String(pkg.nights) === activeNights;
      return tierOk && nightsOk;
    });

    packagesGrid.innerHTML = filtered
      .map(
        (pkg) => `
      <article class="pkg-card">
        <div>
          <div class="pkg-top">
            <span class="pkg-tier-badge tier-${pkg.tier}">${pkg.tierLabel}</span>
            <span class="pkg-nights">${pkg.nights} Nights</span>
          </div>
          <h3 class="pkg-title">${pkg.title}</h3>
          <div class="pkg-price-row">
            <span class="pkg-price-label">Starting Per Person (Quad)</span>
            <div class="pkg-price">${pkg.price}</div>
          </div>
          <ul class="pkg-hotels">
            <li><strong>Makkah:</strong> ${pkg.makkahHotel}</li>
            <li><strong>Madinah:</strong> ${pkg.madinahHotel}</li>
          </ul>
          <div class="pkg-inclusions">
            ${pkg.inclusions.map((inc) => `<span class="pkg-inc-chip">✓ ${inc}</span>`).join('')}
          </div>
        </div>
        <div class="pkg-actions">
          <button type="button" class="btn btn-whatsapp btn-sm js-book-pkg" data-pkg-id="${pkg.id}">
            Book WhatsApp
          </button>
          <button type="button" class="btn-customize js-custom-pkg" data-pkg-id="${pkg.id}">
            Customize
          </button>
        </div>
      </article>
    `
      )
      .join('');
  }

  function setTierFilter(tier) {
    activeTier = tier;
    tierTabs.forEach((btn) => {
      const isMatch = btn.dataset.tier === tier;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    renderPackages();
  }

  tierTabs.forEach((btn) => {
    btn.addEventListener('click', () => setTierFilter(btn.dataset.tier));
  });

  durationPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeNights = btn.dataset.nights;
      durationPills.forEach((p) => p.classList.toggle('active', p === btn));
      renderPackages();
    });
  });

  // Sync nav dropdown / footer tier links with filter tabs
  document.querySelectorAll('[data-filter-tier]').forEach((link) => {
    link.addEventListener('click', () => {
      setTierFilter(link.dataset.filterTier);
    });
  });

  // Inquiry Modal logic
  const inquiryModal = document.getElementById('inquiryModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const mPackageInput = document.getElementById('mPackage');
  const modalWhatsappForm = document.getElementById('modalWhatsappForm');

  function openModalForPackage(pkg) {
    if (!inquiryModal || !mPackageInput) return;
    mPackageInput.value = `${pkg.title} (${pkg.price})`;
    inquiryModal.classList.add('open');
    inquiryModal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (!inquiryModal) return;
    inquiryModal.classList.remove('open');
    inquiryModal.setAttribute('aria-hidden', 'true');
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (inquiryModal) {
    inquiryModal.addEventListener('click', (e) => {
      if (e.target === inquiryModal) closeModal();
    });
  }

  if (packagesGrid) {
    packagesGrid.addEventListener('click', (e) => {
      const bookBtn = e.target.closest('.js-book-pkg');
      const customBtn = e.target.closest('.js-custom-pkg');
      const targetBtn = bookBtn || customBtn;
      if (!targetBtn) return;

      const pkg = PACKAGES.find((p) => p.id === targetBtn.dataset.pkgId);
      if (!pkg) return;

      if (bookBtn) {
        const msg =
          `Assalam-o-Alaikum Rah-e-Madina Travel!\n` +
          `I would like to book / get details for:\n` +
          `• Package: ${pkg.title}\n` +
          `• Price: ${pkg.price} (Starting)\n` +
          `• Makkah: ${pkg.makkahHotel}\n` +
          `• Madinah: ${pkg.madinahHotel}\n` +
          `Please share available dates and next steps.`;
        openWhatsApp(msg);
      } else if (customBtn) {
        openModalForPackage(pkg);
      }
    });
  }

  if (modalWhatsappForm) {
    modalWhatsappForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pkgName = mPackageInput.value;
      const city = document.getElementById('mCity').value;
      const room = document.getElementById('mRoom').value;
      const date = document.getElementById('mDate').value;
      const pax = document.getElementById('mPassengers').value;
      const name = document.getElementById('mName').value.trim();
      const phone = document.getElementById('mPhone').value.trim();

      const msg =
        `Assalam-o-Alaikum Rah-e-Madina Travel!\n` +
        `Custom Umrah Package Request:\n` +
        `• Package: ${pkgName}\n` +
        `• Departure City: ${city}\n` +
        `• Room Sharing: ${room}\n` +
        `• Travel Date: ${date}\n` +
        `• Passengers: ${pax}\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}`;

      closeModal();
      openWhatsApp(msg);
    });
  }

  // Hero Instant Package Inquiry Form -> WhatsApp
  const heroForm = document.getElementById('heroWhatsappForm');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const city = document.getElementById('hCity').value;
      const date = document.getElementById('hDate').value;
      const hotel = document.getElementById('hHotel').value;
      const nights = document.getElementById('hNights').value;
      const name = document.getElementById('hName').value.trim();
      const phone = document.getElementById('hPhone').value.trim();

      const msg =
        `Assalam-o-Alaikum Rah-e-Madina Travel!\n` +
        `New Umrah Package Inquiry:\n` +
        `• Departure City: ${city}\n` +
        `• Travel Date: ${date}\n` +
        `• Hotel Category: ${hotel}\n` +
        `• Duration: ${nights}\n` +
        `• Name: ${name}\n` +
        `• Contact: ${phone}`;
      openWhatsApp(msg);
    });
  }

  // Departure City Pills -> WhatsApp
  document.querySelectorAll('.city-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const city = btn.dataset.city;
      const msg = `Assalam-o-Alaikum Rah-e-Madina Travel, please share latest Umrah packages and flight options departing from ${city}.`;
      openWhatsApp(msg);
    });
  });

  // Generic [data-wa-msg] buttons (Special offers & Services)
  document.querySelectorAll('[data-wa-msg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openWhatsApp(btn.dataset.waMsg);
    });
  });

  // Floating WhatsApp Chat Widget
  const waFab = document.getElementById('waFab');
  const waPopup = document.getElementById('waPopup');
  const waPopupClose = document.getElementById('waPopupClose');
  const waWidgetForm = document.getElementById('waWidgetForm');
  const waWidgetInput = document.getElementById('waWidgetInput');

  function toggleWaPopup(forceState) {
    if (!waPopup) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : !waPopup.classList.contains('open');
    waPopup.classList.toggle('open', isOpen);
    waPopup.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen && waWidgetInput) {
      waWidgetInput.focus();
    }
  }

  if (waFab) {
    waFab.addEventListener('click', () => toggleWaPopup());
  }
  if (waPopupClose) {
    waPopupClose.addEventListener('click', () => toggleWaPopup(false));
  }

  document.querySelectorAll('.wa-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      openWhatsApp(chip.dataset.quickText);
    });
  });

  if (waWidgetForm) {
    waWidgetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = (waWidgetInput.value || '').trim() || 'Assalam-o-Alaikum Rah-e-Madina Travel, I need information about Umrah packages.';
      waWidgetInput.value = '';
      openWhatsApp(text);
    });
  }

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Set default date inputs to today + 14 days
  const defaultDate = new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0];
  ['hDate', 'mDate'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = defaultDate;
  });

  // Initial render
  renderPackages();
})();
