import { store } from './store/AppStore.js';
import { formatRp } from './data/mockData.js';
import { renderActiveModal, renderPushNotifBanner } from './components/ui.js';
import {
  renderSplashScreen,
  renderHomeScreen,
  renderCinemasScreen,
  renderCinemaDetailScreen,
  renderSearchScreen,
  renderProfileScreen,
  renderNotificationsScreen,
} from './screens/coreScreens.js';
import {
  renderLoginScreen,
  renderRegisterScreen,
  renderCreatePasswordScreen,
  renderWelcomeScreen,
} from './screens/authScreens.js';
import {
  renderMovieDetailScreen,
  renderSeatSelectionScreen,
  renderOrderSummaryScreen,
  renderPaymentQrisScreen,
} from './screens/bookingScreens.js';
import { renderTicketsScreen, renderTicketDetailScreen } from './screens/ticketScreens.js';
import {
  renderEligibilityScreen,
  renderRefundSummaryScreen,
  renderCancelProcessingScreen,
  renderCancelSuccessScreen,
  renderCancelFailedScreen,
  renderTixCreditScreen,
} from './screens/cancelScreens.js';

const root = document.getElementById('root');
let countdownInterval = null;
let processingTimers = [];
let splashTimer = null;
let isLeavingSplash = false;

function clearProcessingTimers() {
  processingTimers.forEach((t) => clearTimeout(t));
  processingTimers = [];
}

function transitionFromSplash() {
  if (store.state.route.name !== 'splash' || isLeavingSplash) return;
  isLeavingSplash = true;
  if (splashTimer) {
    clearTimeout(splashTimer);
    splashTimer = null;
  }
  const el = document.getElementById('splashScreen');
  if (el) el.classList.add('leaving');
  setTimeout(() => {
    isLeavingSplash = false;
    if (store.state.route.name === 'splash') {
      store.navigate('login', {}, { resetHistory: true });
    }
  }, 400);
}

function scheduleSplashAutoAdvance() {
  if (splashTimer) clearTimeout(splashTimer);
  isLeavingSplash = false;
  splashTimer = setTimeout(() => {
    transitionFromSplash();
  }, 2000);
}

function renderStatusBar(routeName) {
  const mode =
    routeName === 'splash'
      ? 'splash'
      : routeName === 'movie_detail'
      ? 'transparent'
      : 'light';

  return `
    <div class="ios-status-bar ${mode}">
      <span>15.04</span>
      <div class="status-icons">
        <span style="letter-spacing:-1px;font-weight:800">•••</span>
        <span style="font-weight:700;font-size:11px">5G</span>
        <span class="battery-icon"><span class="battery-fill"></span></span>
      </div>
    </div>
  `;
}

function renderScreenContent(state) {
  switch (state.route.name) {
    case 'splash':
      return renderSplashScreen();
    case 'home':
      return renderHomeScreen(state);
    case 'cinemas':
      return renderCinemasScreen(state);
    case 'cinema_detail':
      return renderCinemaDetailScreen(state);
    case 'search':
      return renderSearchScreen(state);
    case 'profile':
      return renderProfileScreen(state);
    case 'notifications':
      return renderNotificationsScreen(state);
    case 'login':
      return renderLoginScreen(state);
    case 'register':
      return renderRegisterScreen(state);
    case 'create_password':
      return renderCreatePasswordScreen(state);
    case 'welcome':
      return renderWelcomeScreen();
    case 'movie_detail':
      return renderMovieDetailScreen(state);
    case 'seat_selection':
      return renderSeatSelectionScreen(state);
    case 'order_summary':
      return renderOrderSummaryScreen(state);
    case 'payment_qris':
      return renderPaymentQrisScreen(state);
    case 'tickets':
      return renderTicketsScreen(state);
    case 'ticket_detail':
      return renderTicketDetailScreen(state);
    case 'cancel_eligibility':
      return renderEligibilityScreen(state);
    case 'cancel_refund':
      return renderRefundSummaryScreen(state);
    case 'cancel_processing':
      return renderCancelProcessingScreen(state);
    case 'cancel_success':
      return renderCancelSuccessScreen(state);
    case 'cancel_failed':
      return renderCancelFailedScreen(state);
    case 'tix_credit':
      return renderTixCreditScreen(state);
    default:
      return renderHomeScreen(state);
  }
}

