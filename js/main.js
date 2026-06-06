/* ============================================
   SRC SPORTS ACADEMY - Main JavaScript
   Pentecost University | Web Design Project
   ============================================ */

// Global state for initial load
let isInitialLoad = true;

// ── Visitor Counter ──────────────────────────
function updateVisitorCounter() {
  const key = 'src_academy_visits';
  let count = parseInt(localStorage.getItem(key) || '1247', 10);
  count += 1;
  localStorage.setItem(key, count);
  // Ensure the element exists before trying to update it
  const visitorCountElement = document.getElementById('visitor-count');
  if (visitorCountElement) {
    visitorCountElement.textContent = count.toLocaleString();
  }
}

// ── Preloader Handler ─────────────────────────
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader && isInitialLoad) {
    preloader.style.transition = 'opacity 0.8s ease';
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
      preloader.remove(); // Remove from DOM after fading out
    }, 800);
    isInitialLoad = false;
  } else if (preloader) {
    preloader.remove(); // If not initial load, remove it immediately (e.g., if navigating directly to a sub-page)
  }
}

// ── AJAX Content Loader ───────────────────────
async function loadContent(url, pushState = true) {
  // Show a light loading indicator
  const ajaxLoader = document.createElement('div');
  ajaxLoader.id = 'ajax-loader';
  ajaxLoader.style.position = 'fixed';
  ajaxLoader.style.top = '0';
  ajaxLoader.style.left = '0';
  ajaxLoader.style.width = '100%';
  ajaxLoader.style.height = '100%';
  ajaxLoader.style.background = 'rgba(0,0,0,0.7)';
  ajaxLoader.style.zIndex = '9999';
  ajaxLoader.style.display = 'flex';
  ajaxLoader.style.alignItems = 'center';
  ajaxLoader.style.justifyContent = 'center';
  ajaxLoader.innerHTML = '<div style="border: 4px solid var(--primary); border-top: 4px solid transparent; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite;"></div>';
  document.body.appendChild(ajaxLoader);

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch content');

    const text = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, 'text/html');
    const mainContent = doc.querySelector('main#main-content');

    if (!mainContent) {
      throw new Error('Page content did not include a main#main-content section');
    }

    const newMainContent = mainContent.innerHTML;
    const newTitle = doc.querySelector('title')?.textContent || document.title;

    document.querySelector('main#main-content').innerHTML = newMainContent;
    document.title = newTitle;

    if (pushState) {
      history.pushState({ path: url }, newTitle, url);
    }

    // Re-initialize scripts for new content
    initPageSpecificScripts();
    setActiveNav(); // Update active nav link

    // Scroll to top of main content
    window.scrollTo({ top: 0, behavior: 'smooth' });

  } catch (error) {
    console.error('Error loading page content:', error);
    if (window.location.protocol === 'file:') {
      window.location.href = url;
      return;
    }
  } finally {
    ajaxLoader.remove(); // Hide loading indicator
  }
}

// ── Hamburger Menu ────────────────────────────
function initHamburger() {
  const btn = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!btn || !mobileNav) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    mobileNav.classList.toggle('open');
    btn.setAttribute('aria-expanded', btn.classList.contains('active'));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !mobileNav.contains(e.target)) {
      btn.classList.remove('active');
      mobileNav.classList.remove('open');
    }
  });
}

// ── Active Nav Link ───────────────────────────
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    // Compare only the filename part for active state
    if (href && href.split('/').pop() === path) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
}

// ── Scroll Effects ────────────────────────────
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  const scrollBtn = document.querySelector('.scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      if (navbar) navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
      if (scrollBtn) scrollBtn.classList.add('show');
    } else {
      if (navbar) navbar.style.boxShadow = '';
      if (scrollBtn) scrollBtn.classList.remove('show');
    }
  });

  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ── Fade-Up on Scroll ─────────────────────────
function initFadeObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ── jQuery Search ─────────────────────────────
function initSearch() {
  const pages = [
    { name: 'Home', url: 'index.html', desc: 'Landing page' },
    { name: 'About', url: 'about.html', desc: 'About the academy' },
    { name: 'Blog', url: 'blog.html', desc: 'News & updates' },
    { name: 'Register', url: 'register.html', desc: 'Sign up / Newsletter' },
    { name: 'New Activities', url: 'activities.html', desc: 'Wrestling, Taekwondo, Judo, Volleyball' },
    { name: 'Book Online', url: 'book.html', desc: 'Book a training session' },
    { name: 'Events', url: 'events.html', desc: 'Fixtures & schedules' },
    { name: 'Football', url: 'index.html#sports', desc: 'Sports program' },
    { name: 'Rugby', url: 'index.html#sports', desc: 'Sports program' },
    { name: 'Table Tennis', url: 'index.html#sports', desc: 'Sports program' },
    { name: 'Gymnastics', url: 'index.html#sports', desc: 'Sports program' },
    { name: 'Wrestling', url: 'activities.html', desc: 'New activity' },
    { name: 'Taekwondo', url: 'activities.html', desc: 'New activity' },
    { name: 'Judo', url: 'activities.html', desc: 'New activity' },
    { name: 'Volleyball', url: 'activities.html', desc: 'New activity' },
  ];

  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input || !results) return;

  input.addEventListener('input', function () {
    const q = this.value.trim().toLowerCase();
    results.innerHTML = '';

    if (q.length < 2) {
      results.style.display = 'none';
      return;
    }

    const filtered = pages.filter(p =>
      p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      results.innerHTML = '<div class="search-result-item"><span>No results found</span></div>';
    } else {
      filtered.forEach(p => {
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.innerHTML = `
          <div>
            <a href="${p.url}">📄 ${p.name}</a><br>
            <span>${p.desc}</span>
          </div>`;
        results.appendChild(item);
      });
    }
    results.style.display = 'block';
  });

  document.addEventListener('click', function (e) {
    if (!input.contains(e.target) && !results.contains(e.target)) {
      results.style.display = 'none';
    }
  });
}

// ── Event Filters + Modal ─────────────────────
function initEventFilters() {
  const buttons = document.querySelectorAll('.event-filter-btn');
  const cards = document.querySelectorAll('.event-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      buttons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.dataset.filter;
      cards.forEach(card => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.style.display = matches ? '' : 'none';
      });
    });
  });
}

function getReservationStorage() {
  return JSON.parse(localStorage.getItem('eventReservations') || '{}');
}

function saveReservationStorage(data) {
  localStorage.setItem('eventReservations', JSON.stringify(data));
}

