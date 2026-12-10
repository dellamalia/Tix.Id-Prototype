import { ICONS } from '../components/icons.js';
import {
  renderTopSearchHeader,
  renderPageHeader,
  renderBottomNav,
  renderTicketSummaryHeader,
} from '../components/ui.js';
import { formatRp, evaluateEligibility } from '../data/mockData.js';

export function renderTicketsScreen(state) {
  if (!state.isLoggedIn) {
    // Exact match to 04. tiket_belum_login.png
    return `
      ${renderTopSearchHeader(state)}
      <div class="screen-scroll screen-enter" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 22px;text-align:center">
        <div style="width:120px;height:120px;border-radius:50%;background:#FAFAFA;display:flex;align-items:center;justify-content:center;margin-bottom:14px">
          <svg width="70" height="54" viewBox="0 0 80 60" fill="none" stroke="#D5D7DC" stroke-width="3.2">
            <path d="M12 12a5 5 0 0 1 5-5h46a5 5 0 0 1 5 5v11a7 7 0 0 0 0 14v11a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5V37a7 7 0 0 0 0-14V12z"/>
            <line x1="33" y1="10" x2="33" y2="50" stroke-dasharray="4 5"/>
          </svg>
        </div>
        <p style="font-size:14px;color:var(--text-muted);margin-bottom:28px">Masuk untuk melihat tiket Anda</p>
        <button class="btn-primary-navy" data-action="nav" data-to="login">Masuk atau Daftar Akun</button>
      </div>
      ${renderBottomNav('tickets', state)}
    `;
  }

  const activeTab = state.activeTicketsTab;
  const cat = state.ticketCategoryFilter;
  const activeTickets = state.tickets.filter((t) => t.status === 'active' || t.status === 'pending');

  return `
    ${renderTopSearchHeader(state)}
    <div class="tix-tabs-2">
      <button class="tix-tab-btn ${activeTab === 'TIKET AKTIF' ? 'active' : ''}" data-action="set-tickets-tab" data-tab="TIKET AKTIF">TIKET AKTIF</button>
      <button class="tix-tab-btn ${activeTab === 'DAFTAR TRANSAKSI' ? 'active' : ''}" data-action="set-tickets-tab" data-tab="DAFTAR TRANSAKSI">DAFTAR TRANSAKSI</button>
    </div>

    <div class="screen-scroll screen-enter" style="padding:14px 16px 24px">
      <!-- Category Pills (Film / Makanan / Event) + TIX Credit Quick Pill -->
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:16px">
        <div style="display:flex;gap:8px">
          ${['Film', 'Makanan', 'Event']
            .map(
              (c) => `
            <button class="pill-rect ${cat === c ? 'active' : ''}" data-action="set-ticket-cat" data-cat="${c}">
              ${c}
              ${c === 'Film' && activeTickets.length > 0 && activeTab === 'TIKET AKTIF' ? '<span class="gold-dot"></span>' : ''}
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      ${
        cat !== 'Film'
          ? `
        <div style="padding:48px 16px;text-align:center;color:var(--text-secondary);font-size:13px">
          Belum ada transaksi ${cat} saat ini.
        </div>
      `
          : activeTab === 'TIKET AKTIF'
          ? renderActiveTicketsList(activeTickets, state)
          : renderTransactionHistoryList(state)
      }
    </div>
    ${renderBottomNav('tickets', state)}
  `;
}

function renderActiveTicketsList(activeTickets, state) {
  if (activeTickets.length === 0) {
    return `
      <div style="padding:40px 16px;text-align:center">
        <div style="font-size:34px;margin-bottom:10px">🎟️</div>
        <div style="font-size:15px;font-weight:700;color:var(--text-primary)">Tidak ada tiket aktif</div>
        <p style="font-size:13px;color:var(--text-secondary);margin:6px 0 18px">
          ${
            state.tixCreditBalance > 0
              ? `Kamu punya saldo TIX ID Credit ${formatRp(state.tixCreditBalance)} yang siap dipakai beli tiket baru!`
              : 'Yuk jelajahi film yang sedang tayang di bioskop favoritmu.'
          }
        </p>
        <button class="btn-primary-navy gold-text" data-action="tab" data-to="home">Cari Film Sekarang</button>
      </div>
    `;
  }

  return `
    <div style="display:flex;flex-direction:column;gap:16px">
      ${activeTickets
        .map((t) => (t.status === 'pending' ? renderPendingTicketCard(t) : renderIssuedTicketCard(t)))
        .join('')}
    </div>
  `;
}

function renderPendingTicketCard(ticket) {
  // Exact match to 19. tiket_menunggu_pembayaran.png
  return `
    <div class="tix-ticket-card">
      <div class="tix-ticket-header">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div class="tix-ticket-title">${ticket.movieTitle}</div>
          <div style="font-family:var(--font-serif);font-size:18px;font-weight:700">${ticket.chain}</div>
        </div>
        <div style="display:grid;grid-template-columns:72px 1fr 50px;gap:8px;margin-top:10px;font-size:12px">
          <div style="border-right:1px solid rgba(255,255,255,0.16);padding-right:6px">
            <div style="color:#B4C1D9;font-size:11px">${ticket.dayName}</div>
            <div style="font-weight:700;margin-top:2px">${ticket.shortDate}</div>
          </div>
          <div style="border-right:1px solid rgba(255,255,255,0.16);padding-right:6px">
            <div style="color:#B4C1D9;font-size:11px">Bioskop</div>
            <div style="font-weight:700;margin-top:2px">${ticket.cinemaName}, ${ticket.format}, ${ticket.studio}</div>
          </div>
          <div>
            <div style="color:#B4C1D9;font-size:11px">Jam</div>
            <div style="font-weight:700;margin-top:2px">${ticket.time}</div>
          </div>
        </div>
      </div>

      <div class="pending-stepper">
        <div class="pending-step active">
          <span style="width:24px;height:24px;border-radius:50%;border:2px solid var(--tix-navy);display:flex;align-items:center;justify-content:center;font-size:11px">🕒</span>
          <span>MENUNGGU PEMBAYARAN</span>
        </div>
        <div class="pending-step">
          <span style="width:24px;height:24px;border-radius:50%;border:1.5px solid #CFD3DA;display:flex;align-items:center;justify-content:center;font-size:10px">Rp</span>
          <span>PEMBAYARAN BERHASIL</span>
        </div>
        <div class="pending-step">
          <span style="width:24px;height:24px;border-radius:50%;border:1.5px solid #CFD3DA;display:flex;align-items:center;justify-content:center;font-size:10px">💺</span>
          <span>MEMERIKSA KURSI</span>
        </div>
        <div class="pending-step">
          <span style="width:24px;height:24px;border-radius:50%;border:1.5px solid #CFD3DA;display:flex;align-items:center;justify-content:center;font-size:10px">🎟️</span>
          <span>TIKET DITERBITKAN</span>
        </div>
      </div>

      <div style="padding:18px 16px;text-align:center">
        <div style="width:46px;height:46px;border-radius:50%;background:#FFF4DA;border:2.5px solid var(--tix-navy);margin:0 auto 10px;display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--tix-navy)">Rp</div>
        <div style="font-size:14.5px;font-weight:800;color:var(--text-body)">MENUNGGU PEMBAYARAN ANDA</div>
        <div style="font-size:12px;color:var(--danger-solid);margin-top:4px;line-height:1.4">
          Waktu pembayaran akan habis pada<br/><strong>10 Desember 2026, 15:18 WIB</strong>
        </div>

        <div style="margin:14px 0;text-align:left">
          <div class="kv-row"><span class="k">Metode Pembayaran</span><span class="v">${ticket.paymentMethod}</span></div>
          <div class="kv-row"><span class="k">Total</span><span class="v">${formatRp(ticket.totalPaid - (ticket.creditUsed || 0))}</span></div>
        </div>

        <button class="btn-primary-navy gold-text" data-action="resume-payment" data-ticket-id="${ticket.id}">
          Selesaikan Pembayaranmu
        </button>
      </div>
    </div>
  `;
}

function renderIssuedTicketCard(ticket) {
  // Exact match to 20. tiket_aktif.png (Navy + Warm Gold Scalloped Card)
  const { eligible, failedChecks } = evaluateEligibility(ticket);
  return `
    <div class="tix-ticket-card" style="cursor:pointer" data-action="open-ticket-detail" data-ticket-id="${ticket.id}">
      <div class="tix-ticket-header">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
          <div class="tix-ticket-title">${ticket.movieTitle}</div>
          <div style="font-family:var(--font-serif);font-size:18px;font-weight:700">${ticket.chain}</div>
        </div>
        <div style="display:grid;grid-template-columns:72px 1fr 50px;gap:8px;margin-top:10px;font-size:12px">
          <div style="border-right:1px solid rgba(255,255,255,0.16);padding-right:6px">
            <div style="color:#B4C1D9;font-size:11px">${ticket.dayName}</div>
            <div style="font-weight:700;margin-top:2px">${ticket.shortDate}</div>
          </div>
          <div style="border-right:1px solid rgba(255,255,255,0.16);padding-right:6px">
            <div style="color:#B4C1D9;font-size:11px">Bioskop</div>
            <div style="font-weight:700;margin-top:2px">${ticket.cinemaName}, ${ticket.format}, ${ticket.studio}</div>
          </div>
          <div>
            <div style="color:#B4C1D9;font-size:11px">Jam</div>
            <div style="font-weight:700;margin-top:2px">${ticket.time}</div>
          </div>
        </div>
      </div>

      <div class="tix-ticket-gold-body scallop-edge">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
          <div style="display:grid;grid-template-columns:92px 1fr;row-gap:8px;align-items:center;font-size:13px">
            <span style="color:#786131">Kode Booking</span>
            <span><span class="booking-code-chip">${ticket.bookingCode}</span></span>
            <span style="color:#786131">${ticket.seats.length} Tiket</span>
            <strong style="font-size:15px;color:#1D2B4C">${ticket.seats.join(', ')}</strong>
          </div>
          <button class="qr-tile-btn" data-action="open-modal" data-modal="qr" data-ticket-id="${ticket.id}" data-stop-prop="true">
            ${ICONS.qrSmall}
            <span>Kode QR</span>
          </button>
        </div>

        <div style="margin-top:14px;padding-top:10px;border-top:1px solid rgba(114,88,35,0.2);display:flex;justify-content:space-between;align-items:center;font-size:12px">
          <span style="color:#6E5727">
            ${
              eligible
                ? `Bisa dibatalkan s.d. <strong>${ticket.cutoffLabel}</strong>`
                : `<span style="color:#8B3A2B;font-weight:600">Tidak memenuhi syarat batal (${
                    failedChecks[0]?.id === 'cutoff_3h' ? '< 3 jam' : 'Tiket Promo'
                  })</span>`
            }
          </span>
          <button style="display:inline-flex;align-items:center;gap:4px;font-weight:700;color:var(--tix-navy);font-size:11.5px" data-action="toast" data-msg="E-ticket disimpan ke ponsel" data-stop-prop="true">
            ${ICONS.downloadCircle} DOWNLOAD
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderTransactionHistoryList(state) {
  // Exact match to 22. daftar_transaksi.png
  return `
    ${
      state.showTrxInfoBanner
        ? `
      <div style="background:var(--tix-blue-banner-bg);border-radius:12px;padding:13px 14px;display:flex;gap:12px;align-items:flex-start;margin-bottom:16px">
        <div style="width:38px;height:38px;border-radius:50%;background:var(--tix-blue-icon-bg);color:#FFFFFF;font-weight:900;font-size:20px;display:flex;align-items:center;justify-content:center;flex-shrink:0">!</div>
        <div style="flex:1">
          <div style="font-size:13px;font-weight:700;color:var(--tix-blue);line-height:1.35">Riwayat transaksi hanya tersedia untuk 3 tahun terakhir.</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;line-height:1.4">
            Butuh riwayat transaksi yang lebih lama? Silakan hubungi Customer Service.
          </div>
        </div>
        <button style="color:var(--text-secondary)" data-action="dismiss-trx-banner">${ICONS.close}</button>
      </div>
    `
        : ''
    }

    <div style="display:flex;flex-direction:column">
      ${
        state.tickets.length === 0
          ? `
        <div style="padding:36px 16px;text-align:center;color:var(--text-secondary);font-size:13px">
          <div style="font-size:30px;margin-bottom:8px">🧾</div>
          <div style="font-size:14.5px;font-weight:700;color:var(--text-primary)">Belum ada riwayat transaksi</div>
          <p style="margin-top:5px;line-height:1.45">Tiket yang baru kamu beli atau batalkan akan muncul di sini.</p>
        </div>
      `
          : state.tickets
        .map((t) => {
          const statusLabel =
            t.status === 'active'
              ? 'Berhasil'
              : t.status === 'pending'
              ? 'Menunggu'
              : 'Dibatalkan';
          const statusColor =
            t.status === 'active'
              ? 'var(--tix-blue)'
              : t.status === 'pending'
              ? '#D97706'
              : 'var(--danger-red)';
          return `
          <button style="display:flex;gap:12px;padding:14px 0;border-bottom:1px solid var(--border-light);text-align:left;width:100%;align-items:flex-start" data-action="open-ticket-detail" data-ticket-id="${t.id}">
            <img src="${t.poster}" alt="${t.movieTitle}" style="width:72px;height:102px;object-fit:cover;border-radius:9px;flex-shrink:0" />
            <div style="flex:1;min-width:0">
              <div style="font-size:14.5px;font-weight:700;color:var(--text-body)">${t.movieTitle}</div>
              <div style="display:flex;align-items:center;gap:5px;font-size:12.5px;color:var(--text-body);margin-top:5px">
                ${ICONS.pin}<span>${t.cinemaName}</span>
              </div>
              <div style="display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--text-body);margin-top:3px">
                <span style="color:#9AA0AA;display:inline-flex">${ICONS.ticketMini}</span>
                <span>Tiket (${t.seats.length})</span>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:6px">
                ${t.dateLabel}, <strong>${t.time}</strong>
              </div>
              ${
                t.status === 'cancelled'
                  ? `<div style="font-size:11.5px;color:var(--success-green);font-weight:600;margin-top:4px">
                      Kredit ${formatRp(t.refundedCredit || 0)} masuk ke TIX ID Credit
                    </div>`
                  : ''
              }
              <div style="text-align:right;margin-top:6px;font-size:13.5px;font-weight:600;color:${statusColor}">
                ${statusLabel}
              </div>
            </div>
          </button>
        `;
        })
        .join('')
      }
    </div>
  `;
}

export function renderTicketDetailScreen(state) {
  const ticketId = state.route.params.ticketId || state.tickets[0]?.id;
  const ticket = state.tickets.find((t) => t.id === ticketId) || state.tickets[0];
  if (!ticket) return renderPageHeader({ title: 'Tiket' });

  const isCancelled = ticket.status === 'cancelled';
  const { eligible } = evaluateEligibility(ticket);

  // Exact match to 21. detail_tiket_aktif.png + new_features/1. tiket_aktif_batalkan.png
  return `
    ${renderPageHeader({ title: isCancelled ? 'Dibatalkan' : 'Aktif' })}

    <div class="screen-scroll screen-enter" style="padding:14px 16px 24px">
      <div class="tix-ticket-card" style="margin-bottom:14px">
        ${renderTicketSummaryHeader(ticket)}

        <div class="tix-ticket-gold-body scallop-edge ${isCancelled ? 'cancelled' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
            <div style="display:grid;grid-template-columns:92px 1fr;row-gap:8px;align-items:center;font-size:13px">
              <span style="color:${isCancelled ? '#6B7280' : '#786131'}">Kode Booking</span>
              <span><span class="booking-code-chip" style="${isCancelled ? 'background:#D1D5DB;text-decoration:line-through' : ''}">${ticket.bookingCode}</span></span>
              <span style="color:${isCancelled ? '#6B7280' : '#786131'}">${ticket.seats.length} Tiket</span>
              <strong style="font-size:15px;color:${isCancelled ? '#4B5563' : '#1D2B4C'}">${ticket.seats.join(', ')}</strong>
            </div>
            <button class="qr-tile-btn ${isCancelled ? 'invalidated' : ''}" data-action="open-modal" data-modal="qr" data-ticket-id="${ticket.id}">
              ${ICONS.qrSmall}
              <span>${isCancelled ? 'Nonaktif' : 'Kode QR'}</span>
            </button>
          </div>
        </div>

        <div style="padding:14px 16px 16px;background:#FFF">
          <div class="kv-row" style="padding-bottom:10px;border-bottom:1px solid var(--border-light)">
            <span class="k" style="font-size:12px">NOMOR ORDER</span>
            <span class="v" style="display:inline-flex;align-items:center;gap:6px">
              <span class="mono-num">${ticket.orderNumber}</span>
              <button data-action="toast" data-msg="Nomor order disalin" style="display:inline-flex">${ICONS.copy}</button>
            </span>
          </div>

          <div style="padding:10px 0;border-bottom:1px solid var(--border-light)">
            <div class="kv-row">
              <span class="k" style="font-size:12.5px">KURSI ${ticket.format}</span>
              <span class="v">${formatRp(ticket.seatPrice)} <span style="color:var(--text-muted);font-weight:400">× ${ticket.seats.length}</span></span>
            </div>
            <div class="kv-row">
              <span class="k" style="font-size:12.5px">BIAYA LAYANAN*</span>
              <span class="v">${formatRp(ticket.serviceFee)} <span style="color:var(--text-muted);font-weight:400">× ${ticket.seats.length}</span></span>
            </div>
            <div class="kv-row">
              <span class="k" style="font-size:12.5px">METODE PEMBAYARAN</span>
              <span class="v">${ticket.paymentMethod}</span>
            </div>
          </div>

          <div class="kv-row" style="padding:12px 0;border-bottom:1px solid var(--border-light)">
            <span class="k" style="font-size:12.5px">TOTAL PEMBAYARAN</span>
            <span class="v" style="font-size:17px">${formatRp(ticket.totalPaid)}</span>
          </div>

          ${
            !isCancelled
              ? `
            <div style="padding-top:12px;display:flex;justify-content:space-between;align-items:center;font-size:13px">
              <span style="color:var(--text-body)">Download tiket ini ke ponselmu</span>
              <button style="display:inline-flex;align-items:center;gap:5px;font-weight:700;color:var(--tix-navy);font-size:12px" data-action="toast" data-msg="E-ticket disimpan ke ponsel">
                ${ICONS.downloadCircle} DOWNLOAD
              </button>
            </div>
          `
              : `
            <div style="margin-top:12px;padding:10px 12px;border-radius:8px;background:#ECFDF5;color:#065F46;font-size:12.5px;line-height:1.45">
              <strong>Tiket telah dibatalkan (${ticket.cancelledAt})</strong><br/>
              Kredit sebesar <strong>${formatRp(ticket.refundedCredit || 0)}</strong> telah masuk ke TIX ID Credit (berlaku s.d. ${ticket.creditExpiry || '10 Des 2027'}). Kode QR sudah dinonaktifkan dan kursi ${ticket.seats.join(', ')} telah dilepas kembali.
            </div>
          `
          }
        </div>
      </div>

      <div style="font-size:11.5px;color:var(--text-muted);padding:4px 0 12px">*TERMASUK PAJAK</div>

      <!-- Cancel-to-Credit Policy Banner (replaces old red non-refundable text per new_features/1) -->
      ${
        !isCancelled
          ? `
        <div class="cancel-info-banner" style="margin-bottom:14px">
          ${
            eligible
              ? `Rencana berubah? Tiket bisa dibatalkan sampai <strong>${ticket.cutoffLabel}</strong> dan dikembalikan sebagai <strong>TIX ID Credit</strong>.`
              : `Status pembatalan: <strong>${ticket.cutoffLabel}</strong>. Ketuk tombol di bawah untuk melihat detail syarat kelayakan.`
          }
        </div>
      `
          : ''
      }

      <div style="font-size:11px;color:var(--text-muted);line-height:1.5;padding:12px 0;border-top:1px solid var(--border-light);border-bottom:1px solid var(--border-light)">
        PT. Nusantara Elang Sejahtera<br/>
        NPWP: 082.710.605.5-077.000 · Capital Place Lt. 18<br/>
        Jl. Jenderal Gatot Subroto Kav. 18, Jakarta Selatan
      </div>

      <div style="padding-top:12px;font-size:13px;color:var(--text-body)">
        Butuh bantuan? <button class="link-blue" data-action="open-modal" data-modal="cs">Hubungi Kami</button>
      </div>
    </div>

    ${
      !isCancelled && ticket.status === 'active'
        ? `
      <div class="sticky-bottom-box">
        <button class="btn-outline-danger" data-action="start-cancel-flow" data-ticket-id="${ticket.id}">
          Batalkan Tiket
        </button>
      </div>
    `
        : isCancelled
        ? `
      <div class="sticky-bottom-box">
        <button class="btn-primary-navy gold-text" data-action="nav" data-to="tix_credit">
          Lihat TIX ID Credit
        </button>
      </div>
    `
        : ''
    }
  `;
}
