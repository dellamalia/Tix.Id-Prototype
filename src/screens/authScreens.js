import { ICONS } from '../components/icons.js';
import { renderPageHeader } from '../components/ui.js';

export function renderLoginScreen(state) {
  const phoneVal = state.route.params.phone ?? '81517136956';
  const passVal = state.route.params.password ?? 'tixid2026';
  const showPass = !!state.route.params.showPass;
  const canSubmit = phoneVal.trim().length >= 8 && passVal.trim().length >= 4;

  return `
    ${renderPageHeader({ title: 'Masuk ke TIX ID' })}
    <div class="auth-body screen-enter">
      <div>
        <label class="tix-field-label" for="loginPhone">NOMOR TELEPON</label>
        <div class="tix-underline-input">
          <span class="phone-prefix">+62</span>
          <input id="loginPhone" type="tel" placeholder="81517136956" value="${phoneVal}" />
        </div>
      </div>

      <div>
        <label class="tix-field-label" for="loginPass">PASSWORD</label>
        <div class="tix-underline-input">
          <input id="loginPass" type="${showPass ? 'text' : 'password'}" placeholder="Masukkan Password" value="${passVal}" />
          <button type="button" data-action="toggle-login-pass" style="display:inline-flex">
            ${showPass ? ICONS.eye : ICONS.eyeOff}
          </button>
        </div>
      </div>

      <div style="font-size:13px;color:var(--text-body);margin-top:-6px">
        Lupa password? <button style="font-weight:700;color:var(--tix-navy)" data-action="toast" data-msg="Link reset password dikirim via SMS">Reset Password</button>
      </div>

      <div style="display:flex;gap:10px;align-items:center">
        <button class="btn-primary-navy" style="flex:1" data-action="submit-login" ${canSubmit ? '' : 'disabled'}>
          Masuk
        </button>
        <button title="Masuk Cepat (Akun Demo Kalina)" data-action="quick-demo-login" style="width:48px;height:48px;border-radius:8px;background:var(--bg-input);color:var(--text-secondary);display:flex;align-items:center;justify-content:center;flex-shrink:0">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 3H5a2 2 0 0 0-2 2v2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M17 21h2a2 2 0 0 0 2-2v-2"/><circle cx="12" cy="10" r="3"/><path d="M8.5 17c.8-1.6 2-2.4 3.5-2.4s2.7.8 3.5 2.4"/></svg>
        </button>
      </div>

      <div style="text-align:center;font-size:13px;color:var(--text-primary);margin-top:2px">Belum punya akun?</div>

      <button class="btn-outline-navy" data-action="nav" data-to="register">
        Daftar Sekarang
      </button>

      <!-- Subtle helper buttons for instant demo or guest browsing -->
      <div style="display:flex;flex-direction:column;gap:8px;align-items:center">
        <button data-action="quick-demo-login" style="font-size:12.5px;color:var(--tix-blue);font-weight:600;text-align:center;padding:4px">
          ⚡ Masuk cepat sebagai Kalina Putri Ardiyanti (Demo)
        </button>
        <button data-action="tab" data-to="home" style="font-size:12px;color:var(--text-secondary);font-weight:500;text-align:center;padding:2px">
          Lewati dulu, lihat film tanpa login →
        </button>
      </div>

      <div style="margin-top:auto;text-align:center;font-size:12.5px;color:var(--text-body);padding-bottom:8px">
        Butuh bantuan? Hubungi kami di <button class="link-blue" data-action="open-modal" data-modal="cs">Layanan Pelanggan</button>
      </div>
    </div>
  `;
}

export function renderRegisterScreen(state) {
  const nameVal = state.route.params.name ?? state.pendingRegister.name ?? '';
  const phoneVal = state.route.params.phone ?? state.pendingRegister.phone ?? '';
  const agreed = !!state.route.params.agreed;
  const canSubmit = nameVal.trim().length >= 2 && phoneVal.trim().length >= 8 && agreed;

  return `
    ${renderPageHeader({ title: 'Daftar TIX ID' })}
    <div class="auth-body screen-enter">
      <div>
        <label class="tix-field-label" for="regName">NAMA LENGKAP</label>
        <div class="tix-underline-input">
          <input id="regName" type="text" placeholder="Masukkan nama Anda" value="${nameVal}" />
        </div>
      </div>

      <div>
        <label class="tix-field-label" for="regPhone">NOMOR TELEPON</label>
        <div class="tix-underline-input">
          <span class="phone-prefix">+62</span>
          <input id="regPhone" type="tel" placeholder="Masukkan nomor handphone" value="${phoneVal}" />
        </div>
      </div>

      <label class="tix-checkbox-row" data-action="toggle-reg-agree">
        <span class="tix-checkbox-box ${agreed ? 'checked' : ''}">
          ${agreed ? ICONS.check : ''}
        </span>
        <span>
          Dengan melanjutkan, kamu menyetujui <span class="link-blue">Syarat &amp; Ketentuan</span> serta <span class="link-blue">Kebijakan Privasi</span> TIX ID.
        </span>
      </label>

      <button class="btn-primary-navy" data-action="submit-register" ${canSubmit ? '' : 'disabled'}>
        Daftar TIX ID
      </button>

      <button data-action="autofill-register" style="font-size:12px;color:var(--tix-blue);font-weight:600;text-align:center">
        Isi otomatis contoh (Kalina Putri Ardiyanti)
      </button>
    </div>
  `;
}