function getEventKey(card) {
  return (card.dataset.eventId || card.dataset.title || '')
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// ── Booking Reference Helper ─────────────────
function generateBookingRef() {
  // Compact, mostly-unique booking reference for front-end confirmations
  return 'SRC-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2,8).toUpperCase();
}

function getAvailableSeats(card) {
  const baseSeats = parseInt(card.dataset.seats || '0', 10);
  const reserved = parseInt(getReservationStorage()[getEventKey(card)] || '0', 10);
  return Math.max(0, baseSeats - reserved);
}

function updateEventCardSeats(card) {
  const available = getAvailableSeats(card);
  const seatCount = card.querySelector('.event-seat-count');
  if (seatCount) seatCount.textContent = available;
  const bookBtn = card.querySelector('.event-book-btn');
  if (!bookBtn) return;
  if (available === 0) {
    bookBtn.textContent = 'Sold Out';
    bookBtn.disabled = true;
    bookBtn.classList.add('btn-disabled');
  } else {
    bookBtn.textContent = 'Reserve Spot';
    bookBtn.disabled = false;
    bookBtn.classList.remove('btn-disabled');
  }
}

function updateAllEventSeats() {
  document.querySelectorAll('.event-card').forEach(updateEventCardSeats);
}

function initEventModal() {
  const modal = document.getElementById('event-modal');
  if (!modal) return;

  const modalHero = modal.querySelector('#modal-hero');
  const modalCategory = modal.querySelector('#modal-category');
  const modalTitle = modal.querySelector('#modal-title');
  const modalDescription = modal.querySelector('#modal-description');
  const modalDate = modal.querySelector('#modal-date');
  const modalTime = modal.querySelector('#modal-time');
  const modalVenue = modal.querySelector('#modal-venue');
  const modalTicket = modal.querySelector('#modal-ticket');
  const modalOrganizer = modal.querySelector('#modal-organizer');
  const modalSeats = modal.querySelector('#modal-seats');
  const modalGallery = modal.querySelector('#modal-gallery');
  const closeButtons = modal.querySelectorAll('[data-modal-close]');
  const modalBookButton = modal.querySelector('#modal-book-now');
  const bookingSection = modal.querySelector('#modal-booking');
  const bookingForm = modal.querySelector('#modal-booking-form');
  const bookingError = modal.querySelector('#booking-error');
  const bookingSuccess = modal.querySelector('#booking-success');
  const bookingSuccessText = modal.querySelector('#booking-success-text');
  const bookingToast = document.getElementById('booking-toast');
  const bookingToastMessage = document.getElementById('booking-toast-message');
  const bookingToastClose = document.getElementById('booking-toast-close');
  let activeCard = null;

  function showBookingSection() {
    bookingSection.classList.remove('hidden');
    bookingForm.classList.remove('hidden');
    bookingSuccess.classList.add('hidden');
    modalBookButton.textContent = 'Confirm Reservation';
    const firstInput = document.getElementById('booking-name');
    firstInput?.focus();
  }

  function hideBookingSection() {
    bookingSection.classList.add('hidden');
    bookingForm.classList.remove('hidden');
    bookingSuccess.classList.add('hidden');
    modalBookButton.textContent = 'Book Now';
  }

  function resetBookingForm() {
    bookingForm.reset();
    bookingSuccess.classList.add('hidden');
    bookingError.classList.add('hidden');
    bookingForm.classList.remove('hidden');
    modalBookButton.textContent = 'Book Now';
  }

  function openModal(card, showBooking = false) {
    activeCard = card;
    const imageUrl = card.querySelector('img')?.src;
    // build gallery first (if provided)
    const galleryCsv = (card.dataset.gallery || '').trim();
    const gallery = galleryCsv ? galleryCsv.split(',').map(s => s.trim()) : [];
    modalGallery.innerHTML = '';
    if (gallery.length) {
      gallery.forEach((src, idx) => {
        const thumb = document.createElement('img');
        thumb.className = 'modal-thumb';
        thumb.src = src;
        thumb.alt = `${card.dataset.title} image ${idx + 1}`;
        thumb.loading = 'lazy';
        thumb.addEventListener('click', () => {
          modalHero.style.backgroundImage = `url('${src}')`;
          modalGallery.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
        });
        modalGallery.appendChild(thumb);
      });
      // set hero to first gallery image
      modalHero.style.backgroundImage = `url('${gallery[0]}')`;
      // mark first active
      modalGallery.querySelectorAll('.modal-thumb')[0]?.classList.add('active');
    } else {
      modalHero.style.backgroundImage = imageUrl ? `url('${imageUrl}')` : 'none';
    }
    modalCategory.textContent = card.dataset.category.replace(/-/g, ' ').toUpperCase();
    modalTitle.textContent = card.dataset.title;
    modalDescription.textContent = card.dataset.description;
    modalDate.textContent = card.dataset.date;
    modalTime.textContent = card.dataset.time;
    modalVenue.textContent = card.dataset.venue;
    modalTicket.textContent = card.dataset.ticket;
    // extra fields
    modalOrganizer.textContent = card.dataset.organizer || '—';
    const availableSeats = getAvailableSeats(card);
    modalSeats.textContent = availableSeats;
    const ticketSelect = modal.querySelector('#booking-tickets');
    if (ticketSelect) {
      ticketSelect.innerHTML = '';
      for (let i = 1; i <= Math.min(4, Math.max(1, availableSeats)); i += 1) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `${i} ticket${i > 1 ? 's' : ''}`;
        ticketSelect.appendChild(option);
      }
    }
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    resetBookingForm();

    if (availableSeats === 0) {
      bookingError.textContent = 'This event is sold out. Please choose another event.';
      bookingError.classList.remove('hidden');
      bookingForm.classList.add('hidden');
      modalBookButton.textContent = 'Closed';
    }

    if (showBooking && availableSeats > 0) {
      showBookingSection();
    } else {
      hideBookingSection();
    }
  }

  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    resetBookingForm();
  }

  document.querySelectorAll('.event-detail-btn').forEach(button => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const card = button.closest('.event-card');
      if (!card) return;
      openModal(card, false);
    });
  });

  document.querySelectorAll('.event-book-btn').forEach(button => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const card = button.closest('.event-card');
      if (!card) return;
      openModal(card, true);
    });
  });

  closeButtons.forEach(button => button.addEventListener('click', closeModal));

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('show')) {
      closeModal();
    }
  });

  modalBookButton.addEventListener('click', () => {
    if (bookingSection.classList.contains('hidden')) {
      if (activeCard && getAvailableSeats(activeCard) === 0) {
        bookingError.textContent = 'This event is sold out. Please choose another event.';
        bookingError.classList.remove('hidden');
        return;
      }
      showBookingSection();
      return;
    }
    bookingForm.requestSubmit();
  });

  if (bookingToastClose) {
    bookingToastClose.addEventListener('click', () => {
      bookingToast?.classList.remove('show');
    });
  }

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }

    const name = document.getElementById('booking-name').value.trim();
    const email = document.getElementById('booking-email').value.trim();
    const ticketCount = document.getElementById('booking-tickets').value;

    const requested = parseInt(ticketCount, 10) || 1;
    const availableSeats = getAvailableSeats(activeCard);
    if (requested > availableSeats) {
      bookingError.textContent = `Only ${availableSeats} seat${availableSeats === 1 ? '' : 's'} are available.`;
      bookingError.classList.remove('hidden');
      return;
    }

    bookingError.classList.add('hidden');
    const reservations = getReservationStorage();
    const eventKey = getEventKey(activeCard);
    reservations[eventKey] = (parseInt(reservations[eventKey] || '0', 10) + requested).toString();
    saveReservationStorage(reservations);

    // Save reservation details with a booking reference for traceability
    const bookingRef = generateBookingRef();
    const record = {
      ref: bookingRef,
      event: eventKey,
      title: activeCard.dataset.title,
      name,
      email,
      tickets: requested,
      note: document.getElementById('booking-note')?.value || '',
      time: new Date().toISOString()
    };
    const records = JSON.parse(localStorage.getItem('eventReservationDetails') || '[]');
    records.push(record);
    localStorage.setItem('eventReservationDetails', JSON.stringify(records));

    const remaining = getAvailableSeats(activeCard);
    modalSeats.textContent = remaining;
    updateAllEventSeats();

    bookingSuccessText.textContent = `Thank you, ${name}! Your reservation for ${activeCard.dataset.title} is confirmed (${requested} ticket${requested === 1 ? '' : 's'}). Confirmation will be sent to ${email}. Booking ref: ${bookingRef}`;
    bookingForm.classList.add('hidden');
    bookingSuccess.classList.remove('hidden');
    modalBookButton.textContent = 'Done';
    if (bookingToast && bookingToastMessage) {
      bookingToastMessage.textContent = `Reservation confirmed: ${requested} ticket${requested === 1 ? '' : 's'} for ${activeCard.dataset.title}.`;
      bookingToast.classList.add('show');
      bookingToastClose?.focus();
      setTimeout(() => bookingToast.classList.remove('show'), 4200);
    }
  });
}

