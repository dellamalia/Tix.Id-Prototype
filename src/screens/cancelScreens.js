import { ICONS } from '../components/icons.js';
import {
  renderPageHeader,
  renderBottomNav,
  renderTicketSummaryHeader,
  renderCancelConfirmSheet,
} from '../components/ui.js';
import { evaluateEligibility, calculateRefund, formatRp } from '../data/mockData.js';

export function renderEligibilityScreen(state) {
  const ticketId = state.route.params.ticketId || state.cancelContext.ticketId;
  const ticket = state.tickets.find((t) => t.id === ticketId) || state.tickets[0];
  if (!ticket) return renderPageHeader({ title: 'Cek Kelayakan' });

  const { eligible, checks, failedChecks } = evaluateEligibility(ticket);

  return `
    ${renderPageHeader({ title: 'Cek Kelayakan' })}
    <div class="screen-scroll screen-enter" style="padding:14px 16px 24px">
      <div class="tix-ticket-card" style="margin-bottom:20px">
        ${renderTicketSummaryHeader(ticket)}
      </div>

      <h2 style="font-size:20px;font-weight:800;color:var(--tix-navy);letter-spacing:-0.01em">
        ${eligible ? 'Tiketmu bisa dibatalkan' : 'Tiket belum dapat dibatalkan'}
      </h2>
      <p style="font-size:13px;color:var(--text-secondary);margin-top:4px;margin-bottom:14px">
        ${
          eligible
            ? 'Semua syarat sudah terpenuhi.'
            : 'Ada syarat pembatalan Cancel-to-Credit yang belum terpenuhi.'
        }
      </p>

      ${
        !eligible
          ? `
        <div class="cancel-error-box" style="margin-bottom:14px">
          <strong>Alasan:</strong> ${failedChecks.map((f) => f.failReason).join(' ')}<br/>
          <span style="display:inline-block;margin-top:4px">Tiket dan kode QR kamu <strong>tetap aktif</strong> dan masih bisa dipakai menonton.</span>
        </div>
      `
          : ''
      }

      <div>
        ${checks
          .map(
            (c) => `
          <div class="check-list-row">
            <span class="status-circle-icon ${c.passed ? 'pass' : 'fail'}">
              ${c.passed ? ICONS.check : '<strong style="font-size:13px">!</strong>'}
            </span>
            <div style="flex:1">
              <div style="font-weight:${c.passed ? '500' : '600'};color:${
                c.passed ? 'var(--text-body)' : 'var(--danger-red)'
              }">${c.label}</div>
              ${!c.passed ? `<div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">${c.failReason}</div>` : ''}
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <div class="sticky-bottom-box">
      ${
        eligible
          ? `<button class="btn-primary-navy gold-text" data-action="go-refund-summary" data-ticket-id="${ticket.id}">
              Lihat Pengembalian Dana
            </button>`
          : `<button class="btn-outline-navy" data-action="back">
              Kembali ke Tiket
            </button>`
      }
    </div>
  `;
}

export function renderRefundSummaryScreen(state) {
  const ticketId = state.route.params.ticketId || state.cancelContext.ticketId;
  const ticket = state.tickets.find((t) => t.id === ticketId) || state.tickets[0];
  if (!ticket) return renderPageHeader({ title: 'Ringkasan Pengembalian' });

  const refund = calculateRefund(ticket);
  const showSheet = state.cancelContext.showConfirmSheet;
  const consentChecked = state.cancelContext.consentChecked;

  return `
    ${renderPageHeader({ title: 'Ringkasan Pengembalian' })}
    <div class="screen-scroll screen-enter" style="padding:14px 16px 24px">
      <div class="tix-ticket-card" style="margin-bottom:16px">
        ${renderTicketSummaryHeader(ticket)}
        <div style="padding:16px;background:#FFF">
          <div class="kv-row">
            <span class="k">Total dibayar (${ticket.paymentMethod})</span>
            <span class="v">${formatRp(refund.totalPaid)}</span>
          </div>
          <div class="kv-row">
            <span class="k">Biaya layanan (tidak dikembalikan)</span>
            <span class="v">−${formatRp(refund.serviceFeeTotal)}</span>
          </div>
          <div class="kv-row" style="padding-bottom:12px;border-bottom:1px solid var(--border-light)">
            <span class="k">Biaya pembatalan (10% harga tiket)</span>
            <span class="v">−${formatRp(refund.cancellationFee)}</span>
          </div>
          <div class="kv-row" style="padding-top:12px">
            <span class="k" style="font-size:14px;color:var(--text-secondary)">Kredit diterima</span>
            <span class="v" style="font-size:21px;font-weight:800;color:var(--tix-navy)">${formatRp(refund.creditAmount)}</span>
          </div>
        </div>
      </div>

      <div class="cancel-info-banner">
        Dana dikembalikan sebagai <strong>TIX ID Credit</strong>, bukan ke ${ticket.paymentMethod}. Berlaku <strong>12 bulan</strong> (s.d. ${refund.expiryDate}) untuk pembelian berikutnya di TIX ID.
      </div>
    </div>

    <div class="sticky-bottom-box">
      <button class="btn-primary-navy gold-text" data-action="open-cancel-sheet">
        Lanjutkan
      </button>
    </div>

    ${showSheet ? renderCancelConfirmSheet(ticket, refund, consentChecked) : ''}
  `;
}

export function renderCancelProcessingScreen(state) {
  const ticketId = state.route.params.ticketId || state.cancelContext.ticketId;
  const ticket = state.tickets.find((t) => t.id === ticketId) || state.tickets[0];
  const step = state.route.params.step || 1;
  const seatLabel = ticket ? ticket.seats.join(', ') : 'A7';
  const chainLabel = ticket ? ticket.chain : 'XXI';

  // Aligned with Slide 54 rule: Cinema seat release is verified BEFORE QR invalidation & credit issuance
  const steps = [
    { label: 'Permintaan diterima', state: step >= 1 ? 'done' : 'idle' },
    {
      label: `Menunggu ${chainLabel} melepas kursi ${seatLabel}`,
      state: step === 1 ? 'loading' : step >= 2 ? 'done' : 'idle',
    },
    {
      label: 'Kode QR dinonaktifkan',
      state: step === 2 ? 'loading' : step >= 3 ? 'done' : 'idle',
    },
    {
      label: 'Penerbitan TIX ID Credit',
      state: step === 3 ? 'loading' : step >= 4 ? 'done' : 'idle',
    },
  ];

  return `
    ${renderPageHeader({ title: 'Sedang Diproses' })}
    <div class="screen-scroll screen-enter" style="padding:36px 20px 24px">
      <div class="hero-badge-circle">
        <div class="hero-badge-inner" style="letter-spacing:3px;font-size:24px">•••</div>
      </div>
      <h2 style="text-align:center;font-size:20px;font-weight:800;color:var(--tix-navy)">Pembatalan sedang diverifikasi</h2>
      <p style="text-align:center;font-size:13px;color:var(--text-secondary);margin-top:6px;margin-bottom:26px">
        Mohon tunggu. Kredit terbit setelah semua langkah selesai.
      </p>

      <div>
        ${steps
          .map(
            (s) => `
          <div class="check-list-row">
            ${
              s.state === 'done'
                ? `<span class="status-circle-icon pass">${ICONS.check}</span>`
                : s.state === 'loading'
                ? `<span class="status-spinner"></span>`
                : `<span class="status-circle-icon idle"></span>`
            }
            <span style="color:${s.state === 'idle' ? 'var(--text-secondary)' : 'var(--text-body)'};font-weight:${
              s.state === 'loading' ? '600' : '400'
            }">${s.label}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderCancelSuccessScreen(state) {
  const res = state.cancelContext.lastResult;
  if (!res) return renderPageHeader({ title: 'Pembatalan Berhasil' });

  return `
    ${renderPageHeader({ title: 'Pembatalan Berhasil' })}
    <div class="screen-scroll screen-enter" style="padding:30px 16px 24px">
      <div class="hero-badge-circle">
        <div class="hero-badge-inner">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#F7CB45" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
      </div>
      <h2 style="text-align:center;font-size:20px;font-weight:800;color:var(--tix-navy)">Tiket berhasil dibatalkan</h2>
      <p style="text-align:center;font-size:13px;color:var(--text-secondary);margin-top:6px;margin-bottom:22px">
        ${formatRp(res.creditAmount)} sudah masuk ke TIX ID Credit.
      </p>

      <div class="tix-ticket-card" style="padding:16px">
        <div class="kv-row"><span class="k">Nomor order</span><span class="v mono-num">${res.orderNumber}</span></div>
        <div class="kv-row"><span class="k">Film</span><span class="v">${res.movieTitle}</span></div>
        <div class="kv-row"><span class="k">Kursi dilepas</span><span class="v">${res.seats.join(', ')}</span></div>
        <div class="kv-row"><span class="k">Tanggal pembatalan</span><span class="v">${res.cancelDate}</span></div>
        <div class="kv-row" style="padding-bottom:12px;border-bottom:1px solid var(--border-light)">
          <span class="k">Berlaku sampai</span><span class="v">${res.expiryDate}</span>
        </div>
        <div class="kv-row" style="padding-top:12px">
          <span class="k" style="font-size:14px">Kredit diterima</span>
          <span class="v" style="font-size:20px;font-weight:800;color:var(--tix-navy)">${formatRp(res.creditAmount)}</span>
        </div>
      </div>
    </div>

    <div class="sticky-bottom-box">
      <button class="btn-primary-navy gold-text" data-action="view-credit-after-cancel">
        Lihat TIX ID Credit
      </button>
      <button class="btn-outline-navy" data-action="tab" data-to="home">
        Kembali ke Beranda
      </button>
    </div>
  `;
}

export function renderCancelFailedScreen(state) {
  const ticketId = state.route.params.ticketId || state.cancelContext.ticketId;
  const ticket = state.tickets.find((t) => t.id === ticketId) || state.tickets[0];
  const chainLabel = ticket ? ticket.chain : 'XXI';

  // Exact match to new_features/9. pembatalan_gagal.png + Deck Slide 54 & 59 SOP
  return `
    ${renderPageHeader({ title: 'Pembatalan Gagal' })}
    <div class="screen-scroll screen-enter" style="padding:28px 16px 24px">
      <div class="hero-badge-circle">
        <div class="hero-badge-inner" style="font-size:34px">!</div>
      </div>
      <h2 style="text-align:center;font-size:20px;font-weight:800;color:var(--tix-navy)">Tiket belum dibatalkan</h2>
      <p style="text-align:center;font-size:13px;color:var(--text-secondary);margin-top:6px;margin-bottom:18px">
        ${chainLabel} belum dapat memverifikasi pelepasan kursi.
      </p>

      <div class="cancel-error-box" style="margin-bottom:18px">
        Tiket dan kode QR tetap aktif. Tidak ada biaya dipotong dan tidak ada kredit diterbitkan.
      </div>

      <div>
        <div class="check-list-row">
          <span class="status-circle-icon pass">${ICONS.check}</span>
          <span>Permintaan diterima</span>
        </div>
        <div class="check-list-row">
          <span class="status-circle-icon fail"><strong style="font-size:13px">!</strong></span>
          <span>Pelepasan kursi gagal diverifikasi</span>
        </div>
        <div class="check-list-row">
          <span class="status-circle-icon idle"></span>
          <span style="color:var(--text-secondary)">Kredit tidak diterbitkan</span>
        </div>
      </div>

      <p style="font-size:11.5px;color:var(--text-muted);margin-top:16px;line-height:1.5">
        SOP Otomatis: Jika kendala berlanjut, transaksi ditandai untuk peninjauan teknis &amp; eskalasi Customer Support TIX ID.
      </p>
    </div>

    <div class="sticky-bottom-box">
      <button class="btn-primary-navy gold-text" data-action="retry-cancel" data-ticket-id="${ticket?.id || ''}">
        Coba Lagi
      </button>
      <button class="btn-outline-navy" data-action="open-ticket-detail" data-ticket-id="${ticket?.id || ''}">
        Kembali ke Tiket
      </button>
    </div>
  `;
}

export function renderTixCreditScreen(state) {
  // Exact match to new_features/7. tix_id_credit.png & 8. tix_id_credit_notifikasi.png
  return `
    ${renderPageHeader({ title: 'TIX ID Credit' })}
    <div class="screen-scroll screen-enter" style="padding:14px 16px 24px">
      <div class="credit-balance-card" style="margin-bottom:14px">
        <div style="font-size:13px;color:#DCE4F5;font-weight:500">Saldo TIX ID Credit</div>
        <div class="credit-balance-amount">${formatRp(state.tixCreditBalance)}</div>
        <div style="font-size:12.5px;color:#E2E8F0">
          ${
            state.tixCreditBalance > 0
              ? `Berlaku sampai ${state.creditExpiryDate}`
              : 'Belum ada kredit aktif · Batalkan tiket layak untuk menerima kredit'
          }
        </div>
      </div>

      <button class="btn-primary-navy gold-text" style="margin-bottom:24px" data-action="tab" data-to="home">
        Beli Tiket dengan Kredit
      </button>

      <h3 style="font-size:18px;font-weight:800;color:var(--tix-navy);margin-bottom:10px">Riwayat Kredit</h3>

      ${
        state.creditHistory.length === 0
          ? `
        <div style="padding:28px 16px;text-align:center;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border-light)">
          <div style="font-size:13.5px;font-weight:600;color:var(--text-primary)">Belum ada riwayat kredit</div>
          <p style="font-size:12px;color:var(--text-secondary);margin-top:4px;line-height:1.45">
            Kredit dari pembatalan tiket (Cancel-to-Credit) dan pemakaian kredit saat beli tiket akan tercatat di sini.
          </p>
        </div>
      `
          : `
        <div>
          ${state.creditHistory
            .map((item) => {
              const isPositive = item.amount >= 0;
              return `
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:12px 0;border-bottom:1px solid var(--border-light)">
                <div style="min-width:0;flex:1">
                  <div style="font-size:14px;font-weight:700;color:var(--text-body)">${item.title}</div>
                  <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px">${item.subtitle}</div>
                  <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px">${item.date}</div>
                </div>
                <div class="mono-num" style="font-size:14px;font-weight:700;color:${
                  isPositive ? 'var(--success-green)' : 'var(--danger-red)'
                };white-space:nowrap">
                  ${isPositive ? '+' : '−'}${formatRp(item.amount)}
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
      `
      }
    </div>
    ${renderBottomNav('tickets', state)}
  `;
}
