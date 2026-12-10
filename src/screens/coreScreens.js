import { ICONS } from '../components/icons.js';
import { renderTopSearchHeader, renderPageHeader, renderBottomNav } from '../components/ui.js';
import { MOVIES, CINEMAS, PROMO_BANNERS, DATES, formatRp } from '../data/mockData.js';

export function renderSplashScreen() {
  return `
    <div class="splash-screen" id="splashScreen" data-action="splash-continue">
      <!-- Subtle cinema doodle pattern matching 01. splash_screen.png -->
      <svg class="splash-pattern" viewBox="0 0 390 844" fill="none" stroke="#4D88B8" stroke-width="2.2">
        <rect x="20" y="34" width="90" height="65" rx="6" transform="rotate(-8 20 34)"/>
        <rect x="210" y="54" width="115" height="54" rx="8" transform="rotate(14 210 54)"/>
        <text x="225" y="92" fill="#4D88B8" stroke="none" font-size="22" font-weight="800" transform="rotate(14 225 92)">TICKET</text>
        <path d="M135 210 C135 170 245 170 245 210 L232 300 L148 300 Z"/>
        <circle cx="155" cy="182" r="16"/><circle cx="190" cy="168" r="18"/><circle cx="225" cy="182" r="16"/>
        <circle cx="42" cy="235" r="44"/><circle cx="42" cy="235" r="14"/>
        <rect x="165" y="610" width="76" height="110" rx="4" transform="rotate(20 165 610)"/>
        <rect x="24" y="690" width="88" height="72" rx="10" transform="rotate(-14 24 690)"/>
        <rect x="260" y="530" width="92" height="76" rx="8" transform="rotate(10 260 530)"/>
      </svg>

      <div class="splash-band">
        <div class="splash-logo">
          <span>TI</span><span style="position:relative;display:inline-block;margin-left:-12px">X<span class="splash-gold-notch"></span></span>
          <span style="margin-left:4px">ID</span>
        </div>
      </div>

      <div class="splash-loader-wrap">
        <div class="splash-progress-track">
          <div class="splash-progress-fill"></div>
        </div>
        <div style="color:rgba(255,255,255,0.68);font-size:11.5px;letter-spacing:0.04em">
          Memuat pengalaman bioskopmu...
        </div>
      </div>
    </div>
  `;
}