function initEventFeatures() {
  initEventFilters();
  updateAllEventSeats();
  initEventModal();
}

function initQuickReservationForm() {
  const form = document.getElementById('quick-reserve-form');
  if (!form) return;

  const eventSelect = form.querySelector('#quick-event-select');
  const ticketSelect = form.querySelector('#quick-ticket-count');
  const availabilityBox = document.getElementById('quick-seat-availability');
  const messageBox = document.getElementById('quick-reserve-message');
  const eventCards = Array.from(document.querySelectorAll('.event-card'));
  const cardMap = eventCards.reduce((map, card) => {
    map[getEventKey(card)] = card;
    return map;
  }, {});

  function renderTicketOptions(available) {
    ticketSelect.innerHTML = '';
    if (available <= 0) {
      ticketSelect.innerHTML = '<option value="">Sold out</option>';
      ticketSelect.disabled = true;
      return;
    }
    ticketSelect.disabled = false;
    for (let i = 1; i <= Math.min(4, available); i += 1) {
      const option = document.createElement('option');
      option.value = i;
      option.textContent = `${i} ticket${i > 1 ? 's' : ''}`;
      ticketSelect.appendChild(option);
    }
  }

  function updateAvailability() {
    const selectedKey = eventSelect.value;
    if (!selectedKey) {
      availabilityBox.textContent = 'Choose an event to see availability.';
      ticketSelect.innerHTML = '<option value="">Select event first</option>';
      ticketSelect.disabled = true;
      return;
    }

    const card = cardMap[selectedKey];
    const available = card ? getAvailableSeats(card) : 0;
    availabilityBox.textContent = `${available} seat${available === 1 ? '' : 's'} available`;
    renderTicketOptions(available);
  }

  function showMessage(text, isError = true) {
    messageBox.textContent = text;
    messageBox.style.display = 'block';
    messageBox.style.color = isError ? '#f87171' : '#34d399';
    messageBox.style.borderColor = isError ? 'rgba(248,113,113,0.2)' : 'rgba(52,211,153,0.2)';
    messageBox.style.background = isError ? 'rgba(248,113,113,0.08)' : 'rgba(52,211,153,0.08)';
  }

  function hideMessage() {
    messageBox.textContent = '';
    messageBox.style.display = 'none';
  }

  eventSelect.addEventListener('change', () => {
    hideMessage();
    updateAvailability();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    hideMessage();

    const name = form.querySelector('#quick-name');
    const email = form.querySelector('#quick-email');
    const phone = form.querySelector('#quick-phone');

    if (!eventSelect.value) {
      showMessage('Please select an event before reserving seats.');
      return;
    }

    if (!name.value.trim() || !email.value.trim() || !phone.value.trim()) {
      showMessage('Please complete all required fields so we can confirm your reservation.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      showMessage('Please enter a valid email address.');
      return;
    }

    const card = cardMap[eventSelect.value];
    if (!card) {
      showMessage('The selected event could not be found. Please choose another event.');
      return;
    }

    const available = getAvailableSeats(card);
    const requested = parseInt(ticketSelect.value, 10) || 1;

    if (available === 0) {
      showMessage('This event is sold out. Please choose another event.');
      return;
    }

    if (requested > available) {
      showMessage(`Sorry, only ${available} seat${available === 1 ? '' : 's'} are available for this event.`);
      return;
    }

    const reservations = getReservationStorage();
    const currentReserved = parseInt(reservations[eventSelect.value] || '0', 10);
    reservations[eventSelect.value] = (currentReserved + requested).toString();
    saveReservationStorage(reservations);

    updateAllEventSeats();
    updateAvailability();

    showMessage(`Reservation confirmed! ${requested} ticket${requested === 1 ? '' : 's'} booked for ${eventSelect.options[eventSelect.selectedIndex].text}. We will send details to ${email.value.trim()}.`, false);
    form.reset();
    updateAvailability();
  });
}

// ── FAQ Accordion ─────────────────────────────
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').classList.remove('open');
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.classList.add('open');
      }
    });
  });
}

