import {
  INITIAL_TICKETS,
  INITIAL_NOTIFICATIONS,
  INITIAL_CREDIT_HISTORY,
  MOVIES,
  CINEMAS,
  DATES,
  calculateRefund,
  formatRp,
} from '../data/mockData.js';

// Helper to build seat map key
export function getSeatMapKey(movieId, cinemaId, dateId, time) {
  return `${movieId}__${cinemaId}__${dateId}__${time}`;
}

// Default taken seats so seat map looks realistic while A7 stays open for a fresh purchase
function buildInitialTakenSeats() {
  const map = {};
  const jatosKey = getSeatMapKey('avengers-doomsday', 'jatos-xxi', '2026-12-17', '21:15');
  map[jatosKey] = ['E6', 'E7', 'E8', 'F7', 'F8', 'G8', 'G9'];
  return map;
}

export function createInitialState() {
  return {
    // Navigation stack (always starts at Splash on refresh)
    route: { name: 'splash', params: {} },
    history: [],

    // Auth & Profile
    isLoggedIn: false,
    user: {
      name: 'Kalina Putri Ardiyanti',
      phone: '81517136956',
      email: 'kalina.putri@mahasiswa.ac.id',
      vipCoins: 2400,
    },
    pendingRegister: {
      name: '',
      phone: '',
    },

    // Home & Discovery
    city: 'BANDUNG',
    showLoginBanner: true,
    showFavTip: true,
    showTrxInfoBanner: true,
    selectedChainFilter: 'Semua Film',
    featuredMovieIdx: 0,
    favoriteCinemas: ['jatos-xxi'],
    watchlist: ['avengers-doomsday'],
    promoSlideIdx: 0,

    // Booking flow draft
    draftBooking: {
      movieId: 'avengers-doomsday',
      dateId: '2026-12-17',
      cinemaId: null,
      formatName: null,
      studio: null,
      time: null,
      seatPrice: 25000,
      serviceFee: 4000,
      selectedSeats: [],
      paymentMethod: 'QRIS',
      useCreditMix: false,
      countdownSeconds: 417, // 06:57
    },

    // Seats occupancy map (key -> array of taken seat IDs)
    takenSeatsByShowtime: buildInitialTakenSeats(),

    // Tickets & Transactions (starts empty so newly purchased tickets stand out clearly)
    tickets: [],
    activeTicketsTab: 'TIKET AKTIF', // 'TIKET AKTIF' | 'DAFTAR TRANSAKSI'
    ticketCategoryFilter: 'Film', // 'Film' | 'Makanan' | 'Event'

    // Cancel-to-Credit Feature State (starts at Rp20.000)
    tixCreditBalance: 20000,
    creditExpiryDate: '10 Des 2027',
    creditHistory: JSON.parse(JSON.stringify(INITIAL_CREDIT_HISTORY)),
    cancelContext: {
      ticketId: null,
      consentChecked: false,
      showConfirmSheet: false,
      lastResult: null,
    },
    simulateCinemaApiFailure: false, // Demo toggle in companion panel

    // Notifications & Overlays
    notifications: JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS)),
    pushBanner: null, // { title, body, action }
    toast: null,
    activeModal: null, // { type: 'city' | 'qr' | 'trailer' | 'cs' | 'promo', data }
  };
}

class AppStore {
  constructor() {
    // Always start fresh on page reload (Splash + Rp20.000 + empty ticket history)
    this.state = createInitialState();
    this.listeners = new Set();
    this.toastTimer = null;
    this.pushTimer = null;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    this.listeners.forEach((fn) => fn(this.state));
  }

  setState(updater) {
    const patch = typeof updater === 'function' ? updater(this.state) : updater;
    this.state = { ...this.state, ...patch };
    this.emit();
  }

