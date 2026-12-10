import { ICONS, renderQrSvg } from '../components/icons.js';
import { renderPageHeader, renderPaymentLogo } from '../components/ui.js';
import { MOVIES, CINEMAS, DATES, PAYMENT_METHODS, formatRp } from '../data/mockData.js';
import { getSeatMapKey } from '../store/AppStore.js';

export function renderMovieDetailScreen(state) {
  const movieId = state.route.params.movieId || state.draftBooking.movieId || MOVIES[0].id;
  const movie = MOVIES.find((m) => m.id === movieId) || MOVIES[0];
  const activeTab = state.route.params.tab || 'JADWAL';
  const showAllCinemas = !!state.route.params.showAllCinemas;
  const cinemaSearch = (state.route.params.cinemaSearch || '').trim().toLowerCase();
  const activeDate = state.draftBooking.dateId || DATES[1].id;
  const isWatchlisted = state.watchlist.includes(movie.id);

  // Sort favorites first, then keep real screenshot order (23 Paskal, Istana Plaza, JATOS XXI...)
  let visibleCinemas = [...CINEMAS].filter(
    (c) => !cinemaSearch || c.name.toLowerCase().includes(cinemaSearch)
  );
  if (!showAllCinemas && !cinemaSearch) {
    visibleCinemas = visibleCinemas.slice(0, 3);
  }

  const b = state.draftBooking;
  const hasSelection = b.movieId === movie.id && b.cinemaId && b.time;

  return `
    <div class="screen-scroll screen-enter" id="movieDetailScroll">
      <!-- Blurred Poster Hero matching 11. detail_film_jadwal_16des.png -->
      <div class="detail-hero-bg">
        <img src="${movie.poster}" alt="" />
        <div class="detail-hero-nav">
          <button class="circle-dark-btn" data-action="back" aria-label="Kembali">${ICONS.back}</button>
          <button class="circle-dark-btn" data-action="toast" data-msg="Link film disalin ke clipboard" aria-label="Bagikan">${ICONS.share}</button>
        </div>
      </div>

      <!-- Floating White Info Card -->
      <div class="detail-float-card">
        <div class="hunter-banner">🔥 ${movie.hunterBanner}</div>
        <div class="detail-card-body">
          <div class="detail-poster-sm">
            <img src="${movie.poster}" alt="${movie.title}" />
            ${movie.isPresale ? '<span class="detail-presale-bottom">PRE-SALE</span>' : ''}
          </div>
          <div style="flex:1;min-width:0">
            <h1 style="font-size:16px;font-weight:800;color:var(--text-body);line-height:1.25">${movie.title}</h1>
            <div class="detail-meta-grid">
              <span class="k">Genre</span><span class="v">${movie.genre}</span>
              <span class="k">Durasi</span><span class="v">${movie.duration}</span>
              <span class="k">Sutradara</span><span class="v">${movie.director}</span>
              <span class="k">Rating Usia</span><span class="v"><span class="age-chip">${movie.ageRating}</span></span>
            </div>
            <button class="trailer-btn" data-action="open-modal" data-modal="trailer" data-title="${movie.title}" data-duration="02:24">
              ${ICONS.play} Nonton Trailer
            </button>
          </div>
        </div>
      </div>

      <!-- Rating & Watchlist Strip -->
      <div class="rating-watchlist-strip">
        <div style="font-size:12.5px;color:var(--text-secondary);padding-right:10px;border-right:1px solid var(--border-light)">
          ${
            movie.rating
              ? `<div style="font-size:16px;font-weight:800;color:var(--tix-navy)">★ ${movie.rating} <span style="font-size:11px;font-weight:500;color:var(--text-muted)">/ 10</span></div><div style="font-size:11px;color:var(--text-muted)">Rating Penonton</div>`
              : `Film ini belum diberi nilai`
          }
        </div>
        <button style="padding-left:14px;text-align:left" data-action="toggle-watchlist" data-movie-id="${movie.id}">
          <div style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--text-body)">
            ${isWatchlisted ? ICONS.heartFilled : ICONS.heartOutline}
            <span>${isWatchlisted ? 'Dalam watchlist' : 'Masukkan watchlist'}</span>
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px">
            ${(movie.watchlistCount + (isWatchlisted ? 1 : 0)).toLocaleString('id-ID')} Orang
          </div>
        </button>
      </div>

      <!-- 2-Tab Bar -->
      <div class="tix-tabs-2">
        <button class="tix-tab-btn ${activeTab === 'TENTANG FILM' ? 'active' : ''}" data-action="set-detail-tab" data-tab="TENTANG FILM">TENTANG FILM</button>
        <button class="tix-tab-btn ${activeTab === 'JADWAL' ? 'active' : ''}" data-action="set-detail-tab" data-tab="JADWAL">JADWAL</button>
      </div>

      ${
        activeTab === 'TENTANG FILM'
          ? `
        <div style="padding:18px 16px 32px">
          <h3 style="font-size:14.5px;font-weight:700;color:var(--text-primary);margin-bottom:8px">Sinopsis</h3>
          <p style="font-size:13.5px;color:var(--text-body);line-height:1.6;margin-bottom:18px">${movie.synopsis}</p>

          <h3 style="font-size:14.5px;font-weight:700;color:var(--text-primary);margin-bottom:10px">Pemeran</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px">
            ${movie.cast
              .map(
                (actor) =>
                  `<span style="padding:6px 12px;border-radius:99px;background:var(--bg-bar);font-size:12.5px;color:var(--text-primary);font-weight:500">${actor}</span>`
              )
              .join('')}
          </div>

          <div class="cancel-info-banner">
            <strong>Perlindungan Cancel-to-Credit Aktif:</strong> Tiket reguler film ini dapat dibatalkan hingga <strong>3 jam sebelum jam tayang</strong> dan dikembalikan sebagai saldo <strong>TIX ID Credit</strong> (berlaku 12 bulan).
          </div>
        </div>
      `
          : movie.status === 'coming_soon'
          ? `
        <div style="padding:36px 24px;text-align:center">
          <div style="font-size:32px;margin-bottom:8px">⏳</div>
          <div style="font-size:15px;font-weight:700;color:var(--text-primary)">Segera Tayang — ${movie.releaseDate}</div>
          <p style="font-size:13px;color:var(--text-secondary);margin-top:6px;line-height:1.5">
            Jadwal bioskop akan tersedia saat masa pre-sale dibuka. Masukkan ke Watchlist agar tidak ketinggalan!
          </p>
        </div>
      `
          : `
        <!-- Date Selector matching 11-13 -->
        <div class="date-strip">
          ${DATES.map(
            (d) => `
            <button class="date-card ${d.id === activeDate ? 'active' : ''}" data-action="set-booking-date" data-date-id="${d.id}">
              <span class="d-num">${d.shortDate}</span>
              <span class="d-day">${d.day}</span>
            </button>
          `
          ).join('')}
        </div>

        <!-- Search Cinema + Filter -->
        <div style="padding:0 16px 12px;display:flex;gap:10px;border-bottom:8px solid var(--bg-bar)">
          <div style="flex:1;display:flex;align-items:center;gap:8px;border:1px solid #DCDFE4;border-radius:99px;padding:7px 13px;background:#FFF">
            <span style="color:#1E2B4D;display:inline-flex">${ICONS.search}</span>
            <input id="cinemaFilterInput" type="text" placeholder="Cari bioskop" value="${
              state.route.params.cinemaSearch || ''
            }" style="border:none;outline:none;font-size:13px;width:100%" />
          </div>
          <button data-action="toast" data-msg="Menampilkan semua bioskop ${state.city}" style="display:inline-flex;align-items:center;gap:6px;padding:0 14px;border-radius:99px;border:1.3px solid var(--tix-navy);color:var(--tix-navy);font-size:13px;font-weight:600">
            ${ICONS.filter} Filter
          </button>
        </div>

        <!-- Cinema Schedules -->
        ${visibleCinemas
          .map((c) => {
            const isFav = state.favoriteCinemas.includes(c.id);
            return `
            <div class="cinema-schedule-block">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
                <div style="display:flex;align-items:center;gap:9px;min-width:0">
                  <button class="star-circle-btn ${isFav ? 'fav' : ''}" data-action="toggle-fav-cinema" data-cinema-id="${c.id}">
                    ${ICONS.star}
                  </button>
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-primary);letter-spacing:0.01em">${c.name}</span>
                </div>
                <span class="chain-badge">${c.chain}</span>
              </div>

              ${c.formats
                .map(
                  (fmt) => `
                <div style="margin-top:12px">
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px">
                    <strong style="color:#6D778F">${fmt.name}</strong>
                    <span style="color:var(--text-secondary)">${fmt.priceLabel}</span>
                  </div>
                  <div class="time-grid">
                    ${fmt.times
                      .map((slot) => {
                        const isDisabled = slot.disabledOn && slot.disabledOn.includes(activeDate);
                        const isSelected =
                          hasSelection &&
                          b.cinemaId === c.id &&
                          b.formatName === fmt.name &&
                          b.time === slot.time;
                        return `
                        <button class="time-slot-btn ${isSelected ? 'selected' : ''}" ${
                          isDisabled ? 'disabled' : ''
                        }
                          data-action="select-showtime"
                          data-movie-id="${movie.id}"
                          data-cinema-id="${c.id}"
                          data-format="${fmt.name}"
                          data-studio="${fmt.studio}"
                          data-time="${slot.time}"
                          data-price="${slot.price || fmt.price}"
                          data-fee="${fmt.serviceFee}">
                          <span class="t-main">${slot.time}</span>
                          ${slot.sub ? `<span class="t-sub">${slot.sub}</span>` : ''}
                        </button>
                      `;
                      })
                      .join('')}
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          `;
          })
          .join('')}

        ${
          !showAllCinemas && !cinemaSearch
            ? `
          <div style="padding:18px 16px 26px;text-align:center">
            <button class="btn-outline-navy" style="width:auto;display:inline-flex;padding:0 24px;height:42px;font-size:13px" data-action="show-all-cinemas">
              LIHAT BIOSKOP LAINNYA
            </button>
          </div>
        `
            : '<div style="height:24px"></div>'
        }
      `
      }
    </div>

    ${
      movie.status === 'now_playing'
        ? `
      <button class="btn-sticky-bar" data-action="go-seat-selection" ${hasSelection ? '' : 'disabled'}>
        ${ICONS.ticketMini}
        <span>BELI TIKET</span>
      </button>
    `
        : ''
    }
  `;
}

export function renderSeatSelectionScreen(state) {
  const b = state.draftBooking;
  const cinema = CINEMAS.find((c) => c.id === b.cinemaId) || CINEMAS[2];
  const dateObj = DATES.find((d) => d.id === b.dateId) || DATES[1];
  const seatKey = getSeatMapKey(b.movieId, cinema.id, dateObj.id, b.time || '21:15');
  const takenSeats = state.takenSeatsByShowtime[seatKey] || ['E6', 'E7', 'F7', 'F8'];

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M'];
  const leftCols = [2, 3, 4, 5, 6, 7];
  const rightCols = [8, 9, 10, 11, 12, 13];
  const totalSeatPrice = b.selectedSeats.length * b.seatPrice;

  return `
    ${renderPageHeader({
      title: cinema.name,
      subtitle: `${dateObj.shortDate}  |  ${b.time || '21:15'}`,
      rightHtml: `<button data-action="back" title="Ubah Jam" style="display:inline-flex">${ICONS.clock}</button>`,
    })}

    <div class="seat-alert-bar">
      <div style="display:flex;align-items:center;gap:7px">
        <span style="width:16px;height:16px;border-radius:50%;border:1.4px solid var(--danger-red);color:var(--danger-red);font-size:10px;font-weight:800;display:inline-flex;align-items:center;justify-content:center">!</span>
        <span>Anak usia 2 tahun ke atas wajib membeli tiket.</span>
      </div>
    </div>

    <div class="seat-legend">
      <span class="seat-legend-item"><span class="seat-dot available"></span>Tersedia</span>
      <span class="seat-legend-item"><span class="seat-dot taken"></span>Tidak Tersedia</span>
      <span class="seat-legend-item"><span class="seat-dot selected"></span>Pilihanmu</span>
    </div>

    <div class="seat-map-stage screen-enter">
      <div class="seat-grid-rows">
        ${rows
          .map(
            (r) => `
          <div class="seat-row">
            ${leftCols
              .map((c) => {
                const id = `${r}${c}`;
                const isTaken = takenSeats.includes(id);
                const isSelected = b.selectedSeats.includes(id);
                return `<button class="seat-btn ${isTaken ? 'taken' : isSelected ? 'selected' : ''}" ${
                  isTaken ? 'disabled' : ''
                } data-action="toggle-seat" data-seat="${id}">${id}</button>`;
              })
              .join('')}
            <div class="seat-aisle"></div>
            ${rightCols
              .map((c) => {
                const id = `${r}${c}`;
                const isTaken = takenSeats.includes(id);
                const isSelected = b.selectedSeats.includes(id);
                return `<button class="seat-btn ${isTaken ? 'taken' : isSelected ? 'selected' : ''}" ${
                  isTaken ? 'disabled' : ''
                } data-action="toggle-seat" data-seat="${id}">${id}</button>`;
              })
              .join('')}
          </div>
        `
          )
          .join('')}
      </div>

      <div class="cinema-screen-wrap">
        <div class="cinema-screen-label">LAYAR BIOSKOP</div>
        <svg width="100%" height="18" viewBox="0 0 320 18" fill="none">
          <path d="M8 4 Q160 22 312 4" stroke="#7D89A4" stroke-width="4" stroke-linecap="round"/>
        </svg>
      </div>
    </div>

    <div class="seat-footer-summary">
      <div class="seat-footer-col">
        <span class="seat-footer-label">TOTAL HARGA</span>
        <span class="seat-footer-price ${b.selectedSeats.length === 0 ? 'empty' : ''}">${formatRp(totalSeatPrice)}</span>
      </div>
      <div class="seat-footer-col">
        <span class="seat-footer-label">TEMPAT DUDUK</span>
        ${
          b.selectedSeats.length === 0
            ? `<span style="font-size:12.5px;color:var(--text-muted)">Kursi belum dipilih</span>`
            : `<div class="seat-chips-wrap">${b.selectedSeats
                .map((s) => `<span class="seat-chip-navy">${s}</span>`)
                .join('')}</div>`
        }
      </div>
    </div>

    <button class="btn-sticky-bar" data-action="go-order-summary" ${b.selectedSeats.length === 0 ? 'disabled' : ''}>
      RINGKASAN ORDER ${b.selectedSeats.length > 0 ? `(${b.selectedSeats.length})` : ''}
    </button>
  `;
}

export function renderOrderSummaryScreen(state) {
  const b = state.draftBooking;
  const movie = MOVIES.find((m) => m.id === b.movieId) || MOVIES[0];
  const cinema = CINEMAS.find((c) => c.id === b.cinemaId) || CINEMAS[2];
  const dateObj = DATES.find((d) => d.id === b.dateId) || DATES[1];
  const qty = b.selectedSeats.length || 1;
  const seatSubtotal = b.seatPrice * qty;
  const feeSubtotal = b.serviceFee * qty;
  const totalPay = seatSubtotal + feeSubtotal;

  const mins = String(Math.floor(b.countdownSeconds / 60)).padStart(2, '0');
  const secs = String(b.countdownSeconds % 60).padStart(2, '0');

  const isCreditSelected = b.paymentMethod === 'TIX_CREDIT';
  const creditApplied = isCreditSelected ? Math.min(state.tixCreditBalance, totalPay) : 0;
  const remainingDue = totalPay - creditApplied;

  return `
    ${renderPageHeader({ title: 'Ringkasan Order' })}
    <div class="countdown-bar soft">
      Selesaikan pembayaran Anda dalam &nbsp;<strong id="countdownText">${mins} : ${secs}</strong>
    </div>

    <div class="screen-scroll screen-enter">
      <!-- Movie Summary -->
      <div style="padding:16px;display:flex;gap:14px;background:#FFF">
        <div class="detail-poster-sm" style="width:78px">
          <img src="${movie.poster}" alt="${movie.title}" style="width:78px;height:112px;border-radius:8px" />
          ${movie.isPresale ? '<span class="detail-presale-bottom">PRE-SALE</span>' : ''}
        </div>
        <div style="flex:1">
          <div style="font-family:var(--font-serif);font-size:17px;font-weight:700;color:#C49A4C">${cinema.chain}</div>
          <div style="font-size:15px;font-weight:700;color:var(--text-body);margin-top:3px">${movie.title}</div>
          <div style="margin-top:5px"><span class="age-chip">${movie.ageRating}</span></div>
          <div style="font-size:12.5px;font-weight:600;color:var(--text-body);margin-top:8px">${cinema.name}, ${b.studio || 'STUDIO 4'}</div>
          <div style="font-size:12.5px;color:var(--text-body);margin-top:3px">${dateObj.fullLabel}, ${b.time || '21:15'}</div>
        </div>
      </div>

      <!-- Detail Transaksi -->
      <div class="section-subtle-box">
        <div style="font-size:14.5px;font-weight:700;color:var(--text-body);margin-bottom:8px">Detail Transaksi</div>
        <div class="kv-row">
          <span class="k">${qty} TIKET</span>
          <span class="v">${b.selectedSeats.join(', ') || 'A7'}</span>
        </div>
        <div class="kv-row">
          <span class="k">KURSI</span>
          <span class="v">${formatRp(b.seatPrice)} <span style="color:var(--text-muted);font-weight:400">× ${qty}</span></span>
        </div>
        <div class="kv-row">
          <div>
            <div class="k">BIAYA LAYANAN</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:2px">Untuk membantu peningkatan pelayanan kami</div>
          </div>
          <span class="v">${formatRp(b.serviceFee)} <span style="color:var(--text-muted);font-weight:400">× ${qty}</span></span>
        </div>
        ${
          creditApplied > 0
            ? `
          <div class="kv-row" style="border-top:1px dashed #D8DCE3;margin-top:6px;padding-top:8px">
            <span class="k" style="color:var(--success-green);font-weight:600">POTONGAN TIX ID CREDIT</span>
            <span class="v" style="color:var(--success-green)">-${formatRp(creditApplied)}</span>
          </div>
        `
            : ''
        }
      </div>

      <!-- Metode Pembayaran -->
      <div style="padding:14px 16px 8px;background:var(--bg-subtle);font-size:14.5px;font-weight:700;color:var(--text-body)">
        Metode Pembayaran
      </div>
      <div>
        ${PAYMENT_METHODS.map((pm) => {
          const selected = b.paymentMethod === pm.id;
          const isCredit = pm.id === 'TIX_CREDIT';
          const disabledCredit = isCredit && state.tixCreditBalance <= 0;
          return `
            <div class="payment-option-row ${isCredit ? 'credit-payment-highlight' : ''}"
                 style="${disabledCredit ? 'opacity:0.55;cursor:not-allowed' : ''}"
                 ${disabledCredit ? '' : `data-action="select-payment" data-method="${pm.id}"`}>
              <div class="payment-option-head">
                <div class="payment-option-left">
                  ${renderPaymentLogo(pm.id)}
                  <div>
                    <div style="font-size:14px;font-weight:600;color:var(--text-body);display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                      <span>${pm.name}</span>
                      ${
                        isCredit
                          ? `<span class="badge-credit-new">Saldo ${formatRp(state.tixCreditBalance)}</span>`
                          : pm.badge
                          ? `<span style="background:#C29237;color:#FFF;font-size:9.5px;font-weight:700;padding:2px 7px;border-radius:4px">${pm.badge}</span>`
                          : ''
                      }
                    </div>
                  </div>
                </div>
                <span class="radio-circle ${selected ? 'selected' : ''}">
                  ${selected ? ICONS.check : ''}
                </span>
              </div>
              ${
                isCredit
                  ? `<div style="font-size:11.5px;color:var(--text-secondary);line-height:1.45">
                      ${
                        state.tixCreditBalance <= 0
                          ? 'Saldo TIX ID Credit kamu Rp0. Batalkan tiket yang memenuhi syarat untuk mendapatkan kredit.'
                          : state.tixCreditBalance >= totalPay
                          ? `Saldo mencukupi! Tiket langsung terbit tanpa perlu pindah aplikasi (sisa saldo ${formatRp(
                              state.tixCreditBalance - totalPay
                            )}).`
                          : `Saldo ${formatRp(state.tixCreditBalance)} akan otomatis memotong tagihan; sisa ${formatRp(
                              totalPay - state.tixCreditBalance
                            )} dibayar via QRIS.`
                      }
                    </div>`
                  : pm.description
                  ? `<div style="font-size:11.5px;color:var(--text-secondary);line-height:1.45">${pm.description}</div>`
                  : ''
              }
            </div>
          `;
        }).join('')}
      </div>

      <!-- Promo & Voucher -->
      <div style="padding:14px 16px;background:var(--bg-subtle);font-size:14px;font-weight:700;color:var(--text-body)">
        Promo &amp; Voucher
      </div>
      <div style="padding:14px 16px;background:#FFF;border-bottom:1px solid var(--border-light);display:flex;align-items:center;gap:10px;color:var(--text-muted);font-size:13px">
        <span style="padding:3px 6px;border-radius:4px;background:var(--bg-input);font-weight:800;font-size:11px">%</span>
        <span>Tidak ada promo/voucher saat ini.</span>
      </div>

      <!-- Updated Cancellation Policy & Notes -->
      <div style="padding:14px 16px;background:var(--bg-subtle);font-size:12px;line-height:1.55">
        <div style="color:var(--success-green);font-weight:500">
          * Tiket reguler dapat dibatalkan menjadi <strong>TIX ID Credit</strong> hingga 3 jam sebelum jam tayang (potongan biaya layanan + 10% harga tiket).
        </div>
        <div style="color:var(--danger-muted);margin-top:4px">
          * Untuk Anak usia 2 tahun keatas wajib membeli tiket
        </div>
        <div style="margin-top:12px;color:var(--text-body)">
          Dengan melanjutkan pembayaran, kamu menyetujui <span class="link-blue">Syarat &amp; Ketentuan</span> dan <span class="link-blue">Kebijakan Privasi</span>.
        </div>
      </div>

      <!-- TIX VIP Coins Banner matching 17. ringkasan_order_bawah.png -->
      <div style="padding:12px 16px;background:linear-gradient(90deg,#FCE5B0 0%,#EBF4FB 55%,#F3EFE6 100%);display:flex;align-items:center;gap:12px">
        <div style="font-size:26px">🪙</div>
        <div style="font-size:12.5px;color:var(--text-primary);line-height:1.4">
          Sip, kamu akan mendapatkan <strong>1000 TIX VIP coins</strong> dari transaksi ini! 🎁
        </div>
      </div>
    </div>

    <!-- Sticky Total & CTA -->
    <div style="background:#FFF;border-top:1px solid var(--border-light);flex-shrink:0">
      <div style="padding:11px 16px;display:flex;justify-content:space-between;align-items:center">
        <div>
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:600">TOTAL BAYAR</div>
          ${
            creditApplied > 0
              ? `<div style="font-size:10.5px;color:var(--success-green);font-weight:600">TIX ID Credit terpakai ${formatRp(creditApplied)}</div>`
              : ''
          }
        </div>
        <div style="font-size:19px;font-weight:800;color:var(--text-primary)" class="mono-num">
          ${formatRp(remainingDue)}
        </div>
      </div>
      <button class="btn-sticky-bar" data-action="submit-payment">
        ${
          isCreditSelected && remainingDue === 0
            ? 'BAYAR DENGAN TIX ID CREDIT'
            : 'SELESAIKAN PEMBAYARAN ANDA'
        }
      </button>
    </div>
  `;
}

export function renderPaymentQrisScreen(state) {
  const { ticketId, remainingToPay } = state.route.params;
  const ticket = state.tickets.find((t) => t.id === ticketId) || state.tickets[0];
  const amount = remainingToPay ?? ticket?.totalPaid ?? 29000;
  const secsTotal = state.draftBooking.countdownSeconds || 410;
  const mins = String(Math.floor(secsTotal / 60)).padStart(2, '0');
  const secs = String(secsTotal % 60).padStart(2, '0');

  return `
    ${renderPageHeader({ title: 'Menunggu Pembayaran', leftIcon: 'close' })}
    <div class="countdown-bar solid">
      Selesaikan pembayaran Anda dalam &nbsp;<strong id="countdownText">${mins} : ${secs}</strong>
    </div>

    <div class="screen-scroll screen-enter">
      <div style="padding:16px 20px 18px;text-align:center;background:#FFF">
        <div style="display:inline-block;font-weight:900;font-size:17px;letter-spacing:-0.03em;border:2px solid #111;padding:2px 8px;border-radius:4px;margin-bottom:8px">
          QRIS
        </div>
        <div style="font-size:14px;font-weight:700;color:var(--text-body);line-height:1.38">
          Pindai kode QR untuk membayar.<br/>Mohon jangan menutup aplikasi ini
        </div>
        <div style="font-size:13px;color:var(--tix-blue);font-weight:700;margin-top:5px" class="mono-num">
          Total Tagihan: ${formatRp(amount)}
        </div>

        <div style="display:inline-block;margin:12px auto;padding:7px;border:1px solid var(--border-light);border-radius:10px">
          ${renderQrSvg('QRIS-' + (ticket?.orderNumber || '21309360'), 166, false)}
        </div>

        <div>
          <button data-action="toast" data-msg="Kode QRIS berhasil disimpan ke galeri" style="padding:7px 20px;border-radius:99px;border:1.3px solid var(--tix-navy);color:var(--tix-navy);font-size:12px;font-weight:700;letter-spacing:0.03em">
            UNDUH KODE QR
          </button>
        </div>
      </div>

      <div style="padding:14px 18px 26px;background:var(--bg-subtle);border-top:1px solid var(--border-light)">
        <div style="font-size:14px;font-weight:700;color:var(--text-body);margin-bottom:8px">Cara Pembayaran QRIS</div>
        <ol style="padding-left:18px;font-size:12.5px;color:var(--text-secondary);line-height:1.7">
          <li>Buka aplikasi yang bisa scan QRIS</li>
          <li>Scan QRIS di atas</li>
          <li>Lanjutkan proses pembayaran</li>
          <li>Selesai</li>
          <li>Kamu juga bisa screenshot kode QRIS untuk permudah pembayaran</li>
        </ol>
      </div>
    </div>

    <button class="btn-sticky-bar" data-action="confirm-qris-paid" data-ticket-id="${ticket?.id || ''}">
      CEK STATUS PEMBAYARAN
    </button>
  `;
}