// ── Multi-Step Booking Form ───────────────────
function initBookingSteps() {
  let currentStep = 0;
  const steps = document.querySelectorAll('.form-step');
  const stepItems = document.querySelectorAll('.step-item');
  const nextBtns = document.querySelectorAll('.next-step');
  const prevBtns = document.querySelectorAll('.prev-step');

  function showStep(n, scroll = true) {
    steps.forEach((s, i) => {
      s.classList.toggle('active', i === n);
    });
    stepItems.forEach((s, i) => {
      s.classList.remove('active', 'done');
      if (i < n) s.classList.add('done');
      if (i === n) s.classList.add('active');
    });
    currentStep = n;
    if (scroll) {
      window.scrollTo({ top: document.querySelector('.steps-bar')?.offsetTop - 80 || 0, behavior: 'smooth' });
    }
  }

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep) && currentStep < steps.length - 1) {
        showStep(currentStep + 1, true);
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep > 0) showStep(currentStep - 1);
    });
  });

  if (steps.length) showStep(0, false); // Don't scroll on initial load
}

function validateStep(step) {
  const stepEl = document.querySelectorAll('.form-step')[step];
  if (!stepEl) return true;
  let valid = true;

  stepEl.querySelectorAll('[required]').forEach(field => {
    const err = field.closest('.form-group')?.querySelector('.error-msg');
    if (!field.value.trim()) {
      field.classList.add('invalid');
      if (err) err.classList.add('show');
      valid = false;
    } else {
      field.classList.remove('invalid');
      if (err) err.classList.remove('show');
    }
  });
  return valid;
}