  // Navigation
  navigate(name, params = {}, options = {}) {
    const { replace = false, resetHistory = false } = options;
    const prev = this.state.route;
    const nextHistory = resetHistory
      ? []
      : replace
      ? this.state.history
      : [...this.state.history, prev];

    this.setState({
      route: { name, params },
      history: nextHistory,
      activeModal: null,
    });
  }

  goBack(fallback = 'home') {
    if (this.state.history.length > 0) {
      const nextHistory = [...this.state.history];
      const prev = nextHistory.pop();
      this.setState({
        route: prev,
        history: nextHistory,
        activeModal: null,
      });
    } else {
      this.navigate(fallback, {}, { resetHistory: true });
    }
  }

  showToast(message, duration = 2400) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.setState({ toast: message });
    this.toastTimer = setTimeout(() => {
      this.setState({ toast: null });
    }, duration);
  }

  showPushBanner(title, body, action = null, duration = 5200) {
    if (this.pushTimer) clearTimeout(this.pushTimer);
    this.setState({ pushBanner: { title, body, action } });
    this.pushTimer = setTimeout(() => {
      this.setState({ pushBanner: null });
    }, duration);
  }

  dismissPushBanner() {
    if (this.pushTimer) clearTimeout(this.pushTimer);
    this.setState({ pushBanner: null });
  }

  openModal(type, data = {}) {
    this.setState({ activeModal: { type, data } });
  }

  closeModal() {
    this.setState({ activeModal: null });
  }

  // Auth actions
  loginSuccess(phone, nameOverride) {
    this.setState({
      isLoggedIn: true,
      user: {
        ...this.state.user,
        phone: phone || this.state.user.phone,
        name: nameOverride || this.state.user.name,
      },
    });
    this.navigate('home', {}, { resetHistory: true });
    this.showToast('Berhasil masuk ke TIX ID');
  }

  logout() {
    this.setState({
      isLoggedIn: false,
      showLoginBanner: true,
    });
    this.navigate('home', {}, { resetHistory: true });
    this.showToast('Kamu telah keluar dari akun');
  }

  // Watchlist & Favorites
  toggleWatchlist(movieId) {
    if (!this.state.isLoggedIn) {
      this.showToast('Masuk akun untuk menyimpan watchlist');
      this.navigate('login');
      return;
    }
    const exists = this.state.watchlist.includes(movieId);
    const next = exists
      ? this.state.watchlist.filter((id) => id !== movieId)
      : [...this.state.watchlist, movieId];
    this.setState({ watchlist: next });
    this.showToast(exists ? 'Dihapus dari Watchlist' : 'Ditambahkan ke Watchlist Saya');
  }

  toggleFavoriteCinema(cinemaId) {
    if (!this.state.isLoggedIn) {
      this.showToast('Login untuk menandai bioskop favoritmu');
      this.navigate('login');
      return;
    }
    const exists = this.state.favoriteCinemas.includes(cinemaId);
    const next = exists
      ? this.state.favoriteCinemas.filter((id) => id !== cinemaId)
      : [...this.state.favoriteCinemas, cinemaId];
    this.setState({ favoriteCinemas: next });
    this.showToast(exists ? 'Dihapus dari bioskop favorit' : 'Ditandai sebagai bioskop favorit');
  }

  // Booking flow actions
  startMovieDetail(movieId) {
    this.setState({
      draftBooking: {
        ...this.state.draftBooking,
        movieId,
        cinemaId: null,
        time: null,
        selectedSeats: [],
      },
    });
    this.navigate('movie_detail', { movieId, tab: 'JADWAL' });
  }

  selectShowtime({ movieId, dateId, cinemaId, formatName, studio, time, seatPrice, serviceFee }) {
    this.setState({
      draftBooking: {
        ...this.state.draftBooking,
        movieId,
        dateId,
        cinemaId,
        formatName,
        studio,
        time,
        seatPrice,
        serviceFee,
        selectedSeats: [],
      },
    });
  }

  toggleSeat(seatId) {
    const cur = this.state.draftBooking.selectedSeats;
    if (cur.includes(seatId)) {
      this.setState({
        draftBooking: {
          ...this.state.draftBooking,
          selectedSeats: cur.filter((s) => s !== seatId),
        },
      });
    } else {
      if (cur.length >= 6) {
        this.showToast('Maksimal 6 kursi per transaksi');
        return;
      }
      this.setState({
        draftBooking: {
          ...this.state.draftBooking,
          selectedSeats: [...cur, seatId].sort(),
        },
      });
    }
  }

  proceedToOrderSummary() {
    if (!this.state.isLoggedIn) {
      this.showToast('Silakan masuk akun terlebih dahulu');
      this.navigate('login');
      return;
    }
    const b = this.state.draftBooking;
    const totalDue = (b.seatPrice + b.serviceFee) * Math.max(1, b.selectedSeats.length);
    const defaultMethod = this.state.tixCreditBalance >= totalDue ? 'TIX_CREDIT' : 'QRIS';
    this.setState({
      draftBooking: {
        ...this.state.draftBooking,
        paymentMethod: defaultMethod,
        countdownSeconds: 417,
      },
    });
    this.navigate('order_summary');
  }

  createPendingOrPaidOrder() {
    const b = this.state.draftBooking;
    const movie = MOVIES.find((m) => m.id === b.movieId) || MOVIES[0];
    const cinema = CINEMAS.find((c) => c.id === b.cinemaId) || CINEMAS[2];
    const dateObj = DATES.find((d) => d.id === b.dateId) || DATES[1];
    const seatSubtotal = b.seatPrice * b.selectedSeats.length;
    const feeSubtotal = b.serviceFee * b.selectedSeats.length;
    const totalPaid = seatSubtotal + feeSubtotal;

    const bookingCode = String(Math.floor(10000 + Math.random() * 89999));
    const orderNumber = '21309360631' + String(Math.floor(10000000 + Math.random() * 89999999));

    // Calculate cutoff 3 hours before showtime
    const [hh, mm] = (b.time || '21:15').split(':').map(Number);
    const cutoffH = String(Math.max(0, hh - 3)).padStart(2, '0');
    const cutoffLabel = `${dateObj.shortDate}, ${cutoffH}:${String(mm).padStart(2, '0')} WIB`;

    const payUsingCreditOnly = b.paymentMethod === 'TIX_CREDIT' && this.state.tixCreditBalance >= totalPaid;
    const creditUsed = b.paymentMethod === 'TIX_CREDIT' ? Math.min(this.state.tixCreditBalance, totalPaid) : 0;
    const remainingToPay = totalPaid - creditUsed;

    const newTicket = {
      id: `tix-${Date.now()}`,
      orderNumber,
      bookingCode,
      movieId: movie.id,
      movieTitle: movie.title,
      poster: movie.poster,
      cinemaId: cinema.id,
      cinemaName: cinema.name,
      chain: cinema.chain,
      format: b.formatName || 'REGULAR',
      studio: b.studio || 'STUDIO 4',
      dateId: dateObj.id,
      dayName: dateObj.fullLabel.split(',')[0],
      shortDate: `${dateObj.shortDate} 2026`,
      dateLabel: dateObj.fullLabel,
      time: b.time || '21:15',
      cutoffLabel,
      hoursBeforeShowtime: dateObj.hoursAhead || 172,
      seats: [...b.selectedSeats],
      seatPrice: b.seatPrice,
      serviceFee: b.serviceFee,
      totalPaid,
      creditUsed,
      paymentMethod:
        b.paymentMethod === 'TIX_CREDIT'
          ? remainingToPay > 0
            ? 'TIX ID Credit + QRIS'
            : 'TIX ID Credit'
          : b.paymentMethod,
      paymentSupportedForCancel: b.paymentMethod !== 'Indodana',
      isPromo: false,
      isUsed: false,
      wasCancelledBefore: false,
      status: payUsingCreditOnly ? 'active' : 'pending',
      qrActive: payUsingCreditOnly,
      purchasedAt: '10 Des 2026, 15:10',
    };

    // Reserve seats immediately
    const seatKey = getSeatMapKey(movie.id, cinema.id, dateObj.id, b.time);
    const prevTaken = this.state.takenSeatsByShowtime[seatKey] || [];
    const nextTaken = Array.from(new Set([...prevTaken, ...b.selectedSeats]));

    let nextCreditBalance = this.state.tixCreditBalance;
    let nextCreditHistory = this.state.creditHistory;

    if (payUsingCreditOnly) {
      nextCreditBalance -= creditUsed;
      nextCreditHistory = [
        {
          id: `cred-use-${Date.now()}`,
          type: 'debit',
          title: 'Pembelian tiket',
          subtitle: `${movie.title}, ${cinema.name}`,
          date: '10 Des 2026, 15:10',
          amount: -creditUsed,
        },
        ...nextCreditHistory,
      ];
    }

    this.setState({
      tickets: [newTicket, ...this.state.tickets],
      takenSeatsByShowtime: {
        ...this.state.takenSeatsByShowtime,
        [seatKey]: nextTaken,
      },
      tixCreditBalance: nextCreditBalance,
      creditHistory: nextCreditHistory,
      user: {
        ...this.state.user,
        vipCoins: payUsingCreditOnly ? this.state.user.vipCoins + 1000 : this.state.user.vipCoins,
      },
      activeTicketsTab: 'TIKET AKTIF',
    });

    if (payUsingCreditOnly) {
      this.showToast(`Pembayaran ${formatRp(totalPaid)} dengan TIX ID Credit berhasil!`);
      this.setState({
        notifications: [
          {
            id: `notif-buy-${Date.now()}`,
            title: `Tiket ${movie.title} Terbit`,
            body: `Dibayar dengan TIX ID Credit (${formatRp(totalPaid)}). Kursi ${b.selectedSeats.join(', ')} siap dipindai.`,
            time: 'Baru saja',
            unread: true,
            type: 'ticket',
            ticketId: newTicket.id,
          },
          ...this.state.notifications,
        ],
      });
      this.navigate('tickets', {}, { resetHistory: true });
    } else {
      this.navigate('payment_qris', { ticketId: newTicket.id, remainingToPay, creditUsed });
    }
  }

  confirmPendingPayment(ticketId) {
    const ticket = this.state.tickets.find((t) => t.id === ticketId);
    if (!ticket) return;

    const creditUsed = ticket.creditUsed || 0;
    let nextCreditBalance = this.state.tixCreditBalance;
    let nextCreditHistory = this.state.creditHistory;

    if (creditUsed > 0 && ticket.status === 'pending') {
      nextCreditBalance = Math.max(0, nextCreditBalance - creditUsed);
      nextCreditHistory = [
        {
          id: `cred-use-${Date.now()}`,
          type: 'debit',
          title: 'Pembelian tiket (kombinasi)',
          subtitle: `${ticket.movieTitle}, ${ticket.cinemaName}`,
          date: '10 Des 2026, 15:12',
          amount: -creditUsed,
        },
        ...nextCreditHistory,
      ];
    }

    const updatedTickets = this.state.tickets.map((t) =>
      t.id === ticketId ? { ...t, status: 'active', qrActive: true } : t
    );

    this.setState({
      tickets: updatedTickets,
      tixCreditBalance: nextCreditBalance,
      creditHistory: nextCreditHistory,
      user: { ...this.state.user, vipCoins: this.state.user.vipCoins + 1000 },
      activeTicketsTab: 'TIKET AKTIF',
      notifications: [
        {
          id: `notif-paid-${Date.now()}`,
          title: `Pembayaran Berhasil — ${ticket.movieTitle}`,
          body: `E-ticket kursi ${ticket.seats.join(', ')} di ${ticket.cinemaName} telah diterbitkan.`,
          time: 'Baru saja',
          unread: true,
          type: 'ticket',
          ticketId: ticket.id,
        },
        ...this.state.notifications,
      ],
    });

    this.showToast('Pembayaran berhasil! E-ticket kamu sudah aktif.');
    this.navigate('tickets', {}, { resetHistory: true });
  }

  // Cancel-to-Credit completion
  completeTicketCancellation(ticketId) {
    const ticket = this.state.tickets.find((t) => t.id === ticketId);
    if (!ticket || ticket.status !== 'active') return null;

    const refund = calculateRefund(ticket);

    // 1. Update ticket status -> cancelled, invalidate QR, mark wasCancelledBefore
    const updatedTickets = this.state.tickets.map((t) =>
      t.id === ticketId
        ? {
            ...t,
            status: 'cancelled',
            qrActive: false,
            wasCancelledBefore: true,
            cancelledAt: refund.cancelDate,
            refundedCredit: refund.creditAmount,
            creditExpiry: refund.expiryDate,
          }
        : t
    );

    // 2. Release seat back to cinema seat map!
    const seatKey = getSeatMapKey(ticket.movieId, ticket.cinemaId, ticket.dateId, ticket.time);
    const prevTaken = this.state.takenSeatsByShowtime[seatKey] || [];
    const nextTaken = prevTaken.filter((s) => !ticket.seats.includes(s));

    // 3. Add credit to TIX ID Credit wallet + ledger history
    const nextBalance = this.state.tixCreditBalance + refund.creditAmount;
    const ledgerEntry = {
      id: `cred-ref-${Date.now()}`,
      type: 'credit',
      title: 'Pembatalan tiket',
      subtitle: `${ticket.movieTitle}, ${ticket.cinemaName}`,
      date: '10 Des 2026, 15:08',
      amount: refund.creditAmount,
      orderNumber: ticket.orderNumber,
    };

    const notif = {
      id: `notif-credit-${Date.now()}`,
      title: 'Kredit diterima 🎉',
      body: `${formatRp(refund.creditAmount)} dari pembatalan tiketmu (${ticket.movieTitle}) sudah masuk ke TIX ID Credit.`,
      time: 'Baru saja',
      unread: true,
      type: 'credit',
    };

    this.setState({
      tickets: updatedTickets,
      takenSeatsByShowtime: {
        ...this.state.takenSeatsByShowtime,
        [seatKey]: nextTaken,
      },
      tixCreditBalance: nextBalance,
      creditExpiryDate: refund.expiryDate,
      creditHistory: [ledgerEntry, ...this.state.creditHistory],
      notifications: [notif, ...this.state.notifications],
      cancelContext: {
        ...this.state.cancelContext,
        showConfirmSheet: false,
        consentChecked: false,
        lastResult: {
          ticketId,
          orderNumber: ticket.orderNumber,
          movieTitle: ticket.movieTitle,
          seats: ticket.seats,
          ...refund,
        },
      },
    });

    return refund;
  }

  ensureDemoTicket(presetId) {
    const existing = this.state.tickets.find((t) => t.id === presetId);
    if (existing) return existing;
    const preset = INITIAL_TICKETS.find((t) => t.id === presetId);
    if (!preset) return null;
    const copy = JSON.parse(JSON.stringify(preset));
    const seatKey = getSeatMapKey(copy.movieId, copy.cinemaId, copy.dateId, copy.time);
    const prevTaken = this.state.takenSeatsByShowtime[seatKey] || [];
    this.setState({
      tickets: [copy, ...this.state.tickets],
      takenSeatsByShowtime: {
        ...this.state.takenSeatsByShowtime,
        [seatKey]: Array.from(new Set([...prevTaken, ...copy.seats])),
      },
    });
    return copy;
  }

  resetDemo() {
    this.state = createInitialState();
    this.emit();
    this.showToast('Demo direset: mulai dari Splash · Saldo Rp20.000');
  }
}

export const store = new AppStore();