export function renderCreatePasswordScreen(state) {
  const p1 = state.route.params.p1 ?? '';
  const p2 = state.route.params.p2 ?? '';
  const show1 = !!state.route.params.show1;
  const show2 = !!state.route.params.show2;
  const valid = p1.length >= 8 && p1 === p2;

  return `
    ${renderPageHeader({ title: 'Buat Password' })}
    <div style="background:#F7F9FB;padding:12px 18px;font-size:13px;color:var(--text-secondary)">
      Buat passwordmu untuk akses masuk ke TIX ID
    </div>
    <div class="auth-body screen-enter">
      <div style="display:flex;gap:12px;align-items:flex-start">
        <div style="width:44px;height:44px;border-radius:10px;background:#1E2B4D;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:22px">💡</div>
        <p style="font-size:12.5px;color:var(--text-primary);line-height:1.45">
          Kami menyarankan untuk membuat kata sandi yang <strong>mudah diingat, tetapi hindari menggunakan data pribadi</strong> (misalnya: tanggal lahir)
        </p>
      </div>

      <div>
        <label class="tix-field-label" for="pass1">BUAT PASSWORD</label>
        <div class="tix-field-hint">(Min. 8 karakter, hanya huruf dan angka. Tanpa karakter khusus)</div>
        <div class="tix-underline-input">
          <input id="pass1" type="${show1 ? 'text' : 'password'}" placeholder="Buat passwordmu" value="${p1}" />
          <button type="button" data-action="toggle-pass1" style="display:inline-flex">${show1 ? ICONS.eye : ICONS.eyeOff}</button>
        </div>
      </div>

      <div>
        <label class="tix-field-label" for="pass2">KONFIRMASI PASSWORD</label>
        <div class="tix-underline-input">
          <input id="pass2" type="${show2 ? 'text' : 'password'}" placeholder="Ketik ulang password" value="${p2}" />
          <button type="button" data-action="toggle-pass2" style="display:inline-flex">${show2 ? ICONS.eye : ICONS.eyeOff}</button>
        </div>
        ${
          p2.length > 0 && p1 !== p2
            ? `<div style="font-size:11.5px;color:var(--danger-red);margin-top:6px">Konfirmasi password belum cocok.</div>`
            : ''
        }
      </div>

      <div style="margin-top:auto">
        <button class="btn-primary-navy" data-action="submit-password" ${valid ? '' : 'disabled'}>
          Simpan Password
        </button>
      </div>
    </div>
  `;
}

export function renderWelcomeScreen() {
  return `
    <div class="screen-scroll screen-enter" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px 24px;text-align:center">
      <svg width="132" height="110" viewBox="0 0 140 120" fill="none" style="margin-bottom:24px">
        <circle cx="70" cy="60" r="46" fill="#1E2B4D"/>
        <rect x="14" y="34" width="38" height="24" rx="4" transform="rotate(-24 14 34)" fill="#F7CB73"/>
        <rect x="88" y="22" width="38" height="24" rx="4" transform="rotate(24 88 22)" fill="#F7CB73"/>
        <rect x="92" y="54" width="38" height="24" rx="4" transform="rotate(14 92 54)" fill="#F8D48A"/>
        <rect x="46" y="14" width="48" height="92" rx="10" fill="#1A2D4E" stroke="#FFFFFF" stroke-width="3.5"/>
        <rect x="53" y="47" width="34" height="22" rx="4" fill="#F7CB73"/>
        <text x="70" y="62" text-anchor="middle" fill="#1E2B4D" font-size="13" font-weight="900">TIX</text>
      </svg>

      <h2 style="font-size:21px;font-weight:800;color:var(--text-body);letter-spacing:0.01em">SELAMAT DATANG DI TIX ID!</h2>
      <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.5;margin-top:10px;max-width:290px">
        Yey! Akunmu sudah aktif. Dapatkan tiket bioskop sekarang, dan eksplor aplikasi TIX ID untuk lebih banyak hiburan!
      </p>
    </div>
    <div class="sticky-bottom-box" style="border-top:none">
      <button class="btn-primary-navy" data-action="welcome-continue">Lanjutkan</button>
    </div>
  `;
}