// ── Registration Form Validation ──────────────
function initRegForm() {
  const form = document.getElementById('reg-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      const err = field.closest('.form-group')?.querySelector('.error-msg');
      if (!field.value.trim()) {
        field.classList.add('invalid');
        if (err) err.classList.add('show');
        valid = false;
      } else {
        field.classList.remove('invalid');
        if (err) err.classList.remove('show');
      }
    });

    // Email validation
    const email = form.querySelector('#email');
    if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add('invalid');
      const err = email.closest('.form-group')?.querySelector('.error-msg');
      if (err) { err.textContent = 'Enter a valid email address'; err.classList.add('show'); }
      valid = false;
    }

    if (valid) {
      const captchaChecked = document.getElementById('captcha-check')?.checked;
      if (!captchaChecked) {
        alert('Please verify you are not a robot.');
        return;
      }
      document.getElementById('form-success')?.classList.remove('hidden');
      form.reset();
      form.style.display = 'none';
    }
  });

  // Real-time validation clear
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.classList.remove('invalid');
      field.closest('.form-group')?.querySelector('.error-msg')?.classList.remove('show');
    });
  });
}

// ── Book Form ─────────────────────────────────
function initBookForm() {
  const form = document.getElementById('book-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (validateStep(document.querySelectorAll('.form-step').length - 1)) {
      const ref = generateBookingRef();
      const bookSuccessEl = document.getElementById('book-success');
      if (bookSuccessEl) {
        bookSuccessEl.classList.remove('hidden');
        const p = bookSuccessEl.querySelector('p');
        if (p) p.innerHTML += `<br><strong>Booking reference:</strong> ${ref}`;
      }
      // Optionally store the quick booking for records
      const records = JSON.parse(localStorage.getItem('eventReservationDetails') || '[]');
      records.push({ ref, type: 'booking-form', time: new Date().toISOString() });
      localStorage.setItem('eventReservationDetails', JSON.stringify(records));
      form.style.display = 'none';
    }
  });
}

// ── CAPTCHA Mock ──────────────────────────────
function initCaptcha() {
  document.querySelectorAll('.captcha-refresh').forEach(btn => {
    btn.addEventListener('click', () => {
      alert('CAPTCHA refreshed! (Simulated)');
    });
  });
}

// ── Cookie Consent & Analytics Stub ───────────
function enableAnalytics() {
  // Placeholder: load analytics only after consent
  // Example: inject GA/gtag script here when moving to production
  window.__src_analytics_enabled = true;
  console.info('Analytics enabled (stub)');
}

