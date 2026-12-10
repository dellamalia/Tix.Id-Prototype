import { ICONS, renderQrSvg } from './icons.js';
import { CITIES, formatRp } from '../data/mockData.js';

export function renderTopSearchHeader(state) {
  const unreadCount = state.notifications.filter((n) => n.unread).length;
  return `
    <header class="top-search-header">
      <button class="search-pill-btn" data-action="nav" data-to="search">
        <span style="color:#1E2B4D;display:inline-flex">${ICONS.search}</span>
        <span>Cari di TIX ID</span>
      </button>
      <button class="header-icon-btn" title="Layanan Pelanggan" data-action="open-modal" data-modal="cs">
        ${ICONS.csHeadset}
      </button>
      <button class="header-icon-btn" title="Profil" data-action="open-profile">
        ${ICONS.userCircle}
      </button>
      ${
        state.isLoggedIn
          ? `<button class="header-icon-btn" title="Notifikasi" data-action="nav" data-to="notifications">
              ${ICONS.bell}
              ${unreadCount > 0 ? '<span class="notif-dot"></span>' : ''}
            </button>`
          : ''
      }
    </header>
  `;
}

export function renderPageHeader({ title, subtitle = '', variant = 'light', leftIcon = 'back', rightHtml = '' }) {
  return `
    <header class="page-header ${variant === 'navy' ? 'navy' : ''}">
      <button class="page-header-back" data-action="back" aria-label="Kembali">
        ${leftIcon === 'close' ? ICONS.close : ICONS.back}
      </button>
      <div class="page-header-title">
        ${title}
        ${subtitle ? `<span class="page-header-sub">${subtitle}</span>` : ''}
      </div>
      <div class="page-header-right">${rightHtml}</div>
    </header>
  `;
}

export function renderBottomNav(activeTab, state) {
  const hasActiveTicket = state.isLoggedIn && state.tickets.some((t) => t.status === 'active' || t.status === 'pending');
  return `
    <nav class="bottom-nav" aria-label="Navigasi Utama">
      <button class="bottom-nav-item ${activeTab === 'home' ? 'active' : ''}" data-action="tab" data-to="home">
        ${ICONS.navHome(activeTab === 'home')}
        <span>Beranda</span>
      </button>
      <button class="bottom-nav-item ${activeTab === 'cinemas' ? 'active' : ''}" data-action="tab" data-to="cinemas">
        ${ICONS.navBioskop(activeTab === 'cinemas')}
        <span>Bioskop</span>
      </button>
      <button class="bottom-nav-item ${activeTab === 'tickets' ? 'active' : ''}" data-action="tab" data-to="tickets">
        ${ICONS.navTiket(activeTab === 'tickets')}
        <span>Tiket</span>
        ${hasActiveTicket ? '<span class="bottom-nav-badge"></span>' : ''}
      </button>
    </nav>
  `;
}

export function renderTicketSummaryHeader(ticket) {
  return `
    <div style="background:linear-gradient(125deg,#1E2B4D 0%,#263B6A 100%);color:#FFF;padding:15px 16px;display:flex;gap:14px;align-items:flex-start">
      <img src="${ticket.poster}" alt="${ticket.movieTitle}" style="width:74px;height:106px;object-fit:cover;border-radius:8px;flex-shrink:0;box-shadow:0 4px 10px rgba(0,0,0,0.3)" />
      <div style="min-width:0;flex:1">
        <div style="font-family:var(--font-serif);font-size:18px;font-weight:700;color:#FFF;line-height:1">${ticket.chain}</div>
        <div class="tix-ticket-title" style="margin-top:6px;font-size:15px">${ticket.movieTitle}</div>
        <div style="font-size:12.5px;color:#E5E9F2;margin-top:6px;line-height:1.45">
          <div>${ticket.cinemaName}, ${ticket.format}, ${ticket.studio}</div>
          <div style="margin-top:2px">${ticket.dateLabel}, ${ticket.time}</div>
          <div style="margin-top:2px;color:#F8D48A;font-weight:600">Kursi ${ticket.seats.join(', ')}</div>
        </div>
      </div>
    </div>
  `;
}

