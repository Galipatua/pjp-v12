/* =====================================================================
   js/api.js — komunikasi dengan backend Google Apps Script (REST API)
   - semua panggilan = POST text/plain (menghindari CORS preflight yang diblok Apps Script)
   - setiap panggilan membawa kata sandi admin; salah -> kode galat "AUTH"
   ===================================================================== */
const API = { key: '', persisted: false, waitingLogin: false };
const KEY_STORE = 'pjp_key';
try { API.key = localStorage.getItem(KEY_STORE) || ''; API.persisted = !!API.key; } catch (e) { /* penyimpanan diblokir */ }

function assertConfigured() {
    if (typeof GAS_URL === 'undefined' || !GAS_URL || /XXXX/.test(GAS_URL)) {
        throw new Error('URL backend belum diisi. Buka js/config.js lalu isi GAS_URL dengan URL /exec dari Apps Script.');
    }
}

async function rpc(action, args) {
    assertConfigured();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 120000);
    let res;
    try {
        res = await fetch(GAS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ action: action, key: API.key, args: args || [] }),
            signal: ctrl.signal
        });
    } catch (e) {
        throw new Error(e && e.name === 'AbortError'
            ? 'Server terlalu lama menjawab'
            : 'Tidak bisa terhubung ke server. Periksa koneksi internet dan GAS_URL di js/config.js.');
    } finally {
        clearTimeout(timer);
    }
    let json;
    try { json = await res.json(); } catch (e) {
        throw new Error('Jawaban server bukan JSON. Pastikan deployment Apps Script diatur "Jalankan sebagai: Saya" dan "Siapa yang memiliki akses: Siapa saja", dan URL-nya berakhiran /exec.');
    }
    if (!json || json.success !== true) {
        const err = new Error((json && json.message) || 'Permintaan ditolak server');
        err.code = json && json.code;
        throw err;
    }
    if (!API.persisted && API.key) {                       // kata sandi baru terbukti benar -> ingat di browser ini
        try { localStorage.setItem(KEY_STORE, API.key); API.persisted = true; } catch (e) { /* abaikan */ }
    }
    return json.data;
}

// Nama sama dengan versi lama (google.script.run) supaya kode aplikasi tidak perlu diubah.
function gs(fn, ...args) { return rpc(fn, args); }

// ---- layar masuk admin ----
function askLogin(message) {
    return new Promise(resolve => {
        API.waitingLogin = true;
        const ov = document.getElementById('login-overlay');
        const form = document.getElementById('login-form');
        const input = document.getElementById('login-key');
        const err = document.getElementById('login-error');
        err.textContent = message || '';
        err.classList.toggle('hidden', !message);
        ov.classList.remove('hidden');
        ov.classList.add('flex');
        input.value = '';
        setTimeout(() => input.focus(), 50);
        form.onsubmit = ev => {
            ev.preventDefault();
            const v = input.value.trim();
            if (!v) return;
            API.key = v;
            API.persisted = false;
            ov.classList.add('hidden');
            ov.classList.remove('flex');
            API.waitingLogin = false;
            resolve();
        };
    });
}

// Seperti gs(), tetapi meminta kata sandi bila belum ada / salah, lalu mengulang.
async function gsLogin(fn, ...args) {
    assertConfigured();
    if (!API.key) await askLogin('');
    for (;;) {
        try {
            return await rpc(fn, args);
        } catch (e) {
            if (e && e.code === 'AUTH') {
                API.key = '';
                try { localStorage.removeItem(KEY_STORE); } catch (e2) { /* abaikan */ }
                await askLogin(e.message);
                continue;
            }
            throw e;
        }
    }
}

function logoutAdmin() {
    try { localStorage.removeItem(KEY_STORE); localStorage.removeItem('pjp_snap_v2'); } catch (e) { /* abaikan */ }
    location.reload();
}