function initCookieConsent() {
  try {
    const consent = localStorage.getItem('src_cookie_consent');
    if (consent === 'granted') {
      enableAnalytics();
      return;
    }

    const banner = document.createElement('div');
    banner.className = 'cookie-consent';
    banner.innerHTML = `<p>We use cookies to improve site experience and analytics. By continuing you agree to our <a href="/privacy.html">privacy policy</a>.</p>`;
    const accept = document.createElement('button');
    accept.className = 'btn btn-primary';
    accept.textContent = 'Accept';
    const dismiss = document.createElement('button');
    dismiss.className = 'btn btn-outline';
    dismiss.textContent = 'Dismiss';
    const controls = document.createElement('div');
    controls.appendChild(dismiss);
    controls.appendChild(accept);
    banner.appendChild(controls);
    document.body.appendChild(banner);

    accept.addEventListener('click', () => {
      localStorage.setItem('src_cookie_consent', 'granted');
      enableAnalytics();
      banner.remove();
    });

    dismiss.addEventListener('click', () => {
      localStorage.setItem('src_cookie_consent', 'dismissed');
      banner.remove();
    });
  } catch (e) {
    console.warn('Cookie consent init failed', e);
  }
}

// ── Carousel Handler ──────────────────────────
function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const inner = carousel.querySelector('.carousel-inner');
    const slides = inner.querySelectorAll('.carousel-item');
    if (!slides.length) return;
    
    let index = 0;
    let autoSlideInterval;
    const effect = carousel.dataset.effect || 'slide';
    const autoplay = carousel.dataset.autoplay === 'true' || carousel.dataset.autoplay === undefined;
    const interval = parseInt(carousel.dataset.interval || '5000', 10);

    // Build indicators (dots) for professional style carousels
    const dotsContainer = carousel.querySelector('.carousel-dots');
    let dots = [];
    if (dotsContainer) {
      slides.forEach((s, i) => {
        const btn = document.createElement('button');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        btn.className = i === 0 ? 'active' : '';
        btn.addEventListener('click', () => {
          index = i;
          updateSlide();
          resetAutoSlide();
        });
        dotsContainer.appendChild(btn);
        dots.push(btn);
      });
    }

    const updateSlide = () => {
      if (effect === 'fade') {
        slides.forEach((s, i) => s.classList.toggle('active', i === index));
      } else {
        inner.style.transform = `translateX(-${index * 100}%)`;
      }
    };

    carousel.querySelectorAll('[data-carousel-button]').forEach(button => {
      button.addEventListener('click', () => {
        const offset = button.dataset.carouselButton === "next" ? 1 : -1;
        index += offset;

        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        updateSlide();
        resetAutoSlide();
      });
    });

    const startAutoSlide = () => {
      if (!autoplay) return;
      autoSlideInterval = setInterval(() => {
        index = (index + 1) % slides.length;
        updateSlide();
      }, interval);
    };

    const resetAutoSlide = () => {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    };

    startAutoSlide();
    carousel.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
    carousel.addEventListener('mouseleave', startAutoSlide);

    // Keyboard navigation and focus pause for accessibility
    carousel.tabIndex = 0;
    carousel.addEventListener('focusin', () => clearInterval(autoSlideInterval));
    carousel.addEventListener('focusout', startAutoSlide);
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        index = (index - 1 + slides.length) % slides.length;
        updateSlide();
        resetAutoSlide();
      } else if (e.key === 'ArrowRight') {
        index = (index + 1) % slides.length;
        updateSlide();
        resetAutoSlide();
      }
    });

    // Touch / swipe support (simple)
    let startX = 0;
    let isTouch = false;
    carousel.addEventListener('touchstart', (e) => { isTouch = true; startX = e.touches[0].clientX; clearInterval(autoSlideInterval); });
    carousel.addEventListener('touchend', (e) => {
      if (!isTouch) return;
      const endX = e.changedTouches[0].clientX;
      const diff = endX - startX;
      if (Math.abs(diff) > 40) {
        index = diff > 0 ? (index - 1 + slides.length) % slides.length : (index + 1) % slides.length;
        updateSlide();
      }
      isTouch = false;
      resetAutoSlide();
    });

    // Initialize aria-hidden and active classes
    slides.forEach((s, i) => {
      if (effect === 'fade') {
        s.classList.toggle('active', i === 0);
      } else {
        s.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
      }
    });
  });
}