export function renderPaymentLogo(methodId) {
  switch (methodId) {
    case 'TIX_CREDIT':
      return `<div style="width:48px;height:26px;border-radius:6px;background:linear-gradient(135deg,#1E2B4D,#2B4378);color:#F7CB45;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;letter-spacing:0.03em">TIX CR</div>`;
    case 'QRIS':
      return `<div style="width:48px;font-weight:900;font-size:13px;letter-spacing:-0.03em;color:#111;border:1.5px solid #111;padding:2px 4px;border-radius:3px;text-align:center">QRIS</div>`;
    case 'DANA':
      return `<div style="width:48px;display:flex;align-items:center;gap:3px;color:#118EEA;font-weight:800;font-size:11px"><span style="width:14px;height:14px;border-radius:50%;background:#118EEA;display:inline-block;flex-shrink:0"></span>DANA</div>`;
    case 'Indodana':
      return `<div style="width:48px;font-weight:800;font-size:10px;color:#16A34A;line-height:1.1">indodana<div style="font-size:7px;color:#444;letter-spacing:0.05em">PAYLATER</div></div>`;
    case 'ShopeePay':
      return `<div style="width:48px;font-weight:800;font-size:10.5px;color:#EE4D2D;display:flex;align-items:center;gap:2px"><span style="background:#EE4D2D;color:#FFF;padding:1px 4px;border-radius:3px;font-size:9px">S</span>Pay</div>`;
    case 'blu':
      return `<div style="width:48px;font-weight:900;font-size:16px;color:#00B7C2;letter-spacing:-0.03em">blu</div>`;
    default:
      return `<div style="width:48px;font-weight:700;font-size:11px;color:#1E2B4D">${methodId}</div>`;
  }
}