function renderDemoSidebar(state) {
  return `
    <aside class="demo-sidebar" aria-label="Panel Kontrol Demo">
      <span class="demo-sidebar-badge">GROUP 6 · PRODUCT DEV</span>
      <div>
        <h2>TIX ID Interactive Prototype</h2>
        <p>
          Prototype mobile (390×844) dengan fitur baru <strong>Cancel-to-Credit</strong> terintegrasi penuh ke alur pemesanan &amp; dompet <strong>TIX ID Credit</strong>.
        </p>
      </div>

      <div class="demo-stat-box">
        <span>Saldo TIX ID Credit</span>
        <strong>${formatRp(state.tixCreditBalance)}</strong>
      </div>

      <div class="demo-group">
        <div class="demo-group-label">Pintasan Demo Cepat</div>
        <div class="demo-btn-row">
          <button class="demo-btn" data-action="demo-jump" data-target="splash">01. Splash</button>
          <button class="demo-btn" data-action="demo-jump" data-target="guest_home">02. Guest Home</button>
          <button class="demo-btn" data-action="demo-jump" data-target="logged_home">03. Logged Home</button>
          <button class="demo-btn" data-action="demo-jump" data-target="tickets">04. Tiket Aktif</button>
        </div>
        <button class="demo-btn primary" data-action="demo-jump" data-target="cancel_avengers">
          ▶ Uji Cancel-to-Credit (Layak · Avengers)
        </button>
        <div class="demo-btn-row">
          <button class="demo-btn" data-action="demo-jump" data-target="cancel_under3h">Uji &lt; 3 Jam</button>
          <button class="demo-btn" data-action="demo-jump" data-target="cancel_promo">Uji Tiket Promo</button>
        </div>
        <button class="demo-btn" data-action="demo-jump" data-target="tix_credit">
          💳 Buka Dompet TIX ID Credit
        </button>
      </div>

      <div class="demo-group">
        <div class="demo-group-label">Simulasi Exception (Slide 54 &amp; 59)</div>
        <button class="demo-toggle" data-action="toggle-api-failure">
          <span>Simulasi API Bioskop Timeout</span>
          <span class="switch-pill ${state.simulateCinemaApiFailure ? 'on' : ''}"></span>
        </button>
        <p style="font-size:11px">
          Aktifkan sebelum menekan <em>Ya, Batalkan Tiket</em> untuk menguji layar <strong>Pembatalan Gagal</strong> (QR &amp; tiket tetap aktif).
        </p>
      </div>

      <div class="demo-group">
        <button class="demo-btn" data-action="toggle-fullscreen" style="text-align:center">
          ⛶ Mode Layar Penuh (Sembunyikan Toolbar)
        </button>
        <button class="demo-btn danger" data-action="reset-demo">↺ Reset Semua Data Demo</button>
      </div>
    </aside>
  `;
}

function render(state) {
  const routeName = state.route.name;
  const indicatorClass =
    routeName === 'splash'
      ? 'splash'
      : ['movie_detail', 'seat_selection', 'order_summary', 'payment_qris'].includes(routeName)
      ? 'navy'
      : '';

  root.innerHTML = `
    <div class="desktop-stage">
      <div class="phone-scale-slot" id="phoneScaleSlot">
        <div class="phone-bezel" id="phoneBezel">
          <div class="phone-viewport">
            ${renderStatusBar(routeName)}
            <main class="screen-shell">
              ${renderScreenContent(state)}
              ${renderActiveModal(state)}
              ${renderPushNotifBanner(state)}
              ${state.toast ? `<div class="toast-pill">${state.toast}</div>` : ''}
            </main>
            <div class="ios-home-indicator ${indicatorClass}"><span></span></div>
          </div>
        </div>
      </div>
      ${renderDemoSidebar(state)}
    </div>
  `;

  fitPhoneFrame();
  syncTimers(state);
  bindInputListeners(state);
}

function fitPhoneFrame() {
  const slot = document.getElementById('phoneScaleSlot');
  const bezel = document.getElementById('phoneBezel');
  if (!slot || !bezel) return;

  if (window.innerWidth <= 440) {
    slot.style.width = '';
    slot.style.height = '';
    bezel.style.transform = '';
    return;
  }

  const availH = window.innerHeight - 28;
  const availW = window.innerWidth - 28;
  const scale = Math.min(1, availH / 864, availW / 410);
  bezel.style.transform = `scale(${scale.toFixed(4)})`;
  slot.style.width = `${Math.round(410 * scale)}px`;
  slot.style.height = `${Math.round(864 * scale)}px`;
}