export function renderHomeScreen(state) {
  const nowPlayingAll = MOVIES.filter((m) => m.status === 'now_playing');
  const comingSoon = MOVIES.filter((m) => m.status === 'coming_soon');

  const filteredMovies = nowPlayingAll.filter((m) => {
    if (state.selectedChainFilter === 'Semua Film') return true;
    if (state.selectedChainFilter === 'Watchlist Saya') return state.watchlist.includes(m.id);
    return m.chains.includes(state.selectedChainFilter);
  });

  const activeList = filteredMovies.length > 0 ? filteredMovies : nowPlayingAll;
  const safeIdx = Math.min(state.featuredMovieIdx, activeList.length - 1);
  const featured = activeList[safeIdx] || nowPlayingAll[0];

  const chips = ['Semua Film', 'XXI', 'CGV', 'Cinépolis', 'Watchlist Saya'];

  return `
    ${renderTopSearchHeader(state)}
    <div class="screen-scroll screen-enter" id="homeScroll">
      ${
        !state.isLoggedIn && state.showLoginBanner
          ? `
        <div class="login-promo-bar">
          <span>Nikmati pengalaman terbaik TIX ID!</span>
          <div style="display:flex;align-items:center;gap:8px">
            <button class="login-promo-cta" data-action="nav" data-to="login">MASUK/DAFTAR</button>
            <button style="color:#FFF;display:inline-flex" data-action="dismiss-login-banner" aria-label="Tutup">
              ${ICONS.close}
            </button>
          </div>
        </div>
      `
          : ''
      }

      ${
        !state.isLoggedIn
          ? `
        <button class="city-bar" data-action="open-modal" data-modal="city">
          <span class="city-bar-left">${ICONS.pin}<span>${state.city}</span></span>
          <span style="color:#7E838C;display:inline-flex">${ICONS.chevronDown}</span>
        </button>

        <!-- Promo Carousel -->
        <div class="promo-banner-wrap">
          <div class="promo-banner-track" style="transform:translateX(-${state.promoSlideIdx * 100}%)">
            ${PROMO_BANNERS.map((b) => renderPromoSlide(b)).join('')}
          </div>
          <div class="promo-dots">
            ${PROMO_BANNERS.map(
              (_, i) =>
                `<button class="promo-dot ${i === state.promoSlideIdx ? 'active' : ''}" data-action="set-promo-slide" data-idx="${i}" aria-label="Slide ${
                  i + 1
                }"></button>`
            ).join('')}
          </div>
        </div>
      `
          : `
        <!-- Logged-In City Bar + TIX VIP Strip matching 10. home.png -->
        <button class="city-bar" data-action="open-modal" data-modal="city" style="padding:8px 16px">
          <span class="city-bar-left">${ICONS.pin}<span>${state.city}</span></span>
          <span style="color:#7E838C;display:inline-flex">${ICONS.chevronDown}</span>
        </button>

        <div class="tix-vip-strip" data-action="nav" data-to="profile">
          <img src="./assets/banner-tixvip.png" alt="Jadilah TIX VIP" />
        </div>

        <!-- Subtle Official TIX ID Credit Entry Bar when Logged In -->
        <button class="home-credit-pill" data-action="nav" data-to="tix_credit" style="width:calc(100% - 32px)">
          <span style="display:flex;align-items:center;gap:8px">
            <span style="color:var(--tix-gold-cta);display:inline-flex">${ICONS.wallet}</span>
            <span style="text-align:left">
              <div style="font-size:11px;color:#CBD5E1">TIX ID Credit · Cancel-to-Credit</div>
              <div class="credit-val">${formatRp(state.tixCreditBalance)}</div>
            </span>
          </span>
          <span style="display:inline-flex;align-items:center;gap:3px;font-size:11.5px;font-weight:600;color:#F8D48A">
            Lihat Dompet ${ICONS.chevronRight}
          </span>
        </button>
      `
      }

      <!-- Sedang Tayang Section -->
      <div class="section-header-row">
        <div class="section-title">
          <span style="font-size:20px">🎬</span>
          <span>Sedang Tayang</span>
        </div>
        <button class="gold-semua-pill" data-action="nav" data-to="search">
          Semua ${ICONS.chevronRight}
        </button>
      </div>

      <div class="filter-chip-row">
        ${chips
          .map((chip) => {
            const isActive = state.selectedChainFilter === chip;
            const heart = chip === 'Watchlist Saya' ? `${ICONS.heartOutline} ` : '';
            return `<button class="filter-chip ${isActive ? 'active' : ''}" data-action="filter-chain" data-chain="${chip}">${heart}${chip}</button>`;
          })
          .join('')}
      </div>

      ${
        state.selectedChainFilter === 'Watchlist Saya' && filteredMovies.length === 0
          ? `
        <div style="padding:36px 24px;text-align:center;color:var(--text-secondary);font-size:13px">
          Belum ada film di Watchlist kamu. Ketuk ikon hati pada halaman Detail Film untuk menambahkan.
        </div>
      `
          : `
        <div class="movie-carousel" id="movieCarousel">
          ${activeList
            .map(
              (m, idx) => `
            <div class="movie-card-hero ${idx === safeIdx ? 'active' : 'inactive'}" data-action="select-featured" data-idx="${idx}" data-movie-id="${m.id}">
              <div class="poster-frame">
                <img src="${m.poster}" alt="${m.title}" />
                ${m.isPresale ? '<span class="presale-badge">PRE-SALE</span>' : ''}
                ${m.rank ? `<span class="rank-badge">${m.rank}</span>` : ''}
              </div>
              <div class="movie-card-cta" data-action="open-movie" data-movie-id="${m.id}">BELI TIKET</div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="featured-movie-meta">
          <h3>${featured.title}</h3>
          <p>${featured.promoTagline}</p>
        </div>
      `
      }

      <!-- Akan Tayang Section -->
      <div class="section-header-row" id="akanTayangSection">
        <div class="section-title">
          <span style="font-size:18px">⏳</span>
          <span>Akan Tayang</span>
        </div>
        <button class="gold-semua-pill" data-action="nav" data-to="search">
          Semua ${ICONS.chevronRight}
        </button>
      </div>
      <div style="padding:0 16px 8px;font-size:12.5px;color:var(--text-secondary)">
        Film-film seru yang segera hadir di bioskop kesayanganmu!
      </div>

      <div class="coming-soon-row">
        ${comingSoon
          .map(
            (m) => `
          <div class="coming-soon-card" data-action="open-movie" data-movie-id="${m.id}">
            <div class="poster-frame">
              <img src="${m.poster}" alt="${m.title}" />
            </div>
            <div class="cs-title">${m.title}</div>
            <div class="cs-sub">${m.releaseDate} · ${m.ageRating}</div>
          </div>
        `
          )
          .join('')}
      </div>

      <div style="text-align:center;padding-bottom:10px">
        <button class="floating-peek-pill" data-action="scroll-coming-soon">
          Intip film yang bakal hadir! ⌄
        </button>
      </div>
    </div>
    ${renderBottomNav('home', state)}
  `;
}

function renderPromoSlide(b) {
  if (b.type === 'image') {
    return `<div class="promo-slide" data-action="open-modal" data-modal="promo" data-title="${b.title}"><img src="${b.image}" alt="${b.title}" /></div>`;
  }
  if (b.type === 'custom_cancel') {
    return `
      <div class="promo-slide" data-action="nav" data-to="tix_credit" style="background:linear-gradient(125deg,#1A2849 0%,#263E70 65%,#1E2B4D 100%);padding:16px 18px;display:flex;align-items:center;justify-content:space-between;color:#FFF">
        <div style="max-width:68%">
          <span style="background:#F4C957;color:#1E2B4D;font-size:9.5px;font-weight:800;padding:2px 8px;border-radius:99px">FITUR BARU TIX ID</span>
          <div style="font-size:16px;font-weight:800;margin-top:6px;line-height:1.25">Rencana Berubah?<br/>Batalkan jadi <span style="color:#F7CB45">TIX ID Credit</span>!</div>
          <div style="font-size:11px;color:#D4DEF0;margin-top:4px">Bisa dibatalkan hingga 3 jam sebelum jam tayang.</div>
        </div>
        <div style="width:74px;height:74px;border-radius:16px;background:rgba(247,203,69,0.16);border:1.5px solid rgba(247,203,69,0.5);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#F7CB45;font-weight:800;font-size:11px;text-align:center">
          <div style="font-size:20px">💳</div>
          <div>12 BLN</div>
        </div>
      </div>
    `;
  }
  return `
    <div class="promo-slide" data-action="open-modal" data-modal="promo" data-title="${b.title}" style="background:linear-gradient(120deg,#0E77D0 0%,#279CEB 100%);padding:16px 18px;display:flex;align-items:center;justify-content:space-between;color:#FFF">
      <div>
        <div style="font-size:11px;font-weight:700;opacity:0.9">DANA × TIX ID</div>
        <div style="font-size:18px;font-weight:800;margin-top:4px">Diskon Rp20.000!</div>
        <div style="font-size:11.5px;margin-top:3px;opacity:0.95">Min. transaksi Rp80.000 · Kuota harian terbatas</div>
      </div>
      <div style="background:#FFF;color:#0E77D0;font-weight:800;font-size:11.5px;padding:7px 12px;border-radius:99px">Cek Promo</div>
    </div>
  `;
}

export function renderCinemasScreen(state) {
  const sortedCinemas = [...CINEMAS].sort((a, b) => {
    const af = state.favoriteCinemas.includes(a.id) ? 0 : 1;
    const bf = state.favoriteCinemas.includes(b.id) ? 0 : 1;
    if (af !== bf) return af - bf;
    return a.name.localeCompare(b.name);
  });

  return `
    ${renderTopSearchHeader(state)}
    <div class="screen-scroll screen-enter">
      <button class="city-bar" data-action="open-modal" data-modal="city">
        <span class="city-bar-left">${ICONS.pin}<span>${state.city}</span></span>
        <span style="color:#7E838C;display:inline-flex">${ICONS.chevronDown}</span>
      </button>

      ${
        state.showFavTip
          ? `
        <div class="fav-tip-card">
          <div style="width:52px;height:52px;position:relative;flex-shrink:0">
            <svg width="52" height="52" viewBox="0 0 56 56" fill="none">
              <rect x="12" y="14" width="30" height="34" rx="5" fill="#1E2B4D"/>
              <rect x="38" y="24" width="10" height="24" rx="3" fill="#D7B067"/>
              <rect x="18" y="21" width="5" height="5" rx="1" fill="#FFF"/>
              <rect x="28" y="21" width="5" height="5" rx="1" fill="#FFF"/>
              <rect x="18" y="30" width="5" height="5" rx="1" fill="#FFF"/>
              <rect x="28" y="30" width="5" height="5" rx="1" fill="#FFF"/>
              <circle cx="14" cy="14" r="11" fill="#C5C7CC" stroke="#FFF" stroke-width="2"/>
              <path d="M14 8.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5L14 8.5z" fill="#FFF"/>
            </svg>
          </div>
          <div style="flex:1">
            <div class="fav-tip-title">Tandai bioskop favoritmu!</div>
            <div class="fav-tip-desc">
              Bioskop favoritmu akan berada paling atas pada daftar ini dan pada jadwal film.${
                state.isLoggedIn ? '' : ' Login untuk menggunakan fitur ini.'
              }
            </div>
            <button class="btn-mengerti" data-action="dismiss-fav-tip">MENGERTI</button>
          </div>
        </div>
      `
          : ''
      }

      <div>
        ${sortedCinemas
          .map((c) => {
            const isFav = state.favoriteCinemas.includes(c.id);
            return `
            <div class="cinema-row">
              <div class="cinema-row-left" style="flex:1" data-action="open-cinema" data-cinema-id="${c.id}">
                <button class="star-circle-btn ${isFav ? 'fav' : ''}" data-action="toggle-fav-cinema" data-cinema-id="${c.id}" data-stop-prop="true" aria-label="Favorit">
                  ${ICONS.star}
                </button>
                <span class="cinema-name">${c.name}</span>
              </div>
              <button style="color:#A5A8AD;display:inline-flex;padding:4px" data-action="open-cinema" data-cinema-id="${c.id}">
                ${ICONS.chevronRight}
              </button>
            </div>
          `;
          })
          .join('')}
      </div>
    </div>
    ${renderBottomNav('cinemas', state)}
  `;
}

export function renderCinemaDetailScreen(state) {
  const cinema = CINEMAS.find((c) => c.id === state.route.params.cinemaId) || CINEMAS[0];
  const playing = MOVIES.filter((m) => m.status === 'now_playing');
  const activeDate = state.draftBooking.dateId || DATES[1].id;

  return `
    ${renderPageHeader({ title: cinema.name, subtitle: cinema.city })}
    <div class="screen-scroll screen-enter">
      <div style="padding:12px 16px;background:var(--bg-subtle);border-bottom:1px solid var(--border-light);font-size:12px;color:var(--text-secondary)">
        ${cinema.address}
      </div>

      <div class="date-strip" style="border-bottom:1px solid var(--border-light)">
        ${DATES.map(
          (d) => `
          <button class="date-card ${d.id === activeDate ? 'active' : ''}" data-action="set-booking-date" data-date-id="${d.id}">
            <span class="d-num">${d.shortDate}</span>
            <span class="d-day">${d.day}</span>
          </button>
        `
        ).join('')}
      </div>

      ${playing
        .map(
          (m) => `
        <div class="cinema-schedule-block">
          <div style="display:flex;gap:12px;align-items:flex-start;margin-bottom:10px" data-action="open-movie" data-movie-id="${m.id}">
            <img src="${m.poster}" alt="${m.title}" style="width:52px;height:74px;object-fit:cover;border-radius:7px" />
            <div style="flex:1">
              <div style="font-size:14px;font-weight:700;color:var(--text-primary)">${m.title}</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:2px">${m.genre} · ${m.duration}</div>
              <span class="age-chip" style="margin-top:5px">${m.ageRating}</span>
            </div>
          </div>
          ${cinema.formats
            .map(
              (fmt) => `
            <div style="margin-top:10px">
              <div style="display:flex;justify-content:space-between;font-size:12px">
                <strong style="color:#6E7891">${fmt.name}</strong>
                <span style="color:var(--text-secondary)">${fmt.priceLabel}</span>
              </div>
              <div class="time-grid">
                ${fmt.times
                  .slice(0, 8)
                  .map(
                    (slot) => `
                  <button class="time-slot-btn" data-action="quick-pick-showtime"
                    data-movie-id="${m.id}"
                    data-cinema-id="${cinema.id}"
                    data-format="${fmt.name}"
                    data-studio="${fmt.studio}"
                    data-time="${slot.time}"
                    data-price="${slot.price || fmt.price}"
                    data-fee="${fmt.serviceFee}">
                    <span class="t-main">${slot.time}</span>
                    ${slot.sub ? `<span class="t-sub">${slot.sub}</span>` : ''}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderSearchScreen(state) {
  const q = (state.route.params.query || '').trim().toLowerCase();
  const matchedMovies = MOVIES.filter(
    (m) => !q || m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q)
  );
  const matchedCinemas = CINEMAS.filter((c) => !q || c.name.toLowerCase().includes(q));

  return `
    <header class="page-header" style="gap:8px">
      <button class="page-header-back" data-action="back">${ICONS.back}</button>
      <div style="flex:1;display:flex;align-items:center;gap:8px;background:var(--bg-input);border-radius:99px;padding:7px 12px">
        <span style="color:#1E2B4D;display:inline-flex">${ICONS.search}</span>
        <input id="searchInput" type="text" placeholder="Cari film atau bioskop di ${state.city}..." value="${
          state.route.params.query || ''
        }" style="border:none;outline:none;background:transparent;font-size:13.5px;width:100%" />
      </div>
    </header>
    <div class="screen-scroll screen-enter" style="padding:14px 16px">
      <div style="font-size:12px;font-weight:700;color:var(--text-secondary);text-transform:uppercase;margin-bottom:10px">
        Film (${matchedMovies.length})
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:22px">
        ${matchedMovies
          .map(
            (m) => `
          <button style="display:flex;gap:12px;align-items:center;text-align:left;width:100%" data-action="open-movie" data-movie-id="${m.id}">
            <img src="${m.poster}" alt="${m.title}" style="width:48px;height:68px;object-fit:cover;border-radius:7px;flex-shrink:0" />
            <div style="flex:1;min-width:0">
              <div style="font-size:14px;font-weight:700;color:var(--text-primary)">${m.title}</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:2px">${m.genre} · ${m.duration}</div>
              <div style="margin-top:4px;display:flex;gap:6px;align-items:center">
                <span class="age-chip">${m.ageRating}</span>
                <span style="font-size:11px;color:${m.status === 'now_playing' ? 'var(--tix-blue)' : '#9A7426'};font-weight:600">
                  ${m.status === 'now_playing' ? 'Sedang Tayang' : 'Akan Tayang'}
                </span>
              </div>
            </div>
            <span style="color:#A5A8AD">${ICONS.chevronRight}</span>
          </button>
        `
          )
          .join('')}
      </div>

      <div style="font-size:12px;font-weight:700;color:var(--text-secondary);text-transform:uppercase;margin-bottom:8px">
        Bioskop (${matchedCinemas.length})
      </div>
      <div>
        ${matchedCinemas
          .map(
            (c) => `
          <button class="cinema-row" style="padding:12px 2px" data-action="open-cinema" data-cinema-id="${c.id}">
            <span class="cinema-name">${c.name}</span>
            <span style="color:#A5A8AD">${ICONS.chevronRight}</span>
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderProfileScreen(state) {
  if (!state.isLoggedIn) {
    return `
      ${renderPageHeader({ title: 'Akun Saya' })}
      <div class="screen-scroll" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px 24px;text-align:center">
        <div style="width:84px;height:84px;border-radius:50%;background:var(--bg-bar);display:flex;align-items:center;justify-content:center;margin-bottom:14px">
          ${ICONS.userCircle}
        </div>
        <h3 style="font-size:17px;font-weight:700;color:var(--text-primary)">Belum Masuk Akun</h3>
        <p style="font-size:13px;color:var(--text-secondary);margin:6px 0 20px">Masuk untuk melihat TIX ID Credit, TIX VIP Coins, dan tiket aktifmu.</p>
        <button class="btn-primary-navy" data-action="nav" data-to="login">Masuk atau Daftar Akun</button>
      </div>
    `;
  }

  return `
    ${renderPageHeader({ title: 'Profil & Akun' })}
    <div class="screen-scroll screen-enter" style="padding:16px">
      <!-- Profile Summary Card -->
      <div style="display:flex;align-items:center;gap:14px;padding:16px;border-radius:14px;background:var(--bg-subtle);border:1px solid var(--border-light);margin-bottom:14px">
        <div style="width:52px;height:52px;border-radius:50%;background:var(--tix-navy);color:var(--tix-gold-cta);font-size:19px;font-weight:800;display:flex;align-items:center;justify-content:center">
          ${state.user.name.charAt(0)}
        </div>
        <div style="flex:1;min-width:0">
          <div style="font-size:16px;font-weight:700;color:var(--text-primary)">${state.user.name}</div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px">+62 ${state.user.phone}</div>
          <div style="margin-top:5px;display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:99px;background:#FFF4DA;color:#8D6517;font-size:11px;font-weight:700">
            ★ TIX VIP · ${state.user.vipCoins.toLocaleString('id-ID')} Coins
          </div>
        </div>
      </div>

      <!-- TIX ID Credit Wallet Card -->
      <div class="credit-balance-card" style="margin-bottom:16px;cursor:pointer" data-action="nav" data-to="tix_credit">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:12.5px;color:#DCE4F5;font-weight:500">Saldo TIX ID Credit</span>
          <span style="font-size:11px;background:rgba(247,203,69,0.2);color:var(--tix-gold-cta);padding:3px 8px;border-radius:99px;font-weight:700">Cancel-to-Credit</span>
        </div>
        <div class="credit-balance-amount" style="font-size:28px">${formatRp(state.tixCreditBalance)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#CBD5E1">
          <span>${state.tixCreditBalance > 0 ? `Berlaku sampai ${state.creditExpiryDate}` : 'Belum ada saldo kredit'}</span>
          <span style="color:var(--tix-gold-pill);font-weight:600">Detail & Riwayat ›</span>
        </div>
      </div>

      <!-- Account Menu List -->
      <div style="border-radius:12px;border:1px solid var(--border-light);overflow:hidden;margin-bottom:18px">
        <button class="cinema-row" data-action="nav" data-to="tix_credit">
          <span style="font-size:14px;font-weight:600;color:var(--text-primary)">TIX ID Credit & Riwayat</span>
          <span style="color:#A5A8AD">${ICONS.chevronRight}</span>
        </button>
        <button class="cinema-row" data-action="tab" data-to="tickets">
          <span style="font-size:14px;font-weight:600;color:var(--text-primary)">Tiket Saya & Transaksi</span>
          <span style="color:#A5A8AD">${ICONS.chevronRight}</span>
        </button>
        <button class="cinema-row" data-action="nav" data-to="notifications">
          <span style="font-size:14px;font-weight:600;color:var(--text-primary)">Notifikasi</span>
          <span style="color:#A5A8AD">${ICONS.chevronRight}</span>
        </button>
        <button class="cinema-row" data-action="open-modal" data-modal="cs" style="border-bottom:none">
          <span style="font-size:14px;font-weight:600;color:var(--text-primary)">Pusat Bantuan & Kebijakan Pembatalan</span>
          <span style="color:#A5A8AD">${ICONS.chevronRight}</span>
        </button>
      </div>

      <button class="btn-outline-danger" data-action="logout">Keluar Akun</button>
    </div>
  `;
}

export function renderNotificationsScreen(state) {
  return `
    ${renderPageHeader({ title: 'Notifikasi' })}
    <div class="screen-scroll screen-enter">
      ${
        state.notifications.length === 0
          ? `<div style="padding:48px 24px;text-align:center;color:var(--text-secondary);font-size:13px">Belum ada notifikasi.</div>`
          : state.notifications
              .map(
                (n) => `
          <button style="width:100%;text-align:left;padding:15px 16px;border-bottom:1px solid var(--border-light);background:${
            n.unread ? '#F7FBFF' : '#FFFFFF'
          };display:flex;gap:12px;align-items:flex-start" data-action="open-notif" data-notif-id="${n.id}">
            <div style="width:36px;height:36px;border-radius:10px;background:${
              n.type === 'credit' ? '#1E2B4D' : '#EDF5FD'
            };color:${
              n.type === 'credit' ? '#F7CB45' : '#408CE2'
            };display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:16px">
              ${n.type === 'credit' ? '💳' : n.type === 'ticket' ? '🎟️' : '🔔'}
            </div>
            <div style="flex:1">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:center">
                <strong style="font-size:13.5px;color:var(--text-primary)">${n.title}</strong>
                ${n.unread ? '<span style="width:7px;height:7px;border-radius:50%;background:var(--tix-blue);flex-shrink:0"></span>' : ''}
              </div>
              <p style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.45">${n.body}</p>
              <div style="font-size:11px;color:var(--text-muted);margin-top:6px">${n.time}</div>
            </div>
          </button>
        `
              )
              .join('')
      }
    </div>
  `;
}