export function renderActiveModal(state) {
  const modal = state.activeModal;
  if (!modal) return '';

  if (modal.type === 'city') {
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="bottom-sheet" data-stop-prop="true">
          <div class="sheet-handle"></div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <h3 style="font-size:16px;font-weight:700;color:var(--tix-navy)">Pilih Kota</h3>
            <button data-action="close-modal" style="color:#7E838C">${ICONS.close}</button>
          </div>
          <div>
            ${CITIES.map(
              (c) => `
              <button class="cinema-row" style="padding:13px 4px" data-action="select-city" data-city="${c}">
                <span style="font-size:14px;font-weight:${c === state.city ? '700' : '500'};color:${
                  c === state.city ? 'var(--tix-blue)' : 'var(--text-primary)'
                }">${c}</span>
                ${c === state.city ? `<span style="color:var(--tix-blue)">${ICONS.check}</span>` : ''}
              </button>
            `
            ).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (modal.type === 'qr') {
    const ticket = state.tickets.find((t) => t.id === modal.data.ticketId);
    if (!ticket) return '';
    const isCancelled = ticket.status === 'cancelled' || !ticket.qrActive;
    return `
      <div class="modal-backdrop center" data-action="close-modal">
        <div class="center-modal-card" data-stop-prop="true" style="text-align:center">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <span style="font-size:14px;font-weight:700;color:var(--tix-navy)">${
              isCancelled ? 'Kode QR Nonaktif' : 'Kode QR E-Ticket'
            }</span>
            <button data-action="close-modal" style="color:#7E838C">${ICONS.close}</button>
          </div>
          <div style="font-size:13px;font-weight:700;color:var(--text-primary)">${ticket.movieTitle}</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:2px">${ticket.cinemaName} · ${ticket.studio}</div>
          <div style="position:relative;display:inline-block;margin:16px auto 12px;padding:10px;border:1px solid var(--border-light);border-radius:12px">
            ${renderQrSvg(ticket.orderNumber + ticket.bookingCode, 196, isCancelled)}
            ${
              isCancelled
                ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.72);border-radius:12px">
                    <span style="border:2.5px solid var(--danger-red);color:var(--danger-red);font-weight:800;font-size:15px;padding:6px 14px;border-radius:6px;transform:rotate(-12deg);background:#FFF">DIBATALKAN</span>
                  </div>`
                : ''
            }
          </div>
          <div style="display:flex;justify-content:center;gap:14px;font-size:12.5px;margin-bottom:14px">
            <span>Kode Booking: <strong>${ticket.bookingCode}</strong></span>
            <span>Kursi: <strong>${ticket.seats.join(', ')}</strong></span>
          </div>
          <p style="font-size:11.5px;color:var(--text-secondary);line-height:1.45;margin-bottom:14px">
            ${
              isCancelled
                ? 'Kode QR ini sudah dinonaktifkan setelah pembatalan tiket dan tidak berlaku di pintu studio.'
                : 'Tunjukkan kode QR ini ke petugas pemindai tiket di pintu masuk studio atau mesin cetak mandiri.'
            }
          </p>
          <button class="btn-primary-navy" data-action="close-modal">Tutup</button>
        </div>
      </div>
    `;
  }

  if (modal.type === 'trailer') {
    const { title, duration } = modal.data;
    return `
      <div class="modal-backdrop center" data-action="close-modal">
        <div class="center-modal-card" data-stop-prop="true" style="padding:0;overflow:hidden">
          <div style="background:#0B1325;height:185px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FFF;position:relative;padding:16px;text-align:center">
            <div style="width:52px;height:52px;border-radius:50%;background:rgba(247,203,69,0.92);color:#1E2B4D;display:flex;align-items:center;justify-content:center;margin-bottom:10px">
              ${ICONS.play}
            </div>
            <div style="font-size:14px;font-weight:700;letter-spacing:0.02em">OFFICIAL TRAILER — ${title}</div>
            <div style="font-size:11.5px;color:#9FB0CC;margin-top:4px">Pratinjau Trailer HD · ${duration || '02:18'}</div>
          </div>
          <div style="padding:14px 16px;display:flex;justify-content:flex-end">
            <button class="btn-primary-navy" style="height:40px;font-size:13.5px" data-action="close-modal">Tutup Trailer</button>
          </div>
        </div>
      </div>
    `;
  }

  if (modal.type === 'cs') {
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="bottom-sheet" data-stop-prop="true">
          <div class="sheet-handle"></div>
          <h3 style="font-size:16px;font-weight:700;color:var(--tix-navy);margin-bottom:6px">Layanan Pelanggan TIX ID</h3>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.5;margin-bottom:14px">
            Punya kendala terkait transaksi, pembatalan Cancel-to-Credit, atau saldo TIX ID Credit? Tim kami siap membantu 24/7.
          </p>
          <div style="background:var(--tix-blue-soft);border-radius:10px;padding:12px;font-size:12.5px;color:var(--text-primary);margin-bottom:14px;line-height:1.5">
            <div><strong>WhatsApp Resmi:</strong> +62 811-8000-849</div>
            <div><strong>Email:</strong> help@tix.id</div>
            <div><strong>SOP Pembatalan Gagal:</strong> Eskalasi otomatis jika pelepasan kursi bioskop tertunda.</div>
          </div>
          <button class="btn-primary-navy" data-action="close-modal">Mengerti</button>
        </div>
      </div>
    `;
  }

  if (modal.type === 'promo') {
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="bottom-sheet" data-stop-prop="true">
          <div class="sheet-handle"></div>
          <h3 style="font-size:16px;font-weight:700;color:var(--tix-navy);margin-bottom:6px">${modal.data.title || 'Info Promo TIX ID'}</h3>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.5;margin-bottom:12px">
            Periode promo berlaku 1 November 2026 – 31 Maret 2027. Catatan: tiket yang dibeli menggunakan promo/voucher khusus tidak memenuhi syarat pembatalan Cancel-to-Credit.
          </p>
          <button class="btn-primary-navy" data-action="close-modal">Tutup</button>
        </div>
      </div>
    `;
  }

  return '';
}

export function renderPushNotifBanner(state) {
  if (!state.pushBanner) return '';
  return `
    <div class="push-notif-banner" data-action="click-push-banner">
      <div class="push-app-icon">TIX ID</div>
      <div style="min-width:0;flex:1">
        <div style="font-size:13px;font-weight:700;color:#111827">${state.pushBanner.title}</div>
        <div style="font-size:12px;color:#4B5563;margin-top:2px;line-height:1.35">${state.pushBanner.body}</div>
      </div>
    </div>
  `;
}

export function renderCancelConfirmSheet(ticket, refund, consentChecked) {
  const seatText = ticket.seats.length === 1 ? `kursi ${ticket.seats[0]}` : `kursi ${ticket.seats.join(', ')}`;
  return `
    <div class="modal-backdrop" data-action="close-cancel-sheet">
      <div class="bottom-sheet" data-stop-prop="true" style="text-align:center">
        <div class="sheet-handle"></div>
        <div class="hero-badge-circle" style="width:76px;height:76px;margin-bottom:12px">
          <div class="hero-badge-inner" style="width:60px;height:60px;font-size:28px">?</div>
        </div>
        <h3 style="font-size:19px;font-weight:700;color:var(--tix-navy)">Batalkan tiket ${seatText}?</h3>
        <p style="font-size:13px;color:var(--text-secondary);margin-top:4px;margin-bottom:14px">
          Pembatalan tidak bisa diurungkan.
        </p>

        <div class="cancel-warning-box" style="margin-bottom:14px">
          Kode QR akan dinonaktifkan dan kursi dilepas. Kredit
          <strong>${formatRp(refund.creditAmount)}</strong> terbit setelah bioskop mengonfirmasi.
        </div>

        <!-- Mandatory Consent Safeguard Checkbox from Deck Slide 50 & 53 -->
        <label class="tix-checkbox-row" style="text-align:left;background:#F8FAFC;border:1px solid var(--border-light);border-radius:10px;padding:11px 12px;margin-bottom:14px" data-action="toggle-cancel-consent">
          <span class="tix-checkbox-box ${consentChecked ? 'checked' : ''}">
            ${consentChecked ? ICONS.check : ''}
          </span>
          <span style="font-size:12px;color:var(--text-body);line-height:1.45">
            Saya memahami pembatalan ini bersifat final, kursi akan dilepas, dan <strong>TIX ID Credit</strong> tidak dapat dicairkan menjadi uang tunai.
          </span>
        </label>

        <div style="display:flex;flex-direction:column;gap:10px">
          <button class="btn-primary-navy gold-text" data-action="confirm-cancel-submit" ${
            consentChecked ? '' : 'disabled'
          }>
            Ya, Batalkan Tiket
          </button>
          <button class="btn-outline-navy" data-action="close-cancel-sheet">
            Tetap Simpan Tiket
          </button>
        </div>
      </div>
    </div>
  `;
}