window.addEventListener('resize', fitPhoneFrame);

function syncTimers(state) {
  // Payment countdown timer on order_summary and payment_qris
  const needsCountdown = state.route.name === 'order_summary' || state.route.name === 'payment_qris';
  if (needsCountdown && !countdownInterval) {
    countdownInterval = setInterval(() => {
      const cur = store.state.draftBooking.countdownSeconds;
      if (cur > 1) {
        store.state.draftBooking.countdownSeconds = cur - 1;
        const el = document.getElementById('countdownText');
        if (el) {
          const m = String(Math.floor((cur - 1) / 60)).padStart(2, '0');
          const s = String((cur - 1) % 60).padStart(2, '0');
          el.textContent = `${m} : ${s}`;
        }
      }
    }, 1000);
  } else if (!needsCountdown && countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }
}

function startCancellationVerification(ticketId) {
  clearProcessingTimers();
  store.navigate('cancel_processing', { ticketId, step: 1 }, { replace: true });

  const willFail = store.state.simulateCinemaApiFailure;

  if (willFail) {
    processingTimers.push(
      setTimeout(() => {
        store.navigate('cancel_failed', { ticketId }, { replace: true });
      }, 1500)
    );
    return;
  }

  processingTimers.push(
    setTimeout(() => {
      store.setState({ route: { name: 'cancel_processing', params: { ticketId, step: 2 } } });
    }, 650)
  );
  processingTimers.push(
    setTimeout(() => {
      store.setState({ route: { name: 'cancel_processing', params: { ticketId, step: 3 } } });
    }, 1300)
  );
  processingTimers.push(
    setTimeout(() => {
      store.setState({ route: { name: 'cancel_processing', params: { ticketId, step: 4 } } });
    }, 1850)
  );
  processingTimers.push(
    setTimeout(() => {
      store.completeTicketCancellation(ticketId);
      store.navigate('cancel_success', { ticketId }, { replace: true });
    }, 2350)
  );
}