// ── Video Interactivity ───────────────────────
function initVideoInteractivity() {
  document.querySelectorAll('.video-wrapper').forEach(wrapper => {
    const video = wrapper.querySelector('video');
    const overlay = wrapper.querySelector('.video-overlay');

    if (!video || !overlay) return;

    // Toggle play/pause on overlay click
    overlay.addEventListener('click', () => {
      if (video.paused) {
        video.play().catch(error => {
          console.error("Video playback failed. Ensure the MP4 file exists in the /videos folder.", error);
          alert("Video file not found. Please ensure your 'videos' folder contains the required MP4 files (e.g., videos/football-highlights.mp4).");
        });
      } else {
        video.pause();
      }
    });

    // Toggle overlay visibility based on video state
    video.addEventListener('play', () => {
      overlay.classList.add('hidden');
    });

    video.addEventListener('pause', () => {
      overlay.classList.remove('hidden');
    });

    video.addEventListener('ended', () => {
      overlay.classList.remove('hidden');
      video.currentTime = 0; // Reset video to start
    });
  });
}

// ── Initialize Page-Specific Scripts ──────────
// This function will be called on initial load and after AJAX content loads
function initPageSpecificScripts() {
  initFadeObserver();
  initCarousels();
  initFAQ();
  initActivityEffects();
  initEventFeatures();
  initBookingSteps();
  initRegForm();
  initBookForm();
  initQuickReservationForm();
  initNewsRotator();
  initCookieConsent();
  initVideoInteractivity(); // Call the new video interactivity function
  initCaptcha();
}

// ── News Rotator for About Page ────────────
function initNewsRotator() {
  const slider = document.querySelector('.news-slider');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('.news-slide'));
  const dots = Array.from(slider.querySelectorAll('.news-dot'));
  let currentIndex = 0;
  let interval = null;

  function updateSlide(index) {
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === index);
    });
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });
    currentIndex = index;
  }

  function nextSlide() {
    updateSlide((currentIndex + 1) % slides.length);
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      updateSlide(idx);
      if (interval) {
        clearInterval(interval);
        interval = setInterval(nextSlide, 6500);
      }
    });
  });

  slider.addEventListener('mouseenter', () => {
    if (interval) clearInterval(interval);
  });

  slider.addEventListener('mouseleave', () => {
    if (interval) clearInterval(interval);
    interval = setInterval(nextSlide, 6500);
  });

  updateSlide(0);
  interval = setInterval(nextSlide, 6500);
}

// ── Activity Hover / Tilt Effects ────────────
function initActivityEffects() {
  document.querySelectorAll('.activity-card').forEach(card => {
    const wrap = card.querySelector('.activity-img-wrap');
    if (!wrap) return;

    function handleMove(e) {
      const rect = wrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width; // -0.5 .. 0.5
      const dy = (e.clientY - cy) / rect.height;
      const rotY = dx * 8; // degrees
      const rotX = -dy * 6;
      wrap.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
      wrap.style.transition = 'transform 0.08s ease';
    }

    function handleLeave() {
      wrap.style.transform = '';
      wrap.style.transition = 'transform 0.35s cubic-bezier(.2,.9,.3,1)';
    }

    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseleave', handleLeave);
    card.addEventListener('touchstart', () => { wrap.style.transition = 'transform 0.18s ease'; });
  });
}

// ── Event Delegation for Internal Links ───────
function initPageListeners() {
  const isLocalFile = window.location.protocol === 'file:';

  document.addEventListener('click', function(event) {
    const target = event.target.closest('a');
    if (!target) return;

    // Do not intercept external links or special buttons
    if (target.hasAttribute('target') || target.classList.contains('nav-book-btn')) return;

    // If the page is served locally via file://, allow normal browser navigation
    if (isLocalFile) return;

    if (target.hostname === window.location.hostname) {
      event.preventDefault();
      loadContent(target.href);
    }
  });
}

// ── Handle Browser History (Back/Forward) ─────
window.addEventListener('popstate', function(event) {
  // Load content for the new state, but don't push state again
  loadContent(location.pathname, false);
});

// ── Init All ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateVisitorCounter();
  initHamburger();
  setActiveNav();
  initScrollEffects();
  initSearch();
  initPageSpecificScripts(); // Call page-specific scripts for initial content
  initPageListeners(); // Set up AJAX navigation
});

window.addEventListener('load', () => {
  initPreloader();
});