function bindInputListeners(state) {
  // Search input
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.focus();
    const len = searchInput.value.length;
    searchInput.setSelectionRange(len, len);
    searchInput.addEventListener('input', (e) => {
      store.setState({
        route: { name: 'search', params: { ...state.route.params, query: e.target.value } },
      });
    });
  }

  // Cinema filter inside movie detail
  const cinemaFilter = document.getElementById('cinemaFilterInput');
  if (cinemaFilter) {
    cinemaFilter.addEventListener('input', (e) => {
      store.setState({
        route: {
          name: 'movie_detail',
          params: { ...state.route.params, cinemaSearch: e.target.value },
        },
      });
    });
  }

  // Login form inputs
  const loginPhone = document.getElementById('loginPhone');
  const loginPass = document.getElementById('loginPass');
  if (loginPhone) {
    loginPhone.addEventListener('input', (e) => {
      store.setState({
        route: { name: 'login', params: { ...store.state.route.params, phone: e.target.value } },
      });
      const el = document.getElementById('loginPhone');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
  }
  if (loginPass) {
    loginPass.addEventListener('input', (e) => {
      store.setState({
        route: { name: 'login', params: { ...store.state.route.params, password: e.target.value } },
      });
      const el = document.getElementById('loginPass');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
  }

  // Register form inputs
  const regName = document.getElementById('regName');
  const regPhone = document.getElementById('regPhone');
  if (regName) {
    regName.addEventListener('input', (e) => {
      store.setState({
        route: { name: 'register', params: { ...store.state.route.params, name: e.target.value } },
      });
      const el = document.getElementById('regName');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
  }
  if (regPhone) {
    regPhone.addEventListener('input', (e) => {
      store.setState({
        route: { name: 'register', params: { ...store.state.route.params, phone: e.target.value } },
      });
      const el = document.getElementById('regPhone');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
  }

  // Password form inputs
  const pass1 = document.getElementById('pass1');
  const pass2 = document.getElementById('pass2');
  if (pass1) {
    pass1.addEventListener('input', (e) => {
      store.setState({
        route: { name: 'create_password', params: { ...store.state.route.params, p1: e.target.value } },
      });
      const el = document.getElementById('pass1');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
  }
  if (pass2) {
    pass2.addEventListener('input', (e) => {
      store.setState({
        route: { name: 'create_password', params: { ...store.state.route.params, p2: e.target.value } },
      });
      const el = document.getElementById('pass2');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
  }
}

// Global Event Delegation
root.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  if (target.dataset.stopProp === 'true') {
    e.stopPropagation();
  }

  const action = target.dataset.action;
  const s = store.state;

  switch (action) {
    case 'splash-continue':
      transitionFromSplash();
      break;

    case 'nav':
      store.navigate(target.dataset.to);
      break;

    case 'tab':
      store.navigate(target.dataset.to, {}, { resetHistory: true });
      break;

    case 'back':
      clearProcessingTimers();
      store.goBack('home');
      break;

    case 'open-profile':
      if (!s.isLoggedIn) store.navigate('login');
      else store.navigate('profile');
      break;

    case 'dismiss-login-banner':
      store.setState({ showLoginBanner: false });
      break;

    case 'dismiss-fav-tip':
      store.setState({ showFavTip: false });
      break;

    case 'dismiss-trx-banner':
      store.setState({ showTrxInfoBanner: false });
      break;

    case 'set-promo-slide':
      store.setState({ promoSlideIdx: Number(target.dataset.idx) });
      break;

    case 'filter-chain':
      store.setState({ selectedChainFilter: target.dataset.chain, featuredMovieIdx: 0 });
      break;

    case 'select-featured': {
      const idx = Number(target.dataset.idx);
      if (idx === s.featuredMovieIdx) {
        store.startMovieDetail(target.dataset.movieId);
      } else {
        store.setState({ featuredMovieIdx: idx });
      }
      break;
    }

    case 'open-movie':
      e.stopPropagation();
      store.startMovieDetail(target.dataset.movieId);
      break;

    case 'scroll-coming-soon': {
      const el = document.getElementById('akanTayangSection');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      break;
    }

    case 'open-cinema':
      store.navigate('cinema_detail', { cinemaId: target.dataset.cinemaId });
      break;

    case 'toggle-fav-cinema':
      e.stopPropagation();
      store.toggleFavoriteCinema(target.dataset.cinemaId);
      break;

    case 'toggle-watchlist':
      store.toggleWatchlist(target.dataset.movieId);
      break;

    // Auth
    case 'toggle-login-pass':
      store.setState({
        route: { name: 'login', params: { ...s.route.params, showPass: !s.route.params.showPass } },
      });
      break;

    case 'submit-login':
      store.loginSuccess(s.route.params.phone || s.user.phone);
      break;

    case 'quick-demo-login':
      store.loginSuccess('81517136956', 'Kalina Putri Ardiyanti');
      break;

    case 'toggle-reg-agree':
      store.setState({
        route: { name: 'register', params: { ...s.route.params, agreed: !s.route.params.agreed } },
      });
      break;

    case 'autofill-register':
      store.setState({
        route: {
          name: 'register',
          params: { name: 'Kalina Putri Ardiyanti', phone: '81517136956', agreed: true },
        },
      });
      break;

    case 'submit-register':
      store.setState({
        pendingRegister: {
          name: s.route.params.name || 'Kalina Putri Ardiyanti',
          phone: s.route.params.phone || '81517136956',
        },
      });
      store.navigate('create_password');
      break;

    case 'toggle-pass1':
      store.setState({
        route: { name: 'create_password', params: { ...s.route.params, show1: !s.route.params.show1 } },
      });
      break;

    case 'toggle-pass2':
      store.setState({
        route: { name: 'create_password', params: { ...s.route.params, show2: !s.route.params.show2 } },
      });
      break;

    case 'submit-password':
      store.setState({
        isLoggedIn: true,
        user: {
          ...s.user,
          name: s.pendingRegister.name || s.user.name,
          phone: s.pendingRegister.phone || s.user.phone,
        },
      });
      store.navigate('welcome', {}, { resetHistory: true });
      break;

    case 'welcome-continue':
      store.navigate('home', {}, { resetHistory: true });
      break;

    case 'logout':
      store.logout();
      break;

    // Booking flow
    case 'set-detail-tab':
      store.setState({
        route: { name: 'movie_detail', params: { ...s.route.params, tab: target.dataset.tab } },
      });
      break;

    case 'set-booking-date':
      store.setState({
        draftBooking: {
          ...s.draftBooking,
          dateId: target.dataset.dateId,
          time: null,
          cinemaId: null,
        },
      });
      break;

    case 'show-all-cinemas':
      store.setState({
        route: { name: 'movie_detail', params: { ...s.route.params, showAllCinemas: true } },
      });
      break;

    case 'select-showtime':
      store.selectShowtime({
        movieId: target.dataset.movieId,
        dateId: s.draftBooking.dateId || '2026-12-17',
        cinemaId: target.dataset.cinemaId,
        formatName: target.dataset.format,
        studio: target.dataset.studio,
        time: target.dataset.time,
        seatPrice: Number(target.dataset.price),
        serviceFee: Number(target.dataset.fee),
      });
      break;

    case 'quick-pick-showtime':
      store.selectShowtime({
        movieId: target.dataset.movieId,
        dateId: s.draftBooking.dateId || '2026-12-17',
        cinemaId: target.dataset.cinemaId,
        formatName: target.dataset.format,
        studio: target.dataset.studio,
        time: target.dataset.time,
        seatPrice: Number(target.dataset.price),
        serviceFee: Number(target.dataset.fee),
      });
      store.navigate('seat_selection');
      break;

    case 'go-seat-selection':
      store.navigate('seat_selection');
      break;

    case 'toggle-seat':
      store.toggleSeat(target.dataset.seat);
      break;

    case 'go-order-summary':
      store.proceedToOrderSummary();
      break;

    case 'select-payment':
      store.setState({
        draftBooking: { ...s.draftBooking, paymentMethod: target.dataset.method },
      });
      break;

    case 'submit-payment':
      store.createPendingOrPaidOrder();
      break;

    case 'confirm-qris-paid':
      store.confirmPendingPayment(target.dataset.ticketId);
      break;

    case 'resume-payment': {
      const t = s.tickets.find((x) => x.id === target.dataset.ticketId);
      if (t) {
        store.navigate('payment_qris', {
          ticketId: t.id,
          remainingToPay: t.totalPaid - (t.creditUsed || 0),
          creditUsed: t.creditUsed || 0,
        });
      }
      break;
    }

    // Tickets
    case 'set-tickets-tab':
      store.setState({ activeTicketsTab: target.dataset.tab });
      break;

    case 'set-ticket-cat':
      store.setState({ ticketCategoryFilter: target.dataset.cat });
      break;

    case 'open-ticket-detail':
      store.navigate('ticket_detail', { ticketId: target.dataset.ticketId });
      break;

    // Cancel-to-Credit flow
    case 'start-cancel-flow':
      store.setState({
        cancelContext: {
          ...s.cancelContext,
          ticketId: target.dataset.ticketId,
          showConfirmSheet: false,
          consentChecked: false,
        },
      });
      store.navigate('cancel_eligibility', { ticketId: target.dataset.ticketId });
      break;

    case 'go-refund-summary':
      store.setState({
        cancelContext: {
          ...s.cancelContext,
          ticketId: target.dataset.ticketId,
          showConfirmSheet: false,
          consentChecked: false,
        },
      });
      store.navigate('cancel_refund', { ticketId: target.dataset.ticketId });
      break;

    case 'open-cancel-sheet':
      store.setState({
        cancelContext: { ...s.cancelContext, showConfirmSheet: true, consentChecked: false },
      });
      break;

    case 'close-cancel-sheet':
      store.setState({
        cancelContext: { ...s.cancelContext, showConfirmSheet: false },
      });
      break;

    case 'toggle-cancel-consent':
      store.setState({
        cancelContext: { ...s.cancelContext, consentChecked: !s.cancelContext.consentChecked },
      });
      break;

    case 'confirm-cancel-submit': {
      if (!s.cancelContext.consentChecked) return;
      const tid = s.cancelContext.ticketId;
      store.setState({ cancelContext: { ...s.cancelContext, showConfirmSheet: false } });
      startCancellationVerification(tid);
      break;
    }

    case 'retry-cancel': {
      // On retry, turn off simulated API failure automatically if user wants retry to succeed, or inform them
      const tid = target.dataset.ticketId || s.cancelContext.ticketId;
      if (s.simulateCinemaApiFailure) {
        store.setState({ simulateCinemaApiFailure: false });
        store.showToast('Koneksi bioskop pulih — memverifikasi ulang...');
      }
      startCancellationVerification(tid);
      break;
    }

    case 'view-credit-after-cancel': {
      const amount = s.cancelContext.lastResult?.creditAmount || s.tixCreditBalance;
      store.navigate('tix_credit', {}, { resetHistory: true });
      store.showPushBanner(
        'Kredit diterima 🎉',
        `${formatRp(amount)} dari pembatalan tiketmu sudah masuk.`,
        'tix_credit'
      );
      break;
    }

    case 'click-push-banner':
      store.dismissPushBanner();
      store.navigate('tix_credit');
      break;

    case 'open-notif': {
      const notif = s.notifications.find((n) => n.id === target.dataset.notifId);
      const updated = s.notifications.map((n) =>
        n.id === target.dataset.notifId ? { ...n, unread: false } : n
      );
      store.setState({ notifications: updated });
      if (notif?.type === 'credit') store.navigate('tix_credit');
      else if (notif?.ticketId) store.navigate('ticket_detail', { ticketId: notif.ticketId });
      break;
    }

    // Modals & Toasts
    case 'open-modal':
      store.openModal(target.dataset.modal, {
        ticketId: target.dataset.ticketId,
        title: target.dataset.title,
        duration: target.dataset.duration,
      });
      break;

    case 'close-modal':
      store.closeModal();
      break;

    case 'select-city':
      store.setState({ city: target.dataset.city, activeModal: null });
      store.showToast(`Kota diubah ke ${target.dataset.city}`);
      break;

    case 'toast':
      store.showToast(target.dataset.msg || 'Berhasil');
      break;

    // Companion Demo Controls
    case 'toggle-api-failure':
      store.setState({ simulateCinemaApiFailure: !s.simulateCinemaApiFailure });
      store.showToast(
        !s.simulateCinemaApiFailure
          ? 'Simulasi Timeout API Bioskop AKTIF'
          : 'Simulasi Timeout API Bioskop NONAKTIF'
      );
      break;

    case 'toggle-fullscreen':
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {
          store.showToast('Tekan F11 / Ctrl+Cmd+F untuk layar penuh');
        });
      } else {
        document.exitFullscreen?.();
      }
      break;

    case 'reset-demo':
      clearProcessingTimers();
      store.resetDemo();
      scheduleSplashAutoAdvance();
      break;

    case 'demo-jump': {
      clearProcessingTimers();
      const t = target.dataset.target;
      if (t === 'splash') {
        store.navigate('splash', {}, { resetHistory: true });
        scheduleSplashAutoAdvance();
      } else if (t === 'guest_home') {
        store.setState({ isLoggedIn: false, showLoginBanner: true });
        store.navigate('home', {}, { resetHistory: true });
      } else if (t === 'logged_home') {
        store.setState({ isLoggedIn: true });
        store.navigate('home', {}, { resetHistory: true });
      } else if (t === 'tickets') {
        store.setState({ isLoggedIn: true, activeTicketsTab: 'TIKET AKTIF' });
        store.navigate('tickets', {}, { resetHistory: true });
      } else if (t === 'cancel_avengers') {
        store.setState({ isLoggedIn: true });
        store.ensureDemoTicket('tix-avengers-93869');
        store.navigate('ticket_detail', { ticketId: 'tix-avengers-93869' });
      } else if (t === 'cancel_under3h') {
        store.setState({ isLoggedIn: true });
        store.ensureDemoTicket('tix-laut-74102');
        store.navigate('ticket_detail', { ticketId: 'tix-laut-74102' });
      } else if (t === 'cancel_promo') {
        store.setState({ isLoggedIn: true });
        store.ensureDemoTicket('tix-3726-58219');
        store.navigate('ticket_detail', { ticketId: 'tix-3726-58219' });
      } else if (t === 'tix_credit') {
        store.setState({ isLoggedIn: true });
        store.navigate('tix_credit');
      }
      break;
    }
  }
});

// Subscribe & Initial Render
store.subscribe(render);
render(store.state);

// Auto-advance splash screen with smooth exit animation -> Login screen
if (store.state.route.name === 'splash') {
  scheduleSplashAutoAdvance();
}
