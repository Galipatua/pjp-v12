        // --- STORAGE KEYS ---

        const MONTH_NAMES = [
            'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
            'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];

        // --- POSTER COLOR THEMES ---
        const POSTER_THEMES = {
            purple: {
                id: 'purple',
                name: 'Ungu Klasik (Default)',
                bgTop: '#f3e8ff',
                bgMid: '#e9d5ff',
                bgBottom: '#f5d0fe',
                primaryDark: '#4c1d95',
                primaryAccent: '#7e22ce',
                neonBorder: '#d946ef',
                cardBorder: '#6b21a8',
                avatarCircle: '#c084fc',
                badgeBg: '#581c87',
                previewDot: '#7e22ce'
            },
            emerald: {
                id: 'emerald',
                name: 'Hijau Zamrud Islami',
                bgTop: '#ecfdf5',
                bgMid: '#d1fae5',
                bgBottom: '#dcfce7',
                primaryDark: '#064e3b',
                primaryAccent: '#047857',
                neonBorder: '#10b981',
                cardBorder: '#065f46',
                avatarCircle: '#6ee7b7',
                badgeBg: '#064e3b',
                previewDot: '#059669'
            },
            royal: {
                id: 'royal',
                name: 'Biru Langit / Royal',
                bgTop: '#eff6ff',
                bgMid: '#dbeafe',
                bgBottom: '#e0f2fe',
                primaryDark: '#1e3a8a',
                primaryAccent: '#1d4ed8',
                neonBorder: '#38bdf8',
                cardBorder: '#1e40af',
                avatarCircle: '#93c5fd',
                badgeBg: '#172554',
                previewDot: '#2563eb'
            },
            amber: {
                id: 'amber',
                name: 'Emas / Amber Hangat',
                bgTop: '#fffbeb',
                bgMid: '#fef3c7',
                bgBottom: '#ffedd5',
                primaryDark: '#78350f',
                primaryAccent: '#b45309',
                neonBorder: '#f59e0b',
                cardBorder: '#92400e',
                avatarCircle: '#fcd34d',
                badgeBg: '#451a03',
                previewDot: '#d97706'
            },
            rose: {
                id: 'rose',
                name: 'Merah Maroon Elegan',
                bgTop: '#fff1f2',
                bgMid: '#ffe4e6',
                bgBottom: '#fce7f3',
                primaryDark: '#881337',
                primaryAccent: '#be123c',
                neonBorder: '#f43f5e',
                cardBorder: '#9f1239',
                avatarCircle: '#fda4af',
                badgeBg: '#4c0519',
                previewDot: '#e11d48'
            },
            teal: {
                id: 'teal',
                name: 'Tosca / Teal Segar',
                bgTop: '#f0fdfa',
                bgMid: '#ccfbf1',
                bgBottom: '#e0f2fe',
                primaryDark: '#134e4a',
                primaryAccent: '#0f766e',
                neonBorder: '#14b8a6',
                cardBorder: '#115e59',
                avatarCircle: '#5eead4',
                badgeBg: '#042f2e',
                previewDot: '#0d9488'
            }
        };

        // --- INITIAL DEFAULT TEACHER DATA ---
        const DEFAULT_TEACHERS = [
            { id: 't1',  prefix: 'Bapak', name: 'Wildan',    hadits: 3, quran: 1, nasehat: 1, avatarMode: 'vector', traits: { beard: 'full', glasses: 'none', peci: 'white', skin: '#fcd5b5', smile: 'big', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't2',  prefix: 'Bapak', name: 'Na\'am',    hadits: 1, quran: 1, nasehat: 1, avatarMode: 'vector', traits: { beard: 'goatee', glasses: 'none', peci: 'white', skin: '#f3be96', smile: 'warm', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't3',  prefix: 'Bapak', name: 'Diki',      hadits: 1, quran: 1, nasehat: 0, avatarMode: 'vector', traits: { beard: 'clean', glasses: 'none', peci: 'white', skin: '#fcd5b5', smile: 'big', face: 'round', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't4',  prefix: 'Bapak', name: 'Arif',      hadits: 1, quran: 1, nasehat: 0, avatarMode: 'vector', traits: { beard: 'mustache', glasses: 'square', peci: 'white', skin: '#f3be96', smile: 'warm', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't5',  prefix: 'Bapak', name: 'Joko',      hadits: 0, quran: 1, nasehat: 1, avatarMode: 'vector', traits: { beard: 'goatee', glasses: 'none', peci: 'white', skin: '#fcd5b5', smile: 'big', face: 'round', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't6',  prefix: 'Bapak', name: 'Wahyu',     hadits: 0, quran: 1, nasehat: 1, avatarMode: 'vector', traits: { beard: 'clean', glasses: 'none', peci: 'white', skin: '#f3be96', smile: 'big', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't7',  prefix: 'Bapak', name: 'Supadi',    hadits: 0, quran: 1, nasehat: 0, avatarMode: 'vector', traits: { beard: 'mustache', glasses: 'round', peci: 'white', skin: '#e0a378', smile: 'warm', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't8',  prefix: 'Mas',   name: 'Putra',     hadits: 0, quran: 1, nasehat: 0, avatarMode: 'vector', traits: { beard: 'clean', glasses: 'none', peci: 'white', skin: '#fcd5b5', smile: 'big', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't9',  prefix: 'Cak',   name: 'Adi',       hadits: 0, quran: 1, nasehat: 0, avatarMode: 'vector', traits: { beard: 'goatee', glasses: 'none', peci: 'white', skin: '#f3be96', smile: 'big', face: 'round', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't10', prefix: 'Mas',   name: 'Raja',      hadits: 0, quran: 1, nasehat: 0, avatarMode: 'vector', traits: { beard: 'clean', glasses: 'none', peci: 'white', skin: '#fcd5b5', smile: 'warm', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't11', prefix: 'Bapak', name: 'Na\'im',    hadits: 0, quran: 1, nasehat: 0, avatarMode: 'vector', traits: { beard: 'goatee', glasses: 'square', peci: 'white', skin: '#f3be96', smile: 'warm', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't12', prefix: 'Mas',   name: 'Bima',      hadits: 0, quran: 1, nasehat: 0, avatarMode: 'vector', traits: { beard: 'clean', glasses: 'none', peci: 'white', skin: '#fcd5b5', smile: 'big', face: 'round', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't13', prefix: 'Bapak', name: 'Nur Salim', hadits: 0, quran: 0, nasehat: 1, avatarMode: 'vector', traits: { beard: 'full', glasses: 'round', peci: 'white', skin: '#e0a378', smile: 'warm', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } },
            { id: 't14', prefix: 'Bapak', name: 'Anshori',   hadits: 0, quran: 0, nasehat: 1, avatarMode: 'vector', traits: { beard: 'goatee', glasses: 'none', peci: 'white', skin: '#f3be96', smile: 'big', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 } }
        ];

        // --- APPLICATION STATE ---
        let teachers = [];
        let schedulesByMonth = {};
        let events = [];
        let activeYear = 2026;
        let activeMonth = 10; // 10 = November
        let activeReplacementContext = null;
        let activePosterMeetingIdx = null;
        let activePosterTheme = POSTER_THEMES.purple;
        let activeAvatarTeacherId = null;
        const ASSET_KEYS = ['logo', 'hadits', 'quran', 'nasehat', 'tanggal', 'lokasi', 'jam'];

        // =====================================================================
        // MATERI PENGAJIAN: nama, urutan, aktif, dan jam per KOLOM
        // Identitas materi tetap (hadits, quran, nasehat). Bobot pengajar, ikon, dan judul melekat
        // ke identitasnya; jam melekat ke kolom (urutan tampil). Minimal 1, maksimal 3 materi aktif.
        // =====================================================================
        const MATERI_KEYS = ['hadits', 'quran', 'nasehat'];
        const MATERI_DEFAULT = {
            order: ['quran', 'hadits', 'nasehat'],
            names: { hadits: 'Hadist K. Khotbah', quran: "Al Qur'an", nasehat: 'Nasehat' },
            active: { hadits: true, quran: true, nasehat: true },
            times: ['18:30-19.00', '19.15 - 19:45', '19.45 - 20:15']
        };
        const MATERI_ICON = {
            hadits: { fa: 'fa-scroll', color: 'text-amber-300' },
            quran: { fa: 'fa-book-quran', color: 'text-emerald-300' },
            nasehat: { fa: 'fa-comments', color: 'text-sky-300' }
        };
        const MATERI_TEXT = { hadits: 'text-amber-700', quran: 'text-emerald-700', nasehat: 'text-sky-700' };
        let materiCfg = JSON.parse(JSON.stringify(MATERI_DEFAULT));

        function normalizeMateri(m) {
            const d = MATERI_DEFAULT;
            const out = { order: [], names: {}, active: {}, times: [] };
            const ord = Array.isArray(m && m.order) ? m.order.filter(k => MATERI_KEYS.includes(k)) : [];
            out.order = Array.from(new Set(ord));
            d.order.forEach(k => { if (!out.order.includes(k)) out.order.push(k); });
            MATERI_KEYS.forEach(k => {
                const n = m && m.names ? String(m.names[k] || '').trim() : '';
                out.names[k] = n || d.names[k];
                out.active[k] = m && m.active && k in m.active ? !!m.active[k] : true;
            });
            if (!MATERI_KEYS.some(k => out.active[k])) out.active[out.order[0]] = true;
            for (let i = 0; i < 3; i++) {
                const t = m && Array.isArray(m.times) ? String(m.times[i] || '').trim() : '';
                out.times[i] = t || d.times[i];
            }
            return out;
        }

        // Materi yang tampil, berurutan sesuai kolom; jam diambil dari kolomnya.
        function visibleMateri() {
            return materiCfg.order.filter(k => materiCfg.active[k]).map((key, pos) => ({ key, pos, name: materiCfg.names[key], time: materiCfg.times[pos] || '' }));
        }
        function materiName(key) { return materiCfg.names[key] || key; }
        function isMateriActive(key) { return !!materiCfg.active[key]; }
        function materiTimeOf(key) { const v = visibleMateri().find(x => x.key === key); return v ? v.time : ''; }

        function parseTimeRange(s) {
            const m = String(s || '').match(/(\d{1,2})[:.](\d{2})\s*(?:WIB)?\s*[-–]\s*(\d{1,2})[:.](\d{2})/i);
            if (!m) return null;
            const p = n => String(n).padStart(2, '0');
            return { start: `${p(m[1])}:${m[2]}`, end: `${p(m[3])}:${m[4]}` };
        }

        // Jam total = jam mulai kolom pertama sampai jam selesai kolom terakhir.
        function materiTotalTime() {
            const v = visibleMateri();
            const a = parseTimeRange(v[0] && v[0].time);
            const b = parseTimeRange(v[v.length - 1] && v[v.length - 1].time);
            return a && b ? `${a.start} WIB - ${b.end} WIB` : '';
        }

        // Jadwal lama yang kolom materinya kosong diisi adil (pengajar berbobot > 0, tidak bentrok di hari itu).
        function fillMissingMateri() {
            let changed = false;
            Object.keys(schedulesByMonth).forEach(k => {
                const rows = schedulesByMonth[k] || [];
                const count = {};
                rows.forEach(r => MATERI_KEYS.forEach(s => { if (r[s]) count[r[s]] = (count[r[s]] || 0) + 1; }));
                rows.forEach(r => MATERI_KEYS.forEach(s => {
                    if (r[s]) return;
                    const busy = new Set(MATERI_KEYS.map(x => r[x]).filter(Boolean));
                    const pool = teachers.filter(t => (t[s] || 0) > 0 && !busy.has(t.name))
                        .sort((a, b) => (count[a.name] || 0) - (count[b.name] || 0) || (b[s] || 0) - (a[s] || 0));
                    r[s] = pool.length ? pool[0].name : 'Belum Ada Pengajar';
                    if (pool.length) count[pool[0].name] = (count[pool[0].name] || 0) + 1;
                    changed = true;
                }));
            });
            if (changed) { invalidateEff(); saveSchedulesToStorage(false); }
        }
        const emptyAssets = () => Object.fromEntries(ASSET_KEYS.map(k => [k, null]));
        let customAssets = emptyAssets();
        let customAssetImages = emptyAssets();
        let imageCache = {}; // caches loaded Image objects for teacher avatars
        let userGeminiApiKey = '';

        // =====================================================================
        // 1. DATA DARI SERVER, SIMPAN KE SHEETS, TAMPILAN INSTAN
        //    - tampil dulu dari salinan lokal (localStorage), lalu disinkronkan dengan server
        //    - simpan ke server hanya bila isinya berubah, satu panggilan per jenis data
        //    - foto/logo disimpan di IndexedDB; hanya yang berubah yang diunduh
        // =====================================================================
        let serverData = { teachers: [], schedules: {}, events: [], configRaw: '', waTemplate: '', eventTemplate: '', groupId: '', fonnteTokenSet: false, geminiKey: '', imgIndex: {} };
        let waSettings = { template: '', eventTemplate: '' };
        let serverSynced = false;          // selama false tidak ada yang ditulis ke Sheets (mencegah data lama menimpa data baru)
        const lastPhotoSaved = {};
        const lastAssetSaved = {};
        const _last = {};                  // isi terakhir yang sudah ada di server
        const _pushTimers = {};
        let _chain = Promise.resolve();

        // gs() dan gsLogin() didefinisikan di js/api.js (fetch ke Google Apps Script)

        function setSyncStatus(state, msg) {
            const el = document.getElementById('sync-status');
            if (!el) return;
            el.classList.remove('hidden', 'bg-slate-800', 'bg-emerald-700', 'bg-rose-700');
            if (state === 'hide') { el.classList.add('hidden'); return; }
            if (state === 'sync') { el.classList.add('bg-slate-800'); el.textContent = 'Menyinkronkan dengan Google Sheets...'; }
            else if (state === 'saving') { el.classList.add('bg-slate-800'); el.textContent = 'Menyimpan ke Sheets...'; }
            else if (state === 'saved') {
                el.classList.add('bg-emerald-700'); el.textContent = 'Tersimpan ✓';
                setTimeout(() => { if (el.textContent === 'Tersimpan ✓') el.classList.add('hidden'); }, 2000);
            } else { el.classList.add('bg-rose-700'); el.textContent = 'Gagal menyimpan: ' + (msg || ''); }
        }

        function enqueue(task) {
            if (!serverSynced) return;
            setSyncStatus('saving');
            _chain = _chain.then(task).then(() => { setSyncStatus('saved'); snapshotWrite(); }).catch(e => { console.error(e); setSyncStatus('error', e.message); });
        }

        function debounced(name, fn, ms) {
            clearTimeout(_pushTimers[name]);
            _pushTimers[name] = setTimeout(fn, ms || 700);
        }

        async function pushIfChanged(kind, json, send) {
            if (_last[kind] === json) return false;
            await send(json);
            _last[kind] = json;
            return true;
        }

        // ---- simpan: pengajar (+ foto), jadwal, acara, konfigurasi, aset ----
        function liteTeachers() {
            return teachers.map(tc => { const c = Object.assign({}, tc); delete c.photoDataUrl; delete c.rawSourcePhoto; return c; });
        }

        function pushTeachers() {
            debounced('teachers', () => enqueue(async () => {
                await pushIfChanged('teachers', JSON.stringify(liteTeachers()), j => gs('saveTeachers', j));
                for (const tc of teachers) {
                    if (tc.photoDataUrl) {
                        if (lastPhotoSaved[tc.id] !== tc.photoDataUrl) {
                            await gs('savePhoto', tc.id, tc.photoDataUrl);
                            lastPhotoSaved[tc.id] = tc.photoDataUrl;
                            imgDb.set('foto_' + tc.id, { ver: null, url: tc.photoDataUrl });
                        }
                    } else if (lastPhotoSaved[tc.id]) {
                        await gs('deletePhoto', tc.id);
                        delete lastPhotoSaved[tc.id];
                        imgDb.del('foto_' + tc.id);
                    }
                }
                for (const id of Object.keys(lastPhotoSaved)) {
                    if (!teachers.some(tc => tc.id === id)) { await gs('deletePhoto', id); delete lastPhotoSaved[id]; imgDb.del('foto_' + id); }
                }
            }));
        }

        function pushSchedules() {
            debounced('schedules', () => enqueue(async () => {
                const base = JSON.stringify(schedulesByMonth);
                const active = JSON.stringify(getAllEffectiveRows());
                if (_last.base === base && _last.active === active) return;
                await gs('saveScheduleBundle', base, active);
                _last.base = base;
                _last.active = active;
            }));
        }

        function reportGroupResult(r) {
            if (!r) return;
            if (r.mode === 'baru') showToast('Pesan acara terkirim ke grup', 'success');
            else if (r.mode === 'perubahan') showToast('Pesan [PERUBAHAN] terkirim ke grup', 'success');
            else if (r.mode === 'lewati') showToast('Pesan yang sama sudah pernah terkirim ke grup', 'info');
            else if (r.mode === 'tunggu' || r.mode === 'mati') showToast(r.info, 'info');
            else if (r.mode === 'gagal') showToast('Gagal kirim ke grup: ' + r.info, 'error');
        }

        async function saveEventBundleNow() {
            const ev = JSON.stringify(events);
            const active = JSON.stringify(getAllEffectiveRows());
            if (_last.events === ev && _last.active === active) return;
            await gs('saveEventBundle', ev, active);
            _last.events = ev;
            _last.active = active;
        }

        // Simpan acara; bila acara jatuh HARI INI (dan sudah lewat 05.00) server langsung mengirim ke grup.
        function pushEvents(afterId) {
            debounced('events', () => enqueue(async () => {
                await saveEventBundleNow();
                if (afterId) reportGroupResult(await gs('autoSendAfterSave', afterId));
            }));
        }

        // Tombol kirim manual: simpan dulu, lalu kirim ke grup (selalu mengirim).
        function sendEventToGroupNow(id) {
            clearTimeout(_pushTimers.events);
            enqueue(async () => {
                await saveEventBundleNow();
                reportGroupResult(await gs('sendEventNow', id));
            });
        }

        function pushConfig(json) {
            serverData.configRaw = json;
            debounced('config', () => enqueue(() => pushIfChanged('config', json, j => gs('saveConfig', j))), 900);
        }

        function pushAssets() {
            debounced('assets', () => enqueue(async () => {
                for (const k of ASSET_KEYS) {
                    const v = customAssets[k] || null;
                    if ((lastAssetSaved[k] || null) !== v) {
                        await gs('saveAsset', k, v);
                        lastAssetSaved[k] = v;
                        if (v) imgDb.set('aset_' + k, { ver: null, url: v }); else imgDb.del('aset_' + k);
                    }
                }
            }), 500);
        }

        // Tombol dua langkah untuk aksi yang tidak bisa ditarik kembali (kirim WA).
        function armConfirm(btn, armedLabel, fn) {
            if (btn.dataset.armed === '1') {
                clearTimeout(btn._armT);
                btn.dataset.armed = '';
                btn.innerHTML = btn.dataset.orig;
                fn();
                return;
            }
            btn.dataset.orig = btn.innerHTML;
            btn.dataset.armed = '1';
            btn.textContent = armedLabel;
            btn._armT = setTimeout(() => { btn.dataset.armed = ''; btn.innerHTML = btn.dataset.orig; }, 4000);
        }

        // ---- salinan lokal: tampil instan saat dibuka, lalu disinkronkan ----
        const SNAP_KEY = 'pjp_snap_v2';

        function snapshotWrite() {
            if (!serverSynced) return;
            debounced('snap', () => {
                try {
                    localStorage.setItem(SNAP_KEY, JSON.stringify({
                        v: 2, ts: Date.now(),
                        teachers: liteTeachers(), schedules: schedulesByMonth, events: events,
                        configRaw: serverData.configRaw, waTemplate: waSettings.template, eventTemplate: waSettings.eventTemplate,
                        groupId: serverData.groupId, fonnteTokenSet: serverData.fonnteTokenSet, imgIndex: serverData.imgIndex
                    }));
                } catch (e) { /* penyimpanan lokal penuh / diblokir: abaikan */ }
            }, 1200);
        }

        function snapshotRead() {
            try {
                const s = JSON.parse(localStorage.getItem(SNAP_KEY) || 'null');
                return s && s.v === 2 && Array.isArray(s.teachers) && s.teachers.length ? s : null;
            } catch (e) { return null; }
        }

        // ---- gambar: IndexedDB (foto kartun & logo/ikon) ----
        const imgDb = (() => {
            let dbp = null;
            const open = () => dbp || (dbp = new Promise((res, rej) => {
                try {
                    const r = indexedDB.open('pjp_img_v1', 1);
                    r.onupgradeneeded = () => r.result.createObjectStore('img');
                    r.onsuccess = () => res(r.result);
                    r.onerror = () => rej(r.error);
                } catch (e) { rej(e); }
            }));
            return {
                all() {
                    return open().then(db => new Promise((res, rej) => {
                        const out = {};
                        const c = db.transaction('img', 'readonly').objectStore('img').openCursor();
                        c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } else res(out); };
                        c.onerror = () => rej(c.error);
                    })).catch(() => ({}));
                },
                set(k, v) { return open().then(db => { db.transaction('img', 'readwrite').objectStore('img').put(v, k); }).catch(() => {}); },
                del(k) { return open().then(db => { db.transaction('img', 'readwrite').objectStore('img').delete(k); }).catch(() => {}); }
            };
        })();

        function applyImage(name, url) {
            if (name.startsWith('foto_')) {
                const id = name.slice(5);
                const tc = teachers.find(x => x.id === id);
                if (!tc) return;
                tc.photoDataUrl = url;
                lastPhotoSaved[id] = url;
                if (!tc.avatarMode || tc.avatarMode === 'vector') tc.avatarMode = 'raw';
                preloadImageToCache(id, url);
            } else if (name.startsWith('aset_')) {
                const k = name.slice(5);
                if (!ASSET_KEYS.includes(k)) return;
                customAssets[k] = url;
                lastAssetSaved[k] = url;
                const img = new Image();
                img.onload = () => { customAssetImages[k] = img; updateAssetPreviewsUI(); };
                img.src = url;
            }
        }

        function imagesApplied() {
            updateAssetPreviewsUI();
            setTimeout(renderAll, 80);
        }

        // cacheOnly = true: hanya dari IndexedDB (dipakai saat tampil instan, sebelum server menjawab)
        async function loadImagesFromServer(cacheOnly) {
            try {
                const idx = serverData.imgIndex || {};
                const names = Object.keys(idx).filter(n => /^(foto|aset)_/.test(n));
                const cached = await imgDb.all();
                const need = [];
                names.forEach(n => {
                    const c = cached[n];
                    if (c && c.ver === idx[n]) applyImage(n, c.url); else need.push(n);
                });
                if (names.length) imagesApplied();
                if (cacheOnly) return;

                if (!Object.keys(idx).length) {                  // belum ada indeks (pertama kali / migrasi): ambil semua sekali
                    const imgs = await gs('getImages');
                    serverData.imgIndex = imgs.index || {};
                    Object.entries(imgs.photos || {}).forEach(([id, u]) => { applyImage('foto_' + id, u); imgDb.set('foto_' + id, { ver: serverData.imgIndex['foto_' + id], url: u }); });
                    Object.entries(imgs.assets || {}).forEach(([k, u]) => { applyImage('aset_' + k, u); imgDb.set('aset_' + k, { ver: serverData.imgIndex['aset_' + k], url: u }); });
                    imagesApplied();
                    return;
                }
                if (need.length) {                                // hanya gambar yang berubah / belum ada di perangkat ini
                    const got = await gs('getImagesByName', need);
                    Object.entries(got).forEach(([n, u]) => { applyImage(n, u); imgDb.set(n, { ver: idx[n], url: u }); });
                    imagesApplied();
                }
                Object.keys(cached).forEach(n => { if (!(n in idx)) imgDb.del(n); });
            } catch (e) {
                showToast('Gagal memuat foto/logo: ' + e.message, 'error');
            }
        }

        // =====================================================================
        // 2. MEMULAI APLIKASI
        // =====================================================================
        function showLoadError(msg) {
            const txt = document.getElementById('loading-text');
            const ov = document.getElementById('loading-overlay');
            if (!txt || !ov) return;
            ov.classList.remove('hidden');
            document.getElementById('sync-shield').classList.add('hidden');
            ov.querySelector('i')?.classList.remove('fa-spin');
            txt.textContent = msg;
            txt.classList.remove('text-slate-600');
            txt.classList.add('text-rose-700');
            document.getElementById('loading-retry').classList.remove('hidden');
        }

        let appLoaded = false;
        let appStarted = false;

        function setLoadingText(msg) {
            const el = document.getElementById('loading-text');
            if (el && !appLoaded && !el.classList.contains('text-rose-700')) el.textContent = msg;
        }

        // Galat apa pun saat memuat ditampilkan di layar, bukan diam-diam.
        window.addEventListener('error', e => {
            if (appLoaded || /ResizeObserver|tailwind/i.test(String(e.message))) return;
            showLoadError('Galat skrip: ' + e.message + (e.lineno ? ' (baris ' + e.lineno + ')' : '') + '. Klik "Muat Ulang".');
        });
        window.addEventListener('unhandledrejection', e => {
            if (appLoaded) return;
            showLoadError('Galat saat memuat: ' + (e.reason && e.reason.message ? e.reason.message : e.reason) + '. Klik "Muat Ulang".');
        });

        // Menyiapkan semua tampilan dari data (server atau salinan lokal).
        function bootView(data, isSnapshot) {
            applyServerData(data);
            if (!isSnapshot && (data.teachers || []).length) _last.teachers = JSON.stringify(liteTeachers());
            if (!isSnapshot) { _last.base = JSON.stringify(schedulesByMonth); _last.events = JSON.stringify(events); if (serverData.configRaw) _last.config = serverData.configRaw; }
            loadDocConfig();
            applyMateriLabels();
            initRekapControls();
            renderPowerButton();
            loadGeminiApiKey();
            renderPosterThemeSelector();
            document.getElementById('select-month').value = activeMonth;
            document.getElementById('select-year').value = activeYear;
            if (!isSnapshot) {
                if (!serverData.configRaw) saveDocConfig();   // simpan nilai bawaan agar server punya jam & lokasi
                ensureHorizon();
                ensureScheduleExistsForActivePeriod();
                fillMissingMateri();
            }
            renderAll();
        }

        async function startApp() {
            if (appStarted) return;
            appStarted = true;

            // 1) tampil instan dari salinan lokal bila ada
            const snap = snapshotRead();
            if (snap) {
                try {
                    bootView(snap, true);
                    document.getElementById('loading-overlay').classList.add('hidden');
                    document.getElementById('sync-shield').classList.remove('hidden');
                    setSyncStatus('sync');
                    loadImagesFromServer(true);
                } catch (e) { console.warn('Salinan lokal diabaikan:', e); }
            }
            if (!document.getElementById('loading-overlay').classList.contains('hidden')) setLoadingText('Menghubungi server Google...');

            const slowNote = setTimeout(() => setLoadingText('Masih menunggu server Google (pemuatan pertama bisa 10-20 detik)...'), 8000);
            // Batas tunggu 30 detik; waktu mengetik kata sandi tidak dihitung.
            const armWatchdog = () => setTimeout(() => {
                if (API.waitingLogin) { watchdog = armWatchdog(); return; }
                showLoadError('Server belum menjawab setelah 30 detik. Periksa koneksi internet dan pastikan GAS_URL di js/config.js benar, lalu klik "Muat Ulang".');
            }, 30000);
            let watchdog = armWatchdog();
            try {
                let data;
                try {
                    data = await gsLogin('getAppData');
                } catch (e) {
                    // JANGAN lanjut dengan data kosong: itu akan menimpa jadwal di Sheets.
                    clearTimeout(watchdog); clearTimeout(slowNote);
                    console.error(e);
                    showLoadError('Gagal memuat data dari Google Sheets: ' + e.message + '. Data Anda tidak diubah. Klik "Muat Ulang".');
                    return;
                }
                if (!data || typeof data !== 'object') {
                    clearTimeout(watchdog); clearTimeout(slowNote);
                    showLoadError('Server mengirim data kosong. Data Anda tidak diubah. Pastikan Kode.gs terbaru sudah ditempel di Apps Script dan di-deploy sebagai versi baru, lalu klik "Muat Ulang".');
                    return;
                }
                setLoadingText('Menyiapkan tampilan...');
                bootView(data, false);
                serverSynced = true;
                clearTimeout(watchdog); clearTimeout(slowNote);
                appLoaded = true;
                document.getElementById('loading-overlay').classList.add('hidden');
                document.getElementById('sync-shield').classList.add('hidden');
                setSyncStatus('hide');
                snapshotWrite();
                loadImagesFromServer(false);
            } catch (e) {
                clearTimeout(watchdog); clearTimeout(slowNote);
                console.error(e);
                showLoadError('Terjadi galat saat menampilkan jadwal: ' + (e && e.message ? e.message : e) + '. Data Anda tidak diubah.');
            }
        }

        if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', startApp);
        else startApp();

        function applyServerData(data) {
            serverData = Object.assign({ imgIndex: {} }, data);
            const hasData = data.teachers && data.teachers.length;
            teachers = hasData ? data.teachers : JSON.parse(JSON.stringify(DEFAULT_TEACHERS));
            teachers.forEach((tc, i) => {
                if (tc.prefix === undefined) tc.prefix = 'Bapak';
                if (tc.phone === undefined) tc.phone = '';
                if (!tc.avatarMode) tc.avatarMode = 'vector';
                if (!tc.traits) {
                    tc.traits = { beard: i % 2 === 0 ? 'full' : 'clean', glasses: 'none', peci: 'white', skin: '#fcd5b5', smile: 'big', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 };
                }
                if (tc.traits.overlayKoko === undefined) tc.traits.overlayKoko = true;
                if (tc.traits.zoom === undefined) tc.traits.zoom = 108;
            });
            schedulesByMonth = data.schedules || {};
            events = data.events || [];
            invalidateEff();
            waSettings.template = data.waTemplate || '';
            waSettings.eventTemplate = data.eventTemplate || '';
            document.getElementById('teacher-count-badge').textContent = teachers.length;
            if (!hasData) pushTeachers();
        }

        function loadGeminiApiKey() {
            userGeminiApiKey = '';   // kartun AI dinonaktifkan
            const input = document.getElementById('gemini-api-key-input');
            if (input) input.value = userGeminiApiKey;
            updateApiKeyStatusBadge();
        }

        async function saveGeminiApiKey() {
            const input = document.getElementById('gemini-api-key-input');
            userGeminiApiKey = (input?.value || '').trim();
            try {
                await gs('saveSecret', 'GEMINI_KEY', userGeminiApiKey);
                updateApiKeyStatusBadge();
                showToast(userGeminiApiKey ? 'API Key Gemini tersimpan di server (Script Properties)' : 'API Key dihapus, menggunakan mode Kartun Lokal', 'success');
            } catch (e) {
                showToast('Gagal menyimpan key: ' + e.message, 'error');
            }
        }

        function updateApiKeyStatusBadge() {
            const badge = document.getElementById('api-key-status-badge');
            if (!badge) return;
            if (userGeminiApiKey && userGeminiApiKey.length > 10) {
                badge.textContent = 'API Key Gemini Aktif ✓';
                badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400/20 text-emerald-200 border border-emerald-300/40';
            } else {
                badge.textContent = 'Mode Smart Kartun Aktif';
                badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-200 border border-amber-300/30';
            }
        }

        function toggleApiKeyVisibility() {
            const input = document.getElementById('gemini-api-key-input');
            const icon = document.getElementById('api-key-eye-icon');
            if (!input) return;
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fa-solid fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fa-solid fa-eye';
            }
        }

        function preloadImageToCache(key, dataUrl) {
            if (!dataUrl) {
                delete imageCache[key];
                return;
            }
            const img = new Image();
            img.onload = () => {
                imageCache[key] = img;
            };
            img.src = dataUrl;
        }

        function saveTeachersToStorage(notify = true) {
            document.getElementById('teacher-count-badge').textContent = teachers.length;
            pushTeachers();
            if (notify) showToast('Data pengajar tersimpan ke Google Sheets', 'success');
        }

        function saveSchedulesToStorage(notify = false) {
            pushSchedules();
            if (notify) showToast('Jadwal tersimpan ke Google Sheets', 'success');
        }

        // --- HELPER: FULL DISPLAY NAME WITH PREFIX (SAPAAN) ---
        function getTeacherFullName(teacherName) {
            const t = teachers.find(item => item.name === teacherName);
            if (!t) return teacherName;
            const prefix = (t.prefix || '').trim();
            return prefix ? `${prefix} ${t.name}` : t.name;
        }

        function getDefaultLocationForDay(dayName) {
            const monLoc = document.getElementById('cfg-loc-monday')?.value || 'Masjid Depan (Al Munawwir)';
            const wedLoc = document.getElementById('cfg-loc-wednesday')?.value || 'Masjid Belakang (Pondok Caberawit)';
            return dayName === 'Senin' ? monLoc : wedLoc;
        }

        // --- GET MONDAYS & WEDNESDAYS IN A MONTH ---
        function getMondaysAndWednesdays(year, monthIndex) {
            const dates = [];
            const date = new Date(year, monthIndex, 1);
            while (date.getMonth() === monthIndex) {
                const dayOfWeek = date.getDay(); // 1 = Senin, 3 = Rabu
                if (dayOfWeek === 1 || dayOfWeek === 3) {
                    const dayName = dayOfWeek === 1 ? 'Senin' : 'Rabu';
                    const dayNum = date.getDate();
                    const formattedDate = `${dayNum} ${MONTH_NAMES[monthIndex]} ${year}`;
                    const isoKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                    dates.push({
                        isoDate: isoKey,
                        dayName,
                        dayNum,
                        formattedDate
                    });
                }
                date.setDate(date.getDate() + 1);
            }
            return dates;
        }

        function getPeriodKey(year, monthIndex) {
            return `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
        }

        function monthIndexOf(key) {
            const [y, m] = key.split('-').map(Number);
            return y * 12 + (m - 1);
        }

        // Pastikan "jadwal dasar" ada tanpa celah dari bulan terawal sampai bulan yang diminta.
        function ensureBaseRange(year, month) {
            const target = year * 12 + month;
            const keys = Object.keys(schedulesByMonth).filter(k => /^\d{4}-\d{2}$/.test(k) && (schedulesByMonth[k] || []).length);
            let changed = false;
            if (!keys.length) {
                schedulesByMonth[getPeriodKey(year, month)] = buildBaseMonth(year, month);
                changed = true;
            } else {
                const idxs = keys.map(monthIndexOf);
                const lo = Math.min(...idxs, target);
                const hi = Math.max(...idxs, target);
                if (hi - lo > 72) { console.warn('Rentang jadwal terlalu besar, dilewati'); return; }
                for (let i = lo; i <= hi; i++) {
                    const y = Math.floor(i / 12), m = i % 12, k = getPeriodKey(y, m);
                    if (!schedulesByMonth[k] || !schedulesByMonth[k].length) {
                        schedulesByMonth[k] = buildBaseMonth(y, m);
                        changed = true;
                    }
                }
            }
            if (changed) {
                invalidateEff();
                saveSchedulesToStorage(false);
            }
        }

        // Jadwal dibuat otomatis sampai 12 bulan ke depan (maksimal Desember 2029).
        function ensureHorizon() {
            const now = new Date();
            ensureBaseRange(now.getFullYear(), now.getMonth());
            const idx = Math.min(now.getFullYear() * 12 + now.getMonth() + 12, 2029 * 12 + 11);
            ensureBaseRange(Math.floor(idx / 12), idx % 12);
        }

        function ensureScheduleExistsForActivePeriod() {
            ensureBaseRange(activeYear, activeMonth);
            (schedulesByMonth[getPeriodKey(activeYear, activeMonth)] || []).forEach(row => {
                if (!row.location) row.location = getDefaultLocationForDay(row.dayName);
            });
        }

        // =====================================================================
        // ACARA KHUSUS & PERGESERAN JADWAL
        // Jadwal dasar (schedulesByMonth) = urutan "paket" pengajar/materi per slot Senin & Rabu.
        // Jadwal tampil = paket dibagikan berurutan ke slot; slot yang ditempati acara
        // tidak mengambil paket, sehingga paket itu pindah ke slot rutin berikutnya.
        // =====================================================================
        const DAY_NAMES_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const PKG_FIELDS = ['hadits', 'quran', 'nasehat', 'haditsTitle', 'quranTitle', 'nasehatTitle', 'locked', 'swappedInfo'];
        let _effCache = null;
        let _monthMemo = {};

        function invalidateEff() { _effCache = null; _monthMemo = {}; }

        function dateInfo(iso) {
            const [y, m, d] = iso.split('-').map(Number);
            return { dayName: DAY_NAMES_ID[new Date(y, m - 1, d).getDay()], dayNum: d, formattedDate: `${d} ${MONTH_NAMES[m - 1]} ${y}` };
        }

        function hiddenProp(o, k, v) { Object.defineProperty(o, k, { value: v, enumerable: false, writable: true }); }

        function makeRoutineRow(slot, pkg) {
            const o = { tipe: 'rutin', isoDate: slot.isoDate, dayName: slot.dayName, dayNum: slot.dayNum, formattedDate: slot.formattedDate };
            hiddenProp(o, '_pkg', pkg);
            hiddenProp(o, '_slot', slot);
            PKG_FIELDS.forEach(f => Object.defineProperty(o, f, { enumerable: true, get() { return pkg[f]; }, set(v) { pkg[f] = v; } }));
            Object.defineProperty(o, 'location', { enumerable: true, get() { return slot.location; }, set(v) { slot.location = v; } });
            Object.defineProperty(o, 'geserDari', { enumerable: false, get() { return pkg.isoDate !== slot.isoDate ? pkg.formattedDate : ''; } });
            return o;
        }

        function makeEventRow(ev) {
            const di = dateInfo(ev.tanggal);
            const o = {
                tipe: 'acara', eventId: ev.id, jenis: ev.jenis, nama: ev.nama,
                isoDate: ev.tanggal, dayName: di.dayName, dayNum: di.dayNum, formattedDate: di.formattedDate,
                location: ev.tempat || '', jam: ev.jam || '', materi: ev.materi || []
            };
            hiddenProp(o, '_event', ev);
            return o;
        }

        function getAllEffectiveRows() {
            if (_effCache) return _effCache;
            const slots = [];
            Object.keys(schedulesByMonth).forEach(k => (schedulesByMonth[k] || []).forEach(r => { if (r && /^\d{4}-\d{2}-\d{2}$/.test(String(r.isoDate))) slots.push(r); }));
            slots.sort((a, b) => a.isoDate.localeCompare(b.isoDate));
            const evByDate = {};
            events.forEach(e => { if (e && e.tanggal) evByDate[e.tanggal] = e; });
            const used = new Set();
            const out = [];
            let p = 0;
            slots.forEach(slot => {
                const ev = evByDate[slot.isoDate];
                if (ev) {
                    used.add(ev.id);
                    out.push(makeEventRow(ev));
                } else {
                    out.push(makeRoutineRow(slot, slots[p]));
                    p++;
                }
            });
            events.filter(e => !used.has(e.id)).forEach(e => out.push(makeEventRow(e)));
            out.sort((a, b) => a.isoDate.localeCompare(b.isoDate));
            _effCache = out;
            return out;
        }

        function getEffectiveRows(year, month) {
            const key = getPeriodKey(year, month);
            return _monthMemo[key] || (_monthMemo[key] = getAllEffectiveRows().filter(r => r.isoDate.startsWith(key + '-')));
        }

        function getActiveRows() { return getEffectiveRows(activeYear, activeMonth); }

        // --- SMART WEIGHTED & FAIR SCHEDULE GENERATOR ---
        function buildBaseMonth(year, monthIndex) {
            const key = getPeriodKey(year, monthIndex);
            const meetingDates = getMondaysAndWednesdays(year, monthIndex);
            const existingSchedule = schedulesByMonth[key] || [];

            const subjectCounts = { hadits: {}, quran: {}, nasehat: {} };
            const totalCounts = {};
            const lastAssignedIndex = { hadits: {}, quran: {}, nasehat: {} };

            teachers.forEach(t => {
                subjectCounts.hadits[t.name] = 0;
                subjectCounts.quran[t.name] = 0;
                subjectCounts.nasehat[t.name] = 0;
                totalCounts[t.name] = 0;
                lastAssignedIndex.hadits[t.name] = -10;
                lastAssignedIndex.quran[t.name] = -10;
                lastAssignedIndex.nasehat[t.name] = -10;
            });

            function pickTeacherForSubject(subjectKey, idx, usedTodaySet) {
                const eligible = teachers.filter(t => (t[subjectKey] || 0) > 0 && !usedTodaySet.has(t.name));
                if (eligible.length === 0) {
                    return 'Belum Ada Pengajar';
                }

                const totalWeight = eligible.reduce((acc, t) => acc + Number(t[subjectKey] || 1), 0);
                let bestCandidate = eligible[0];
                let bestScore = -Infinity;

                eligible.forEach(t => {
                    const weight = Number(t[subjectKey] || 1);
                    const currentSubjCount = subjectCounts[subjectKey][t.name] || 0;
                    const currentTotalCount = totalCounts[t.name] || 0;

                    const expectedTurnsSoFar = ((idx + 1) * (weight / totalWeight));
                    const deficit = expectedTurnsSoFar - currentSubjCount;

                    const wasImmediatePrev = (lastAssignedIndex[subjectKey][t.name] === idx - 1);
                    const consecutivePenalty = wasImmediatePrev ? (weight >= 3 ? 0.25 : 0.85) : 0;
                    const globalLoadPenalty = currentTotalCount * 0.08;
                    const jitter = (Math.random() - 0.5) * 0.18;

                    const score = (deficit * 2.0) - consecutivePenalty - globalLoadPenalty + jitter;
                    if (score > bestScore) {
                        bestScore = score;
                        bestCandidate = t;
                    }
                });

                return bestCandidate.name;
            }

            const newSchedule = meetingDates.map((d, idx) => {
                const prevRow = existingSchedule.find(r => r.isoDate === d.isoDate);
                if (prevRow && prevRow.locked) {
                    ['hadits', 'nasehat', 'quran'].forEach(subj => {
                        const tName = prevRow[subj];
                        if (subjectCounts[subj][tName] !== undefined) {
                            subjectCounts[subj][tName]++;
                            totalCounts[tName]++;
                            lastAssignedIndex[subj][tName] = idx;
                        }
                    });
                    if (!prevRow.location) prevRow.location = getDefaultLocationForDay(d.dayName);
                    return prevRow;
                }

                const usedToday = new Set();

                // 1. Pick Hadist K. Khotbah first (4 teachers, Wildan 3:1)
                const haditsTeacher = pickTeacherForSubject('hadits', idx, usedToday);
                usedToday.add(haditsTeacher);
                if (subjectCounts.hadits[haditsTeacher] !== undefined) {
                    subjectCounts.hadits[haditsTeacher]++;
                    totalCounts[haditsTeacher]++;
                    lastAssignedIndex.hadits[haditsTeacher] = idx;
                }

                // 2. Pick Nasehat second
                const nasehatTeacher = pickTeacherForSubject('nasehat', idx, usedToday);
                usedToday.add(nasehatTeacher);
                if (subjectCounts.nasehat[nasehatTeacher] !== undefined) {
                    subjectCounts.nasehat[nasehatTeacher]++;
                    totalCounts[nasehatTeacher]++;
                    lastAssignedIndex.nasehat[nasehatTeacher] = idx;
                }

                // 3. Pick Al Qur'an third
                const quranTeacher = pickTeacherForSubject('quran', idx, usedToday);
                usedToday.add(quranTeacher);
                if (subjectCounts.quran[quranTeacher] !== undefined) {
                    subjectCounts.quran[quranTeacher]++;
                    totalCounts[quranTeacher]++;
                    lastAssignedIndex.quran[quranTeacher] = idx;
                }

                return {
                    isoDate: d.isoDate,
                    dayName: d.dayName,
                    dayNum: d.dayNum,
                    formattedDate: d.formattedDate,
                    location: prevRow?.location || getDefaultLocationForDay(d.dayName),
                    hadits: haditsTeacher,
                    quran: quranTeacher,
                    nasehat: nasehatTeacher,
                    locked: false,
                    swappedInfo: {},
                    haditsTitle: prevRow?.haditsTitle || '',
                    quranTitle: prevRow?.quranTitle || '',
                    nasehatTitle: prevRow?.nasehatTitle || ''
                };
            });

            return newSchedule;
        }

        function generateMonthlySchedule(isManualRegenerate = false) {
            const key = getPeriodKey(activeYear, activeMonth);
            schedulesByMonth[key] = buildBaseMonth(activeYear, activeMonth);
            invalidateEff();
            ensureBaseRange(activeYear, activeMonth);
            saveSchedulesToStorage(false);
            renderAll();

            if (isManualRegenerate) {
                showToast(`Jadwal ${MONTH_NAMES[activeMonth]} ${activeYear} berhasil di-generate ulang!`, 'success');
            }
        }

        // --- PERIOD NAVIGATION ---
        function onPeriodChange() {
            activeMonth = parseInt(document.getElementById('select-month').value, 10);
            activeYear = parseInt(document.getElementById('select-year').value, 10);
            ensureScheduleExistsForActivePeriod();
            renderAll();
        }

        function changeMonthOffset(delta) {
            let newMonth = activeMonth + delta;
            let newYear = activeYear;
            if (newMonth < 0) {
                newMonth = 11;
                newYear--;
            } else if (newMonth > 11) {
                newMonth = 0;
                newYear++;
            }
            if (newYear < 2025) newYear = 2025;
            if (newYear > 2029) newYear = 2029;

            activeMonth = newMonth;
            activeYear = newYear;
            document.getElementById('select-month').value = activeMonth;
            document.getElementById('select-year').value = activeYear;

            ensureScheduleExistsForActivePeriod();
            renderAll();
            showToast(`Periode: ${MONTH_NAMES[activeMonth]} ${activeYear}`, 'info');
        }

        // --- RENDER ALL VIEWS ---
        // Daftar pengajar (14 kanvas avatar) hanya digambar bila tabnya sedang dibuka.
        function renderAll() {
            renderScheduleTable();
            renderWorkloadSummary();
            const tab = document.getElementById('tab-teachers');
            if (tab && !tab.classList.contains('hidden')) renderTeacherDatabase();
        }

        // Ketikan beruntun di form poster digabung menjadi satu gambar ulang per frame.
        let _posterRaf = 0;
        function renderPosterCanvasSoon() {
            if (_posterRaf) return;
            _posterRaf = requestAnimationFrame(() => { _posterRaf = 0; renderPosterCanvas(); });
        }

        function getTeacherWeightBadge(teacherName, subjectKey) {
            const t = teachers.find(item => item.name === teacherName);
            if (!t) return '';
            const w = Number(t[subjectKey] || 1);
            if (w >= 3) {
                return `<span class="no-print ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded bg-amber-100 text-amber-800 border border-amber-300" title="Prioritas Bobot ${w}x">${w}x</span>`;
            } else if (w === 2) {
                return `<span class="no-print ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded bg-sky-100 text-sky-800 border border-sky-200" title="Bobot ${w}x">${w}x</span>`;
            }
            return '';
        }

        function renderScheduleTable() {
            const rows = getActiveRows();
            const tbody = document.getElementById('schedule-tbody');

            const periodTitle = `${MONTH_NAMES[activeMonth].toUpperCase()} ${activeYear}`;
            document.getElementById('doc-period-display').textContent = periodTitle;
            document.getElementById('recap-month-label').textContent = `${MONTH_NAMES[activeMonth]} ${activeYear}`;
            const eventCount = rows.filter(r => r.tipe === 'acara').length;
            document.getElementById('meeting-count-text').textContent = `${rows.length} Pertemuan` + (eventCount ? ` (${eventCount} acara khusus)` : ' (Senin & Rabu)');

            if (rows.length === 0) {
                tbody.innerHTML = `<tr><td colspan="${visibleMateri().length + 3}" class="text-center py-8 text-slate-400">Tidak ada jadwal untuk bulan ini.</td></tr>`;
                return;
            }

            tbody.innerHTML = rows.map((row, idx) => {
                if (row.tipe === 'acara') return renderEventRow(row, idx);
                const isMonday = row.dayName === 'Senin';
                const dayBadgeClass = isMonday
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                    : 'bg-sky-100 text-sky-800 border-sky-200';
                const rowLocation = row.location || getDefaultLocationForDay(row.dayName);

                return `
                    <tr class="hover:bg-slate-50/80 transition ${row.locked ? 'bg-amber-50/30' : ''}">
                        <!-- Nomor -->
                        <td class="py-3 px-2.5 text-center font-bold text-slate-500 border border-slate-200">${idx + 1}</td>
                        
                        <!-- Hari, Tanggal & Lokasi Editable -->
                        <td class="py-3 px-3 border border-slate-200">
                            <div class="flex items-center gap-2">
                                <span class="px-2 py-0.5 rounded-md text-xs font-bold border ${dayBadgeClass}">${row.dayName}</span>
                                <span class="font-bold text-slate-800 text-sm">${row.formattedDate}</span>
                            </div>
                            <div class="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600">
                                <i class="fa-solid fa-mosque text-emerald-600 text-[11px] no-print"></i>
                                <input type="text" value="${rowLocation.replace(/"/g, '&quot;')}" onchange="updateRowLocation(${idx}, this.value)" class="w-full bg-transparent hover:bg-slate-100 focus:bg-white px-1.5 py-0.5 rounded border border-transparent hover:border-slate-300 focus:border-emerald-500 focus:outline-none text-xs font-medium text-slate-600" title="Klik untuk ubah lokasi pertemuan ini">
                            </div>
                        </td>

                        <!-- Kolom materi (sesuai urutan & jumlah materi aktif) -->
                        ${visibleMateri().map(m => `
                        <td class="py-3 px-3 border border-slate-200">
                            ${renderSubjectCell(idx, m.key, row[m.key], row.swappedInfo?.[m.key])}
                        </td>`).join('')}

                        <!-- Buat Poster & Kunci Baris (No Print) -->
                        <td class="py-3 px-2.5 text-center no-print border border-slate-200">
                            <div class="flex items-center justify-center gap-1.5">
                                <button onclick="openPosterModal(${idx})" class="px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs shadow-sm transition flex items-center gap-1.5" title="Pilih warna & download poster PNG untuk pertemuan ini">
                                    <i class="fa-solid fa-image"></i>
                                    <span>Buat Poster</span>
                                </button>
                                <button onclick="openEventModal('${row.isoDate}')" class="no-print px-2 h-8 rounded-lg inline-flex items-center justify-center gap-1 text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition" title="Ubah hari ini: jadikan acara khusus / pengajian khusus">
                                    <i class="fa-solid fa-calendar-plus"></i><span>Ubah</span>
                                </button>
                                <button onclick="toggleLockRow(${idx})" class="w-8 h-8 rounded-lg inline-flex items-center justify-center transition ${row.locked ? 'bg-amber-100 text-amber-700 border border-amber-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-slate-600'}" title="${row.locked ? 'Baris Dikunci' : 'Kunci baris ini'}">
                                    <i class="fa-solid ${row.locked ? 'fa-lock' : 'fa-lock-open'} text-xs"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function updateRowLocation(idx, newLoc) {
            const row = getActiveRows()[idx];
            if (!row || row.tipe === 'acara') return;
            row.location = newLoc.trim();
            saveSchedulesToStorage(false);
            showToast('Lokasi pertemuan diperbarui', 'info');
        }

        function renderSubjectCell(meetingIdx, subjectKey, teacherName, swappedFrom) {
            const fullName = getTeacherFullName(teacherName);
            const weightBadge = getTeacherWeightBadge(teacherName, subjectKey);
            const rowObj = getActiveRows()[meetingIdx] || {};
            const titleVal = String(rowObj[subjectKey + 'Title'] || '').replace(/"/g, '&quot;');
            const tObj = teachers.find(x => x.name === teacherName);
            const hasPhone = !!(tObj && normPhone(tObj.phone));
            const waBtn = tObj ? `<button onclick="sendWaManual(${meetingIdx}, '${subjectKey}')" class="no-print ml-1.5 w-5 h-5 rounded-full inline-flex items-center justify-center text-[11px] text-white ${hasPhone ? 'bg-green-500 hover:bg-green-600' : 'bg-slate-300'}" title="${hasPhone ? 'Kirim pesan WA ke ' + fullName : 'Nomor WA ' + fullName + ' belum diisi'}"><i class="fa-brands fa-whatsapp"></i></button>` : '';

            return `
                <div class="flex items-center justify-between gap-1.5 group">
                    <div class="min-w-0 flex-1">
                        <div class="font-bold text-slate-800 text-xs sm:text-sm flex items-center flex-wrap">
                            <span>${fullName}</span>
                            ${weightBadge}
                            ${waBtn}
                        </div>
                        <input type="text" value="${titleVal}" onchange="updateSubjectTitle(${meetingIdx}, '${subjectKey}', this.value)" placeholder="Judul materi..." class="no-print mt-1 w-full bg-transparent hover:bg-slate-100 focus:bg-white px-1.5 py-0.5 rounded border border-transparent hover:border-slate-200 focus:border-emerald-400 text-[11px] text-slate-600 focus:outline-none">
                    </div>
                    <button onclick="openReplacementModal(${meetingIdx}, '${subjectKey}')" class="no-print px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 hover:bg-amber-500 hover:text-white text-slate-600 border border-slate-200 hover:border-amber-500 transition flex items-center gap-1 shrink-0" title="Ganti pengajar">
                        <i class="fa-solid fa-user-pen text-[10px]"></i>
                        <span>Ganti</span>
                    </button>
                </div>
            `;
        }

        function updateSubjectTitle(idx, subjectKey, value) {
            const row = getActiveRows()[idx];
            if (!row || row.tipe === 'acara') return;
            row[subjectKey + 'Title'] = value.trim();
            saveSchedulesToStorage(false);
            showToast('Judul materi disimpan', 'info');
        }

        // --- WHATSAPP: pesan & tombol wa.me ---

        function normPhone(p) {
            let d = String(p || '').replace(/\D/g, '');
            if (!d) return '';
            if (d.startsWith('0')) d = '62' + d.slice(1);
            else if (d.startsWith('8')) d = '62' + d;
            return d;
        }

        function buildWaMessage(row, subjectKey) {
            const tc = teachers.find(x => x.name === row[subjectKey]);
            if (!tc) return '';
            const vals = {
                sapaan: tc.prefix || '',
                nama: tc.name,
                nama_lengkap: ((tc.prefix || '') + ' ' + tc.name).trim(),
                hari: row.dayName || '',
                tanggal: row.formattedDate || '',
                waktu: materiTimeOf(subjectKey) || materiCfg.times[0],
                lokasi: row.location || '',
                materi: materiName(subjectKey),
                judul: String(row[subjectKey + 'Title'] || '').trim() || '(menyusul)'
            };
            return String(waSettings.template || '').replace(/\{(\w+)\}/g, (m, k) => (k in vals ? vals[k] : m));
        }

        function sendWaManual(idx, subjectKey) {
            const row = getActiveRows()[idx];
            if (!row) return;
            const tc = teachers.find(x => x.name === row[subjectKey]);
            if (!tc) { showToast('Pengajar belum ditentukan', 'error'); return; }
            const phone = normPhone(tc.phone);
            if (!phone) {
                showToast(`Nomor WA ${getTeacherFullName(tc.name)} belum diisi (tab Pengajar)`, 'error');
                return;
            }
            window.open(`https://wa.me/${phone}?text=${encodeURIComponent(buildWaMessage(row, subjectKey))}`, '_blank');
        }

        function toggleLockRow(idx) {
            const rows = getActiveRows();
            if (!rows || !rows[idx] || rows[idx].tipe === 'acara') return;
            rows[idx].locked = !rows[idx].locked;
            saveSchedulesToStorage(false);
            renderScheduleTable();
            showToast(rows[idx].locked ? 'Baris pertemuan dikunci' : 'Kunci baris dibuka', 'info');
        }

        // --- WORKLOAD SUMMARY ---
        function getMonthlyStats() {
            const rows = getActiveRows().filter(r => r.tipe !== 'acara');
            const keys = visibleMateri().map(m => m.key);   // materi yang disembunyikan tidak dihitung
            const blank = () => ({ hadits: 0, quran: 0, nasehat: 0, total: 0 });
            const stats = {};

            teachers.forEach(t => { stats[t.name] = blank(); });

            rows.forEach(r => {
                keys.forEach(subj => {
                    const name = r[subj];
                    if (!stats[name]) stats[name] = blank();
                    stats[name][subj]++;
                    stats[name].total++;
                });
            });

            return stats;
        }

        function renderWorkloadSummary() {
            const stats = getMonthlyStats();
            const container = document.getElementById('workload-summary-grid');
            const sortedNames = Object.keys(stats).sort((a, b) => stats[b].total - stats[a].total || a.localeCompare(b));

            container.innerHTML = sortedNames.map(name => {
                const s = stats[name];
                const tObj = teachers.find(t => t.name === name);
                const isPriorityHadits = !!tObj && visibleMateri().some(m => (tObj[m.key] || 0) >= 3);
                const displayName = getTeacherFullName(name);

                return `
                    <div class="p-2.5 rounded-xl border ${s.total > 0 ? 'bg-slate-50/90 border-slate-200' : 'bg-slate-50/40 border-slate-100 opacity-60'} flex flex-col justify-between">
                        <div class="flex items-center justify-between gap-1">
                            <span class="font-bold text-slate-800 text-xs truncate" title="${displayName}">${displayName}</span>
                            <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold ${isPriorityHadits ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${s.total}x</span>
                        </div>
                        <div class="mt-1.5 flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
                            ${visibleMateri().map(m => `<span class="${s[m.key] > 0 ? MATERI_TEXT[m.key] + ' font-bold' : ''}" title="${eventEsc(m.name)}">${eventEsc(m.name.charAt(0).toUpperCase())}:${s[m.key]}</span>`).join('<span>•</span>')}
                        </div>
                    </div>
                `;
            }).join('');
        }


        // =========================================================================
        // FITUR AVATAR KARTUN PENGAJAR & GEMINI AI VISION / IMAGE ANALYSIS
        // =========================================================================

        // Apply subtle cartoon/illustrated filter to an uploaded image while keeping real facial identity 100% intact
        function applyCartoonPortraitFilter(sourceImg, size = 260) {
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');

            const scale = Math.max(size / sourceImg.width, size / sourceImg.height);
            const w = sourceImg.width * scale;
            const h = sourceImg.height * scale;
            const dx = (size - w) / 2;
            const dy = (size - h) / 2;

            // Boost saturation and contrast slightly for warm cartoon look
            ctx.filter = 'saturate(1.28) contrast(1.12) brightness(1.04)';
            ctx.drawImage(sourceImg, dx, dy, w, h);
            ctx.filter = 'none';

            // Soft color quantization / posterization blend (keeps real face 100% recognizable)
            try {
                const imgData = ctx.getImageData(0, 0, size, size);
                const d = imgData.data;
                const step = 18; // gentle quantization step so facial details remain sharp
                for (let i = 0; i < d.length; i += 4) {
                    d[i]     = Math.round(d[i]     * 0.65 + (Math.round(d[i]     / step) * step) * 0.35);
                    d[i + 1] = Math.round(d[i + 1] * 0.65 + (Math.round(d[i + 1] / step) * step) * 0.35);
                    d[i + 2] = Math.round(d[i + 2] * 0.65 + (Math.round(d[i + 2] / step) * step) * 0.35);
                }
                ctx.putImageData(imgData, 0, 0);
            } catch (e) {
                // fallback if cross-origin
            }

            return canvas.toDataURL('image/jpeg', 0.9);
        }

        // Draw teacher avatar on Canvas (supports: 'stylized' real-face cartoon + koko/peci, 'raw' photo, or 'vector' cartoon)
        function drawCartoonTeacherOnCanvas(ctx, cx, cy, radius, teacherObj, circleBgColor = '#c084fc') {
            ctx.save();

            // 1. Background Circle
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fillStyle = circleBgColor;
            ctx.fill();

            // Clip inside circle
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.clip();

            const mode = teacherObj?.avatarMode || (teacherObj?.photoDataUrl ? 'stylized' : 'vector');
            const traits = teacherObj?.traits || { beard: 'full', glasses: 'none', peci: 'white', skin: '#fcd5b5', smile: 'big', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 };
            const r = radius;

            // MODE A & B: Uploaded Photo ('stylized' preserves real face with cartoon filter + optional koko/peci frame, or 'raw' pure photo)
            if (teacherObj && teacherObj.photoDataUrl && imageCache[teacherObj.id] && (mode === 'stylized' || mode === 'raw')) {
                const img = imageCache[teacherObj.id];
                const zoomFactor = (Number(traits.zoom) || 108) / 100;
                const scale = Math.max((r * 2) / img.width, (r * 2) / img.height) * zoomFactor;
                const w = img.width * scale;
                const h = img.height * scale;

                ctx.save();
                if (mode === 'stylized') {
                    ctx.filter = 'saturate(1.22) contrast(1.08) brightness(1.03)';
                }
                ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
                ctx.restore();

                // If Stylized Cartoon Mode: Add crisp cartoon Koko Collar & optional Peci + bold inner ring so it blends with the poster
                if (mode === 'stylized') {
                    if (traits.overlayKoko !== false) {
                        ctx.fillStyle = '#ffffff';
                        ctx.strokeStyle = '#1e1b4b';
                        ctx.lineWidth = r * 0.045;
                        ctx.beginPath();
                        ctx.ellipse(cx, cy + r * 0.96, r * 0.72, r * 0.42, 0, Math.PI, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        // Collar V-line
                        ctx.beginPath();
                        ctx.moveTo(cx - r * 0.2, cy + r * 0.6);
                        ctx.lineTo(cx, cy + r * 0.74);
                        ctx.lineTo(cx + r * 0.2, cy + r * 0.6);
                        ctx.stroke();

                        ctx.beginPath();
                        ctx.moveTo(cx, cy + r * 0.74);
                        ctx.lineTo(cx, cy + r * 1.0);
                        ctx.stroke();
                    }

                    if (traits.overlayPeci) {
                        const isBlackPeci = traits.peci === 'black';
                        ctx.fillStyle = isBlackPeci ? '#1e293b' : '#ffffff';
                        ctx.strokeStyle = '#1e1b4b';
                        ctx.lineWidth = r * 0.045;
                        ctx.beginPath();
                        ctx.ellipse(cx, cy - r * 0.56, r * 0.52, r * 0.24, 0, Math.PI, Math.PI * 2, false);
                        ctx.quadraticCurveTo(cx, cy - r * 0.50, cx - r * 0.52, cy - r * 0.56);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();
                    }
                }

                // Subtle cartoon outline border around the avatar circle
                ctx.strokeStyle = '#1e1b4b';
                ctx.lineWidth = r * 0.05;
                ctx.beginPath();
                ctx.arc(cx, cy, r * 0.97, 0, Math.PI * 2);
                ctx.stroke();

                ctx.restore();
                return;
            }

            // MODE C: 2D Vector Islamic Cartoon Avatar (Default or chosen when no photo uploaded)
            // 2. White Koko Shirt / Shoulders
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#1e1b4b';
            ctx.lineWidth = r * 0.045;
            ctx.beginPath();
            ctx.ellipse(cx, cy + r * 0.88, r * 0.72, r * 0.48, 0, Math.PI, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Koko Collar & Center Line
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.22, cy + r * 0.48);
            ctx.lineTo(cx, cy + r * 0.63);
            ctx.lineTo(cx + r * 0.22, cy + r * 0.48);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx, cy + r * 0.63);
            ctx.lineTo(cx, cy + r * 0.98);
            ctx.stroke();

            // Buttons
            [0.73, 0.85].forEach(by => {
                ctx.beginPath();
                ctx.arc(cx + r * 0.08, cy + r * by, r * 0.025, 0, Math.PI * 2);
                ctx.fillStyle = '#1e1b4b';
                ctx.fill();
            });

            // 3. Neck
            ctx.fillStyle = traits.skin || '#fcd5b5';
            ctx.beginPath();
            ctx.rect(cx - r * 0.16, cy + r * 0.28, r * 0.32, r * 0.26);
            ctx.fill();
            ctx.stroke();

            // 4. Ears
            [-1, 1].forEach(dir => {
                ctx.beginPath();
                ctx.arc(cx + dir * r * 0.46, cy - r * 0.02, r * 0.11, 0, Math.PI * 2);
                ctx.fillStyle = traits.skin || '#fcd5b5';
                ctx.fill();
                ctx.stroke();
            });

            // 5. Head / Face shape
            const faceW = traits.face === 'round' ? r * 0.46 : r * 0.43;
            const faceH = r * 0.48;
            ctx.beginPath();
            ctx.ellipse(cx, cy - r * 0.04, faceW, faceH, 0, 0, Math.PI * 2);
            ctx.fillStyle = traits.skin || '#fcd5b5';
            ctx.fill();
            ctx.stroke();

            // Soft rosy cheeks
            ctx.fillStyle = 'rgba(244, 114, 182, 0.32)';
            [-1, 1].forEach(dir => {
                ctx.beginPath();
                ctx.ellipse(cx + dir * r * 0.25, cy + r * 0.04, r * 0.09, r * 0.055, 0, 0, Math.PI * 2);
                ctx.fill();
            });

            // 6. Side Hair / Temple Hair
            ctx.fillStyle = '#1e1b4b';
            ctx.beginPath();
            ctx.ellipse(cx - faceW * 0.92, cy - r * 0.18, r * 0.06, r * 0.14, 0.15, 0, Math.PI * 2);
            ctx.ellipse(cx + faceW * 0.92, cy - r * 0.18, r * 0.06, r * 0.14, -0.15, 0, Math.PI * 2);
            ctx.fill();

            // 7. Happy Closed Curved Eyes & Eyebrows (Exact Reference Style)
            ctx.strokeStyle = '#1e1b4b';
            ctx.lineCap = 'round';
            ctx.lineWidth = r * 0.045;

            // Eyebrows
            [-1, 1].forEach(dir => {
                ctx.beginPath();
                ctx.arc(cx + dir * r * 0.18, cy - r * 0.14, r * 0.09, Math.PI * 1.15, Math.PI * 1.85);
                ctx.stroke();
            });

            // Happy smiling eyes
            [-1, 1].forEach(dir => {
                ctx.beginPath();
                ctx.arc(cx + dir * r * 0.18, cy - r * 0.04, r * 0.075, Math.PI * 1.1, Math.PI * 1.9);
                ctx.stroke();
            });

            // Optional Glasses
            if (traits.glasses === 'round' || traits.glasses === 'square') {
                ctx.lineWidth = r * 0.032;
                ctx.strokeStyle = '#334155';
                [-1, 1].forEach(dir => {
                    ctx.beginPath();
                    if (traits.glasses === 'round') {
                        ctx.arc(cx + dir * r * 0.18, cy - r * 0.05, r * 0.12, 0, Math.PI * 2);
                    } else {
                        ctx.roundRect(cx + dir * r * 0.18 - r * 0.12, cy - r * 0.15, r * 0.24, r * 0.19, r * 0.03);
                    }
                    ctx.stroke();
                });
                // Bridge
                ctx.beginPath();
                ctx.moveTo(cx - r * 0.06, cy - r * 0.06);
                ctx.lineTo(cx + r * 0.06, cy - r * 0.06);
                ctx.stroke();
            }

            // Nose
            ctx.lineWidth = r * 0.035;
            ctx.strokeStyle = '#1e1b4b';
            ctx.beginPath();
            ctx.arc(cx, cy + r * 0.03, r * 0.04, 0.2, Math.PI - 0.2);
            ctx.stroke();

            // 8. Beard / Facial Hair (Reference style: neat dark beard along jawline)
            if (traits.beard === 'full') {
                ctx.fillStyle = '#1e1b4b';
                ctx.beginPath();
                ctx.arc(cx, cy - r * 0.01, faceW * 1.01, 0.18, Math.PI - 0.18, false);
                ctx.quadraticCurveTo(cx + faceW * 0.65, cy + r * 0.36, cx + r * 0.22, cy + r * 0.14);
                ctx.quadraticCurveTo(cx, cy + r * 0.10, cx - r * 0.22, cy + r * 0.14);
                ctx.quadraticCurveTo(cx - faceW * 0.65, cy + r * 0.36, cx - faceW * 0.98, cy + r * 0.08);
                ctx.closePath();
                ctx.fill();
            } else if (traits.beard === 'goatee') {
                ctx.fillStyle = '#1e1b4b';
                ctx.beginPath();
                ctx.ellipse(cx, cy + r * 0.40, r * 0.16, r * 0.07, 0, 0, Math.PI * 2);
                ctx.fill();
            }

            if (traits.beard === 'mustache' || traits.beard === 'full') {
                ctx.strokeStyle = '#1e1b4b';
                ctx.lineWidth = r * 0.045;
                ctx.beginPath();
                ctx.moveTo(cx - r * 0.15, cy + r * 0.12);
                ctx.quadraticCurveTo(cx, cy + r * 0.09, cx + r * 0.15, cy + r * 0.12);
                ctx.stroke();
            }

            // 9. Smile / Mouth
            if (traits.smile === 'big') {
                ctx.beginPath();
                ctx.arc(cx, cy + r * 0.13, r * 0.15, 0, Math.PI, false);
                ctx.closePath();
                ctx.fillStyle = '#ffffff';
                ctx.fill();
                ctx.lineWidth = r * 0.035;
                ctx.strokeStyle = '#1e1b4b';
                ctx.stroke();
            } else {
                ctx.beginPath();
                ctx.arc(cx, cy + r * 0.11, r * 0.13, 0.15, Math.PI - 0.15, false);
                ctx.lineWidth = r * 0.04;
                ctx.strokeStyle = '#1e1b4b';
                ctx.stroke();
            }

            // 10. Rounded Islamic Peci / Kopiah (Top of Head)
            const isBlackPeci = traits.peci === 'black';
            ctx.fillStyle = isBlackPeci ? '#1e293b' : '#ffffff';
            ctx.strokeStyle = '#1e1b4b';
            ctx.lineWidth = r * 0.045;

            ctx.beginPath();
            ctx.ellipse(cx, cy - r * 0.34, faceW * 1.02, r * 0.25, 0, Math.PI, Math.PI * 2, false);
            ctx.quadraticCurveTo(cx, cy - r * 0.27, cx - faceW * 1.02, cy - r * 0.34);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.restore();
        }

        function setAvatarDisplayMode(mode) {
            if (!activeAvatarTeacherId) return;
            const t = teachers.find(item => item.id === activeAvatarTeacherId);
            if (!t) return;
            t.avatarMode = mode;
            saveTeachersToStorage(false);
            updateAvatarModeButtonsUI(mode);
            renderModalAvatarPreview();
        }

        function updateAvatarModeButtonsUI(mode) {
            ['stylized', 'raw', 'vector'].forEach(m => {
                const btn = document.getElementById(`mode-btn-${m}`);
                if (!btn) return;
                if (m === mode) {
                    btn.className = 'p-2 rounded-xl border border-purple-600 bg-purple-600 text-white font-bold text-center transition shadow-xs';
                } else {
                    btn.className = 'p-2 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold text-center hover:bg-slate-50 transition';
                }
            });
            const ctrlBox = document.getElementById('stylized-photo-controls');
            if (ctrlBox) {
                ctrlBox.style.display = (mode === 'stylized') ? 'grid' : 'none';
            }
        }

        function openAvatarModal(teacherId) {
            const t = teachers.find(item => item.id === teacherId);
            if (!t) return;
            activeAvatarTeacherId = teacherId;

            document.getElementById('avatar-modal-teacher-name').textContent = getTeacherFullName(t.name);

            const srcImg = document.getElementById('avatar-source-preview');
            const srcPh = document.getElementById('avatar-source-placeholder');
            if (t.rawSourcePhoto || t.photoDataUrl) {
                srcImg.src = t.rawSourcePhoto || t.photoDataUrl;
                srcImg.classList.remove('hidden');
                srcPh.classList.add('hidden');
            } else {
                srcImg.classList.add('hidden');
                srcPh.classList.remove('hidden');
            }

            const tr = t.traits || { beard: 'full', glasses: 'none', peci: 'white', skin: '#fcd5b5', smile: 'big', face: 'oval', overlayKoko: true, overlayPeci: false, zoom: 108 };
            document.getElementById('trait-beard').value = tr.beard || 'full';
            document.getElementById('trait-glasses').value = tr.glasses || 'none';
            document.getElementById('trait-peci').value = tr.peci || 'white';
            document.getElementById('trait-skin').value = tr.skin || '#fcd5b5';
            document.getElementById('trait-smile').value = tr.smile || 'big';
            document.getElementById('trait-face').value = tr.face || 'oval';
            document.getElementById('trait-overlay-koko').checked = tr.overlayKoko !== false;
            document.getElementById('trait-overlay-peci').checked = Boolean(tr.overlayPeci);
            document.getElementById('trait-photo-zoom').value = tr.zoom || 108;

            const currentMode = t.avatarMode || (t.photoDataUrl ? 'stylized' : 'vector');
            updateAvatarModeButtonsUI(currentMode);
            renderModalAvatarPreview();

            const modal = document.getElementById('avatar-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function openAvatarModalFromPoster(subjectKey) {
            if (activePosterMeetingIdx === null) return;
            const row = getActiveRows()[activePosterMeetingIdx];
            if (!row || row.tipe === 'acara') return;
            const tName = row[subjectKey];
            const t = teachers.find(item => item.name === tName);
            if (t) {
                openAvatarModal(t.id);
            } else {
                showToast('Pengajar tidak ditemukan di database', 'error');
            }
        }

        function closeAvatarModal() {
            const modal = document.getElementById('avatar-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            activeAvatarTeacherId = null;
            renderTeacherDatabase();
            if (!document.getElementById('poster-modal').classList.contains('hidden')) {
                renderPosterCanvas();
            }
        }

        function renderModalAvatarPreview() {
            if (!activeAvatarTeacherId) return;
            const t = teachers.find(item => item.id === activeAvatarTeacherId);
            if (!t) return;
            const canvas = document.getElementById('avatar-preview-canvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawCartoonTeacherOnCanvas(ctx, 120, 120, 116, t, activePosterTheme.avatarCircle);
        }

        function updateTeacherTraitsFromUI() {
            if (!activeAvatarTeacherId) return;
            const t = teachers.find(item => item.id === activeAvatarTeacherId);
            if (!t) return;

            t.traits = {
                beard: document.getElementById('trait-beard').value,
                glasses: document.getElementById('trait-glasses').value,
                peci: document.getElementById('trait-peci').value,
                skin: document.getElementById('trait-skin').value,
                smile: document.getElementById('trait-smile').value,
                face: document.getElementById('trait-face').value,
                overlayKoko: document.getElementById('trait-overlay-koko').checked,
                overlayPeci: document.getElementById('trait-overlay-peci').checked,
                zoom: parseInt(document.getElementById('trait-photo-zoom').value, 10) || 108
            };

            saveTeachersToStorage(false);
            renderModalAvatarPreview();
        }

        // Handle photo upload -> Immediately creates Cartoon-Filtered Real Face (preserving 100% identity)
        async function handleTeacherPhotoUpload(event) {
            const file = event.target.files?.[0];
            if (!file || !activeAvatarTeacherId) return;

            const t = teachers.find(item => item.id === activeAvatarTeacherId);
            if (!t) return;

            const statusEl = document.getElementById('ai-avatar-status');
            statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin text-purple-600 mr-1"></i> Memproses foto...`;

            try {
                const compressedDataUrl = await resizeImageFile(file, 320, 320);
                t.rawSourcePhoto = compressedDataUrl;

                // Foto disimpan apa adanya (tanpa filter kartun).
                t.photoDataUrl = compressedDataUrl;
                t.avatarMode = 'raw';
                preloadImageToCache(t.id, compressedDataUrl);

                const srcImg = document.getElementById('avatar-source-preview');
                const srcPh = document.getElementById('avatar-source-placeholder');
                srcImg.src = compressedDataUrl;
                srcImg.classList.remove('hidden');
                srcPh.classList.add('hidden');

                updateAvatarModeButtonsUI('raw');
                saveTeachersToStorage(false);
                setTimeout(() => renderModalAvatarPreview(), 120);

                statusEl.innerHTML = `<span class="text-emerald-700 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>Foto tersimpan.</span>`;
                showToast('Foto pengajar berhasil diunggah!', 'success');
            } catch (err) {
                console.error(err);
                statusEl.textContent = 'Gagal memuat foto, silakan coba file gambar lain.';
            }
        }

        function loadImageAsync(src) {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = reject;
                img.src = src;
            });
        }

        // Trigger Gemini AI Cartoon Generation while strictly instructing to preserve the original face
        async function regenerateAiCartoonForActiveTeacher() {
            if (!activeAvatarTeacherId) return;
            const t = teachers.find(item => item.id === activeAvatarTeacherId);
            if (!t || (!t.rawSourcePhoto && !t.photoDataUrl)) {
                showToast('Unggah foto asli pengajar terlebih dahulu!', 'error');
                return;
            }

            const statusEl = document.getElementById('ai-avatar-status');
            statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin text-purple-600 mr-1"></i> Menghubungi Gemini AI untuk membuat kartun yang mempertahankan kemiripan wajah asli...`;

            const sourceDataUrl = t.rawSourcePhoto || t.photoDataUrl;
            const base64Clean = sourceDataUrl.split(',')[1];
            const apiKey = userGeminiApiKey || "";

            let aiImageGenerated = false;

            // 1. Try Gemini Image Generation model (preserving exact facial structure)
            const modelsToTry = ['gemini-2.0-flash-exp-image-generation', 'gemini-2.5-flash-image-preview'];
            for (const modelName of modelsToTry) {
                if (aiImageGenerated) break;
                try {
                    const imgGenUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
                    const imgPayload = {
                        contents: [{
                            role: "user",
                            parts: [
                                { text: "Convert this photo into a high-quality 2D semi-realistic cartoon portrait illustration. CRITICAL RULE: Do NOT change the person's facial identity, eye shape, nose, mouth, glasses, or facial hair—keep their exact recognizable face from the original photo, wearing a neat white Islamic peci/kopiah cap and white koko collar, warm friendly lighting." },
                                { inlineData: { mimeType: "image/jpeg", data: base64Clean } }
                            ]
                        }],
                        generationConfig: {
                            responseModalities: ['TEXT', 'IMAGE']
                        }
                    };
                    const imgResp = await fetch(imgGenUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(imgPayload)
                    });
                    if (imgResp.ok) {
                        const imgResult = await imgResp.json();
                        const imgPart = imgResult?.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
                        if (imgPart?.inlineData?.data) {
                            const aiCartoonUrl = `data:${imgPart.inlineData.mimeType || 'image/png'};base64,${imgPart.inlineData.data}`;
                            const smallAiUrl = await resizeDataUrl(aiCartoonUrl, 280, 280);
                            t.photoDataUrl = smallAiUrl;
                            t.avatarMode = 'raw';
                            preloadImageToCache(t.id, smallAiUrl);
                            updateAvatarModeButtonsUI('raw');
                            aiImageGenerated = true;
                        }
                    }
                } catch (e) {
                    console.debug(`Model ${modelName} fallback`);
                }
            }

            // 2. Also run Gemini Vision analysis (gemini-2.5-flash) to calibrate facial traits & apply enhanced stylized portrait
            try {
                const visionUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
                const visionPayload = {
                    contents: [{
                        role: "user",
                        parts: [
                            { text: "Analyze this person's face for an Islamic teacher portrait. Return JSON with: beard ('full', 'goatee', 'mustache', or 'clean'), glasses ('none', 'round', or 'square'), peci ('white' or 'black'), hasCapInPhoto (boolean), skin ('#fcd5b5', '#f3be96', or '#e0a378'), smile ('big' or 'warm'), face ('oval' or 'round')." },
                            { inlineData: { mimeType: "image/jpeg", data: base64Clean } }
                        ]
                    }],
                    generationConfig: {
                        responseMimeType: "application/json"
                    }
                };
                const vResp = await fetch(visionUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(visionPayload)
                });
                if (vResp.ok) {
                    const vData = await vResp.json();
                    const textJson = vData?.candidates?.[0]?.content?.parts?.[0]?.text;
                    if (textJson) {
                        const parsed = JSON.parse(textJson);
                        t.traits = {
                            ...t.traits,
                            beard: ['full', 'goatee', 'mustache', 'clean'].includes(parsed.beard) ? parsed.beard : 'full',
                            glasses: ['none', 'round', 'square'].includes(parsed.glasses) ? parsed.glasses : 'none',
                            peci: ['white', 'black'].includes(parsed.peci) ? parsed.peci : 'white',
                            skin: ['#fcd5b5', '#f3be96', '#e0a378'].includes(parsed.skin) ? parsed.skin : '#fcd5b5',
                            smile: ['big', 'warm'].includes(parsed.smile) ? parsed.smile : 'big',
                            face: ['oval', 'round'].includes(parsed.face) ? parsed.face : 'oval',
                            overlayPeci: parsed.hasCapInPhoto === false
                        };
                        document.getElementById('trait-beard').value = t.traits.beard;
                        document.getElementById('trait-glasses').value = t.traits.glasses;
                        document.getElementById('trait-peci').value = t.traits.peci;
                        document.getElementById('trait-skin').value = t.traits.skin;
                        document.getElementById('trait-smile').value = t.traits.smile;
                        document.getElementById('trait-face').value = t.traits.face;
                        document.getElementById('trait-overlay-peci').checked = Boolean(t.traits.overlayPeci);
                    }
                }
            } catch (e) {
                console.debug('Vision trait calibration fallback');
            }

            if (!aiImageGenerated) {
                const imgObj = await loadImageAsync(sourceDataUrl);
                const stylizedUrl = applyCartoonPortraitFilter(imgObj, 280);
                t.photoDataUrl = stylizedUrl;
                t.avatarMode = 'stylized';
                preloadImageToCache(t.id, stylizedUrl);
                updateAvatarModeButtonsUI('stylized');
            }

            saveTeachersToStorage(false);
            setTimeout(() => renderModalAvatarPreview(), 150);
            statusEl.innerHTML = `<span class="text-emerald-700 font-semibold"><i class="fa-solid fa-wand-magic-sparkles mr-1"></i>Selesai! Kartun wajah asli ${getTeacherFullName(t.name)} siap digunakan pada poster.</span>`;
            showToast('Konversi Kartun AI selesai!', 'success');
        }

        function resizeImageFile(file, maxW, maxH) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = e => {
                    resizeDataUrl(e.target.result, maxW, maxH).then(resolve).catch(reject);
                };
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }

        function resizeDataUrl(dataUrl, maxW, maxH) {
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = maxW;
                    canvas.height = maxH;
                    const ctx = canvas.getContext('2d');
                    const scale = Math.max(maxW / img.width, maxH / img.height);
                    const w = img.width * scale;
                    const h = img.height * scale;
                    ctx.drawImage(img, (maxW - w) / 2, (maxH - h) / 2, w, h);
                    resolve(canvas.toDataURL('image/jpeg', 0.82));
                };
                img.src = dataUrl;
            });
        }


        // =========================================================================
        // FITUR GENERATOR POSTER HARIAN (EXACT LAYOUT & HIGH-RES CANVAS 1080x1920)
        // =========================================================================

        function renderPosterThemeSelector() {
            const container = document.getElementById('poster-theme-buttons');
            container.innerHTML = Object.values(POSTER_THEMES).map(theme => {
                const isSelected = activePosterTheme.id === theme.id;
                return `
                    <button type="button" onclick="selectPosterTheme('${theme.id}')" class="p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 ${isSelected ? 'border-purple-600 bg-purple-50/80 ring-2 ring-purple-500/30 font-bold' : 'border-slate-200 bg-white hover:bg-slate-50 font-medium'}">
                        <span class="w-5 h-5 rounded-full shrink-0 border border-white shadow" style="background-color: ${theme.previewDot}"></span>
                        <span class="text-xs text-slate-800 truncate">${theme.name}</span>
                    </button>
                `;
            }).join('');
        }

        function selectPosterTheme(themeId) {
            if (POSTER_THEMES[themeId]) {
                activePosterTheme = POSTER_THEMES[themeId];
                renderPosterThemeSelector();
                renderPosterCanvas();
            }
        }

        function applyCustomPosterColor(hex) {
            activePosterTheme = {
                id: 'custom',
                name: 'Warna Kustom',
                bgTop: '#f8fafc',
                bgMid: hex + '22',
                bgBottom: hex + '38',
                primaryDark: hex,
                primaryAccent: hex,
                neonBorder: hex,
                cardBorder: hex,
                avatarCircle: hex + '55',
                badgeBg: hex,
                previewDot: hex
            };
            renderPosterThemeSelector();
            renderPosterCanvas();
        }

        function openPosterModal(meetingIdx) {
            const row = getActiveRows()[meetingIdx];
            if (!row || row.tipe === 'acara') return;

            activePosterMeetingIdx = meetingIdx;

            const locationStr = row.location || getDefaultLocationForDay(row.dayName);
            document.getElementById('poster-input-date').value = `${row.dayName}, ${row.formattedDate}`;
            document.getElementById('poster-input-location').value = locationStr;
            document.getElementById('poster-input-total-time').value = document.getElementById('cfg-time-total')?.value || '18:30 WIB - 20:15 WIB';

            MATERI_KEYS.forEach(k => {
                document.getElementById('poster-time-' + k).value = materiTimeOf(k) || materiCfg.times[0];
                document.getElementById('poster-teacher-' + k).value = getTeacherFullName(row[k]);
            });

            const modal = document.getElementById('poster-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');

            renderPosterThemeSelector();
            renderPosterCanvas();
        }

        function closePosterModal() {
            const modal = document.getElementById('poster-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function setQuickPosterLocation(loc) {
            document.getElementById('poster-input-location').value = loc;
            onPosterLocationEdit(loc);
        }

        function onPosterLocationEdit(newLoc) {
            if (activePosterMeetingIdx !== null) {
                const posterRow = getActiveRows()[activePosterMeetingIdx];
                if (posterRow && posterRow.tipe !== 'acara') {
                    posterRow.location = newLoc;
                    saveSchedulesToStorage(false);
                    renderScheduleTable();
                }
            }
            renderPosterCanvas();
        }

        // Split location string e.g. "Masjid Belakang (Pondok Caberawit)" into 2 lines
        function splitLocationLines(locStr) {
            const clean = (locStr || '').trim();
            const parenIdx = clean.indexOf('(');
            if (parenIdx > 0) {
                return [
                    clean.substring(0, parenIdx).trim(),
                    clean.substring(parenIdx).trim()
                ];
            }
            const dashIdx = clean.indexOf('-');
            if (dashIdx > 0) {
                return [
                    clean.substring(0, dashIdx).trim(),
                    `(${clean.substring(dashIdx + 1).trim()})`
                ];
            }
            return [clean, ''];
        }

        // --- HIGH-RESOLUTION POSTER CANVAS RENDERER (1080x1920) ---
        function renderPosterCanvas() {
            const canvas = document.getElementById('poster-canvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            const W = 1080;
            const H = 1920;
            const theme = activePosterTheme;

            ctx.clearRect(0, 0, W, H);

            // 1. Pastel Gradient Background
            const bgGrad = ctx.createLinearGradient(0, 0, W, H);
            bgGrad.addColorStop(0, theme.bgTop);
            bgGrad.addColorStop(0.5, theme.bgMid);
            bgGrad.addColorStop(1, theme.bgBottom);
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, W, H);

            // Soft glowing light blobs
            const glow1 = ctx.createRadialGradient(950, 120, 20, 950, 120, 320);
            glow1.addColorStop(0, 'rgba(255,255,255,0.9)');
            glow1.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = glow1;
            ctx.fillRect(0, 0, W, H);

            // 2. Corner Shapes & Neon Frame Lines (Matching Reference Poster)
            ctx.fillStyle = theme.primaryDark;
            // Top right corner dark accent
            ctx.beginPath();
            ctx.moveTo(880, 0);
            ctx.lineTo(W, 0);
            ctx.lineTo(W, 130);
            ctx.quadraticCurveTo(900, 120, 880, 0);
            ctx.fill();

            // Bottom left corner dark accent
            ctx.beginPath();
            ctx.moveTo(0, 1450);
            ctx.quadraticCurveTo(65, 1455, 65, 1520);
            ctx.lineTo(65, 1855);
            ctx.lineTo(395, 1855);
            ctx.quadraticCurveTo(405, 1920, 350, 1920);
            ctx.lineTo(0, 1920);
            ctx.closePath();
            ctx.fill();

            // Glowing Neon Border Segments
            ctx.save();
            ctx.strokeStyle = theme.neonBorder;
            ctx.lineWidth = 10;
            ctx.shadowColor = theme.neonBorder;
            ctx.shadowBlur = 18;
            ctx.lineCap = 'round';

            // Top-left neon frame
            ctx.beginPath();
            ctx.moveTo(42, 320);
            ctx.lineTo(42, 85);
            ctx.quadraticCurveTo(42, 42, 85, 42);
            ctx.lineTo(340, 42);
            ctx.stroke();

            // Top-right neon frame
            ctx.beginPath();
            ctx.moveTo(720, 42);
            ctx.lineTo(995, 42);
            ctx.quadraticCurveTo(1038, 42, 1038, 85);
            ctx.lineTo(1038, 320);
            ctx.stroke();

            // Bottom-left neon frame
            ctx.beginPath();
            ctx.moveTo(42, 1600);
            ctx.lineTo(42, 1835);
            ctx.quadraticCurveTo(42, 1878, 85, 1878);
            ctx.lineTo(350, 1878);
            ctx.stroke();

            // Decorative neon rings on edges
            ctx.beginPath();
            ctx.arc(0, 890, 62, -Math.PI / 2, Math.PI / 2);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(W, 1250, 75, Math.PI / 2, Math.PI * 1.5);
            ctx.stroke();
            ctx.restore();

            // Sparkle 4-point stars
            drawSparkleStar(ctx, 72, 1185, 28, theme.primaryAccent);
            drawSparkleStar(ctx, 1005, 920, 30, theme.primaryAccent);
            drawSparkleStar(ctx, 995, 1625, 28, theme.primaryAccent);

            // 3. Top Islamic Emblem Logo (Default or Custom Uploaded)
            drawTopLogo(ctx, W / 2, 138, 88);

            // 4. Main Poster Title ("Pengajian Sambung Kelompok" + "DANDONG")
            const topTitle = (document.getElementById('cfg-poster-top-title')?.value || 'Pengajian Sambung Kelompok').trim();
            const groupName = (document.getElementById('cfg-poster-group-name')?.value || 'DANDONG').trim();

            const words = topTitle.split(' ');
            const line1 = words[0] || 'Pengajian';
            const line2 = words.slice(1).join(' ') || 'Sambung Kelompok';

            // Decorative burst rays top-left and bottom-right of title
            drawTitleRays(ctx, 240, 275, -1, theme.primaryDark, theme.neonBorder);
            drawTitleRays(ctx, 920, 485, 1, theme.primaryDark, theme.neonBorder);

            // Line 1: "Pengajian"
            drawOutlinedCartoonText(ctx, line1, W / 2, 310, 78, '#bae6fd', theme.primaryDark, 24);
            // Line 2: "Sambung Kelompok"
            drawOutlinedCartoonText(ctx, line2, W / 2, 398, 76, '#fde68a', theme.primaryDark, 24);

            // Line 3: Big Colorful "DANDONG"
            const dandongGrad = ctx.createLinearGradient(200, 440, 880, 520);
            dandongGrad.addColorStop(0, '#f472b6');
            dandongGrad.addColorStop(0.35, '#fbbf24');
            dandongGrad.addColorStop(0.7, '#67e8f9');
            dandongGrad.addColorStop(1, '#a7f3d0');
            drawOutlinedCartoonText(ctx, groupName.toUpperCase(), W / 2, 510, 112, dandongGrad, theme.primaryDark, 28);

            // 5. Date & Location Info Row (Y = 610)
            const dateText = document.getElementById('poster-input-date')?.value || 'Rabu, 28 Oktober 2026';
            const dateParts = dateText.split(',');
            const dayLabel = dateParts[0] ? (dateParts[0].trim() + (dateParts.length > 1 ? ',' : '')) : dateText;
            const fullDateLabel = dateParts.slice(1).join(',').trim();

            // Calendar Icon (Left)
            if (!drawCustomIcon(ctx, 'tanggal', 155, 625, 104)) drawCalendarIcon(ctx, 155, 625, 48, theme);
            ctx.fillStyle = '#1e1b4b';
            ctx.textAlign = 'left';
            ctx.font = '800 38px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(dayLabel, 215, 615);
            ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(fullDateLabel, 215, 660);

            // Mosque Icon & Location (Right)
            const locRaw = document.getElementById('poster-input-location')?.value || 'Masjid Belakang (Pondok Caberawit)';
            const [locLine1, locLine2] = splitLocationLines(locRaw);

            if (!drawCustomIcon(ctx, 'lokasi', 595, 625, 104)) drawMosqueIcon(ctx, 590, 625, 50, theme);
            ctx.fillStyle = '#1e1b4b';
            ctx.font = '800 36px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(locLine1 || 'Masjid Kelompok', 655, 615);
            if (locLine2) {
                ctx.font = '800 31px "Plus Jakarta Sans", sans-serif';
                ctx.fillText(locLine2, 655, 660);
            }

            // 6. Total Time Capsule Banner (Y = 710 to 830)
            const totalTimeText = document.getElementById('poster-input-total-time')?.value || '18:30 WIB - 20:15 WIB';
            ctx.save();
            ctx.fillStyle = theme.primaryAccent;
            ctx.beginPath();
            ctx.roundRect(102, 712, 876, 118, 28);
            ctx.fill();

            // Clock inside banner
            if (!drawCustomIcon(ctx, 'jam', 186, 771, 100)) drawClockCircle(ctx, 186, 771, 46, '#f5d0fe', '#1e1b4b');

            // Banner Time Text with dark outline
            drawOutlinedCartoonText(ctx, totalTimeText, 575, 790, 56, '#ffffff', '#1e1b4b', 14);
            ctx.restore();

            // 7. Section Heading "MATERI"
            ctx.fillStyle = '#1e1b4b';
            ctx.textAlign = 'center';
            ctx.font = '900 58px "Plus Jakarta Sans", sans-serif';
            ctx.fillText('MATERI', W / 2, 925);

            // 8. Three Subject Cards
            const currentRow = getActiveRows()[activePosterMeetingIdx] || {};

            // Jumlah kartu mengikuti materi aktif (1-3); kartu tetap berukuran sama dan diletakkan di tengah area.
            const vmPoster = visibleMateri();
            const cardYs = { 3: [970, 1275, 1580], 2: [1123, 1428], 1: [1275] }[vmPoster.length] || [970, 1275, 1580];
            const cardsData = vmPoster.map((m, i) => ({
                type: m.key,
                title: materiName(m.key),
                time: document.getElementById('poster-time-' + m.key)?.value || m.time,
                teacherDisplay: document.getElementById('poster-teacher-' + m.key)?.value || getTeacherFullName(currentRow[m.key] || ''),
                rawTeacherName: currentRow[m.key] || '',
                y: cardYs[i]
            }));

            cardsData.forEach(card => {
                drawSubjectCard(ctx, card, theme);
            });
        }

        // Draw each of the 3 Subject Cards (Exact layout as reference image)
        function drawSubjectCard(ctx, card, theme) {
            const cardX = 210;
            const cardY = card.y;
            const cardW = 670;
            const cardH = 215;

            // Main White Rounded Card with Colored Border
            ctx.save();
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = theme.cardBorder;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.roundRect(cardX, cardY, cardW, cardH, 26);
            ctx.fill();
            ctx.stroke();
            ctx.restore();

            // Left Illustration Badge Box
            const iconBoxX = 125;
            const iconBoxY = cardY + 8;
            const iconBoxW = 240;
            const iconBoxH = 200;

            ctx.save();
            const iconGrad = ctx.createLinearGradient(iconBoxX, iconBoxY, iconBoxX + iconBoxW, iconBoxY + iconBoxH);
            iconGrad.addColorStop(0, theme.avatarCircle);
            iconGrad.addColorStop(1, theme.primaryAccent);
            ctx.fillStyle = iconGrad;
            ctx.beginPath();
            ctx.roundRect(iconBoxX, iconBoxY, iconBoxW, iconBoxH, 32);
            ctx.fill();
            ctx.restore();

            // Draw Custom Uploaded Subject Icon OR Default Subject Illustration on Left
            if (customAssetImages[card.type]) {
                ctx.save();
                ctx.beginPath();
                ctx.roundRect(iconBoxX + 10, iconBoxY + 10, iconBoxW - 20, iconBoxH - 20, 24);
                ctx.clip();
                const cImg = customAssetImages[card.type];
                const scale = Math.min((iconBoxW - 24) / cImg.width, (iconBoxH - 24) / cImg.height);
                const dw = cImg.width * scale;
                const dh = cImg.height * scale;
                ctx.drawImage(cImg, iconBoxX + (iconBoxW - dw) / 2, iconBoxY + (iconBoxH - dh) / 2, dw, dh);
                ctx.restore();
            } else if (card.type === 'hadits') {
                drawHaditsScrollIllustration(ctx, iconBoxX + 120, iconBoxY + 100);
            } else if (card.type === 'quran') {
                drawQuranStandIllustration(ctx, iconBoxX + 120, iconBoxY + 100);
            } else {
                drawNasehatEarIllustration(ctx, iconBoxX + 120, iconBoxY + 100);
            }

            // Center Content: Pushpin + Subject Title + Time Pill
            const centerX = 535;
            ctx.save();
            ctx.font = '800 36px "Plus Jakarta Sans", sans-serif';
            const titleWidth = ctx.measureText(card.title).width;
            const titleStartX = centerX - (titleWidth / 2) + 18;

            // Red Pushpin Icon
            drawPushpin(ctx, titleStartX - 34, cardY + 62);

            // Subject Title Text
            ctx.fillStyle = '#1e1b4b';
            ctx.textAlign = 'left';
            ctx.fillText(card.title, titleStartX, cardY + 74);

            // Time Pill Capsule
            const pillW = 285;
            const pillH = 56;
            const pillX = centerX - pillW / 2;
            const pillY = cardY + 102;

            ctx.fillStyle = theme.badgeBg;
            ctx.beginPath();
            ctx.roundRect(pillX, pillY, pillW, pillH, 28);
            ctx.fill();

            // Mini Clock inside Time Pill
            drawClockCircle(ctx, pillX + 34, pillY + 28, 18, '#f5d0fe', theme.badgeBg);

            // Time text
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(card.time, pillX + 158, pillY + 38);
            ctx.restore();

            // Right Side: Teacher Cartoon Avatar Circle + Name Pill
            const avatarCX = 855;
            const avatarCY = cardY + 95;
            const avatarR = 92;

            // Find matching teacher object in database
            const teacherObj = teachers.find(t =>
                t.name === card.rawTeacherName ||
                getTeacherFullName(t.name).toLowerCase() === card.teacherDisplay.toLowerCase()
            ) || teachers[0];

            drawCartoonTeacherOnCanvas(ctx, avatarCX, avatarCY, avatarR, teacherObj, theme.avatarCircle);

            // Teacher Name Pill overlapping bottom of avatar
            const namePillW = 315;
            const namePillH = 58;
            const namePillX = avatarCX - namePillW / 2 - 20;
            const namePillY = cardY + 172;

            ctx.save();
            ctx.fillStyle = theme.badgeBg;
            ctx.beginPath();
            ctx.roundRect(namePillX, namePillY, namePillW, namePillH, 29);
            ctx.fill();

            // Mini avatar badge on left of name pill
            drawCartoonTeacherOnCanvas(ctx, namePillX + 36, namePillY + 29, 20, teacherObj, theme.avatarCircle);

            // Teacher Name Text
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(card.teacherDisplay, namePillX + 174, namePillY + 39);
            ctx.restore();
        }

        // --- ILLUSTRATIONS FOR POSTER ---
        function drawTopLogo(ctx, cx, cy, r) {
            ctx.save();
            if (customAssetImages.logo) {
                ctx.beginPath();
                ctx.arc(cx, cy, r * 1.05, 0, Math.PI * 2);
                ctx.clip();
                const img = customAssetImages.logo;
                const scale = Math.min((r * 2.05) / img.width, (r * 2.05) / img.height);
                const dw = img.width * scale;
                const dh = img.height * scale;
                ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
                ctx.restore();
                return;
            }

            // Default Ornamental Yellow-Green Emblem (Matching Reference Top Logo)
            ctx.fillStyle = '#fef08a';
            ctx.strokeStyle = '#ca8a04';
            ctx.lineWidth = 4;
            ctx.beginPath();
            for (let i = 0; i < 8; i++) {
                const angle = (i * Math.PI) / 4;
                const x = cx + Math.cos(angle) * r;
                const y = cy + Math.sin(angle) * r;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Outer circle
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
            ctx.fillStyle = '#fde047';
            ctx.fill();
            ctx.strokeStyle = '#15803d';
            ctx.lineWidth = 4;
            ctx.stroke();

            // Inner green dome/tree emblem
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
            ctx.fillStyle = '#15803d';
            ctx.fill();

            // Open book inside logo
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.roundRect(cx - r * 0.32, cy - r * 0.15, r * 0.64, r * 0.36, 4);
            ctx.fill();

            ctx.restore();
        }

        function drawHaditsScrollIllustration(ctx, cx, cy) {
            ctx.save();
            // Parchment Scroll
            ctx.fillStyle = '#f5d0a9';
            ctx.strokeStyle = '#1e1b4b';
            ctx.lineWidth = 4.5;

            ctx.beginPath();
            ctx.roundRect(cx - 85, cy - 75, 130, 150, 18);
            ctx.fill();
            ctx.stroke();

            // Scroll bottom roll
            ctx.fillStyle = '#e0a378';
            ctx.beginPath();
            ctx.roundRect(cx - 105, cy + 48, 145, 32, 16);
            ctx.fill();
            ctx.stroke();

            // Text lines on scroll
            ctx.strokeStyle = '#1e1b4b';
            ctx.lineWidth = 4;
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(cx - 62, cy - 35 + i * 20);
                ctx.lineTo(cx + 22, cy - 35 + i * 20);
                ctx.stroke();
            }

            // Clock at top-right of scroll
            drawClockCircle(ctx, cx + 52, cy - 42, 42, '#f5d0fe', '#1e1b4b');
            ctx.restore();
        }

        function drawQuranStandIllustration(ctx, cx, cy) {
            ctx.save();
            ctx.strokeStyle = '#1e1b4b';
            ctx.lineWidth = 4.5;

            // Wooden Rehal (Book stand legs)
            ctx.fillStyle = '#a855f7';
            ctx.beginPath();
            ctx.moveTo(cx - 75, cy + 75);
            ctx.lineTo(cx + 35, cy + 5);
            ctx.lineTo(cx + 55, cy + 25);
            ctx.lineTo(cx - 45, cy + 90);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx + 65, cy + 75);
            ctx.lineTo(cx - 45, cy + 5);
            ctx.lineTo(cx - 65, cy + 25);
            ctx.lineTo(cx + 35, cy + 90);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Tilted Blue/Purple Quran Book on Stand
            ctx.translate(cx - 5, cy - 22);
            ctx.rotate(-0.35);
            ctx.fillStyle = '#6366f1';
            ctx.beginPath();
            ctx.roundRect(-70, -55, 140, 105, 12);
            ctx.fill();
            ctx.stroke();

            // Book Pages Edge
            ctx.fillStyle = '#fef3c7';
            ctx.beginPath();
            ctx.roundRect(-65, 32, 130, 22, 8);
            ctx.fill();
            ctx.stroke();

            // Islamic Star Ornament on Cover
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 3;
            ctx.strokeRect(-25, -28, 50, 45);
            ctx.restore();
        }

        function drawNasehatEarIllustration(ctx, cx, cy) {
            ctx.save();
            // Listening Ear on left
            ctx.fillStyle = '#f5be96';
            ctx.strokeStyle = '#1e1b4b';
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.ellipse(cx - 42, cy + 5, 42, 68, 0.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Inner ear curve
            ctx.beginPath();
            ctx.arc(cx - 42, cy + 5, 22, -Math.PI * 0.5, Math.PI * 0.6);
            ctx.stroke();

            // Sound waves on far left
            ctx.strokeStyle = '#4c1d95';
            ctx.lineWidth = 4;
            [18, 32].forEach(offset => {
                ctx.beginPath();
                ctx.arc(cx - 75, cy + 10, offset, Math.PI * 0.75, Math.PI * 1.25);
                ctx.stroke();
            });

            // Two Speech Bubbles with Hearts on right
            drawHeartBubble(ctx, cx + 38, cy - 48, '#f472b6');
            drawHeartBubble(ctx, cx + 48, cy + 42, '#67e8f9');
            ctx.restore();
        }

        function drawHeartBubble(ctx, x, y, bgColor) {
            ctx.save();
            ctx.fillStyle = bgColor;
            ctx.strokeStyle = '#1e1b4b';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.ellipse(x, y, 42, 34, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Heart inside bubble
            ctx.fillStyle = '#fb7185';
            ctx.beginPath();
            ctx.arc(x - 8, y - 5, 9, Math.PI, 0);
            ctx.arc(x + 8, y - 5, 9, Math.PI, 0);
            ctx.lineTo(x, y + 14);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }

        function drawPushpin(ctx, x, y) {
            ctx.save();
            ctx.fillStyle = '#ef4444';
            ctx.strokeStyle = '#1e1b4b';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x, y - 8, 11, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(x - 6, y + 2);
            ctx.lineTo(x - 14, y + 14);
            ctx.stroke();
            ctx.restore();
        }

        // Gambar ikon unggahan dalam kotak persegi (diperkecil sampai muat, tanpa dipotong).
        function drawCustomIcon(ctx, key, cx, cy, box) {
            const img = customAssetImages[key];
            if (!img || !img.width || !img.height) return false;
            const scale = Math.min(box / img.width, box / img.height);
            const w = img.width * scale;
            const h = img.height * scale;
            ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
            return true;
        }

        function drawCalendarIcon(ctx, cx, cy, size, theme) {
            ctx.save();
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = theme.primaryDark;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.roundRect(cx - size, cy - size, size * 1.7, size * 1.6, 12);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#f472b6';
            ctx.beginPath();
            ctx.roundRect(cx - size, cy - size, size * 1.7, size * 0.45, 10);
            ctx.fill();
            ctx.stroke();

            // Mini clock at bottom-right of calendar
            drawClockCircle(ctx, cx + size * 0.55, cy + size * 0.45, size * 0.4, '#fde68a', theme.primaryDark);
            ctx.restore();
        }

        function drawMosqueIcon(ctx, cx, cy, size, theme) {
            ctx.save();
            ctx.strokeStyle = theme.primaryDark;
            ctx.lineWidth = 4;

            // Main Dome
            ctx.fillStyle = '#f472b6';
            ctx.beginPath();
            ctx.arc(cx, cy - 8, size * 0.65, Math.PI, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Mosque Base Building
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.rect(cx - size * 0.75, cy - 8, size * 1.5, size * 0.85);
            ctx.fill();
            ctx.stroke();

            // Arch Door
            ctx.fillStyle = theme.primaryAccent;
            ctx.beginPath();
            ctx.arc(cx, cy + size * 0.35, size * 0.25, Math.PI, 0);
            ctx.lineTo(cx + size * 0.25, cy + size * 0.77);
            ctx.lineTo(cx - size * 0.25, cy + size * 0.77);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }

        function drawClockCircle(ctx, cx, cy, r, fill, stroke) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = fill;
            ctx.fill();
            ctx.lineWidth = Math.max(3, r * 0.14);
            ctx.strokeStyle = stroke;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx, cy - r * 0.55);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx + r * 0.4, cy + r * 0.2);
            ctx.stroke();
            ctx.restore();
        }

        function drawSparkleStar(ctx, cx, cy, r, color) {
            ctx.save();
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(cx, cy - r);
            ctx.quadraticCurveTo(cx, cy, cx + r, cy);
            ctx.quadraticCurveTo(cx, cy, cx, cy + r);
            ctx.quadraticCurveTo(cx, cy, cx - r, cy);
            ctx.quadraticCurveTo(cx, cy, cx, cy - r);
            ctx.fill();
            ctx.restore();
        }

        function drawTitleRays(ctx, x, y, dir, strokeColor, fillColor) {
            ctx.save();
            ctx.translate(x, y);
            if (dir > 0) ctx.scale(-1, -1);
            ctx.fillStyle = fillColor;
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 3;
            [-0.4, 0, 0.4].forEach(angle => {
                ctx.save();
                ctx.rotate(angle);
                ctx.beginPath();
                ctx.roundRect(-65, -8, 50, 16, 8);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            });
            ctx.restore();
        }

        function drawOutlinedCartoonText(ctx, text, x, y, fontSize, fillStyle, strokeStyle, strokeWidth) {
            ctx.save();
            ctx.font = `700 ${fontSize}px "Fredoka", "Plus Jakarta Sans", sans-serif`;
            ctx.textAlign = 'center';
            ctx.lineJoin = 'round';
            ctx.miterLimit = 2;

            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = strokeWidth;
            ctx.strokeText(text, x, y);

            ctx.fillStyle = fillStyle;
            ctx.fillText(text, x, y);
            ctx.restore();
        }

        // Download High-Res PNG directly
        function downloadPosterPNG() {
            renderPosterCanvas();
            const canvas = document.getElementById('poster-canvas');
            const dateStr = (document.getElementById('poster-input-date')?.value || 'Jadwal')
                .replace(/[^a-zA-Z0-9]/g, '_');
            const fileName = `Poster_Pengajian_DANDONG_${dateStr}.png`;

            const link = document.createElement('a');
            link.download = fileName;
            link.href = canvas.toDataURL('image/png', 1.0);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            showToast('Poster HD (PNG) berhasil diunduh!', 'success');
        }


        // --- OPTION B MODAL: PENGAJAR BERHALANGAN / REPLACEMENT ---
        function openReplacementModal(meetingIndex, subjectKey) {
            const rows = getActiveRows();
            if (!rows || !rows[meetingIndex] || rows[meetingIndex].tipe === 'acara') return;

            activeReplacementContext = { meetingIndex, subjectKey };
            const row = rows[meetingIndex];
            const currentTeacher = row[subjectKey];

            const vmSel = visibleMateri().find(m => m.key === subjectKey);
            const subjectLabel = vmSel ? `${vmSel.pos + 1}. Materi ${vmSel.name} (${vmSel.time})` : `Materi ${materiName(subjectKey)}`;

            document.getElementById('modal-slot-subtitle').textContent = `${row.dayName}, ${row.formattedDate} • ${subjectLabel}`;
            document.getElementById('modal-current-teacher').textContent = getTeacherFullName(currentTeacher);

            const busyOnSameDay = new Set();
            visibleMateri().forEach(({ key: s }) => {
                if (s !== subjectKey) busyOnSameDay.add(row[s]);
            });

            const monthlyStats = getMonthlyStats();

            const candidates = teachers
                .filter(t => (t[subjectKey] || 0) > 0 && t.name !== currentTeacher && !busyOnSameDay.has(t.name))
                .map(t => {
                    const st = monthlyStats[t.name] || { hadits: 0, quran: 0, nasehat: 0, total: 0 };
                    const weight = Number(t[subjectKey] || 1);
                    const recScore = (weight * 3) - (st[subjectKey] * 2) - st.total;
                    return {
                        ...t,
                        weight,
                        subjCount: st[subjectKey],
                        totalCount: st.total,
                        recScore
                    };
                })
                .sort((a, b) => b.recScore - a.recScore);

            const listEl = document.getElementById('modal-candidates-list');

            if (candidates.length === 0) {
                listEl.innerHTML = `
                    <div class="p-6 text-center text-slate-500 text-sm">
                        <i class="fa-solid fa-circle-exclamation text-amber-500 text-2xl mb-2 block"></i>
                        Tidak ada pengajar lain di materi ini yang bebas pada hari tersebut.
                    </div>
                `;
            } else {
                listEl.innerHTML = candidates.map((c, i) => {
                    const isTopRec = i === 0;
                    const displayFull = getTeacherFullName(c.name);
                    return `
                        <div class="p-3 rounded-xl border ${isTopRec ? 'border-emerald-300 bg-emerald-50/50' : 'border-slate-200 hover:bg-slate-50'} flex items-center justify-between gap-3 transition">
                            <div>
                                <div class="flex items-center gap-2">
                                    <span class="font-bold text-slate-900 text-sm sm:text-base">${displayFull}</span>
                                    <span class="px-2 py-0.5 rounded text-[11px] font-bold ${c.weight >= 3 ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'}">Bobot ${c.weight}x</span>
                                    ${isTopRec ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white"><i class="fa-solid fa-star mr-1"></i>Rekomendasi</span>' : ''}
                                </div>
                                <div class="text-xs text-slate-500 mt-1 flex items-center gap-3">
                                    <span>Jadwal Materi Ini: <b class="text-slate-700">${c.subjCount}x</b></span>
                                    <span>•</span>
                                    <span>Total Tugas Bulan Ini: <b class="text-emerald-700">${c.totalCount}x</b></span>
                                </div>
                            </div>
                            <button data-name=\"${eventEsc(c.name)}\" onclick=\"selectReplacementTeacher(this.dataset.name)\" class="px-4 py-2 rounded-xl ${isTopRec ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-white hover:bg-emerald-600 text-slate-700 hover:text-white border border-slate-300'} font-semibold text-xs shadow-xs transition shrink-0">
                                Pilih
                            </button>
                        </div>
                    `;
                }).join('');
            }

            activeReplacementContext.topCandidate = candidates.length > 0 ? candidates[0].name : null;

            const modal = document.getElementById('replacement-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeReplacementModal() {
            const modal = document.getElementById('replacement-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            activeReplacementContext = null;
        }

        function selectReplacementTeacher(newTeacherName) {
            if (!activeReplacementContext) return;
            const { meetingIndex, subjectKey } = activeReplacementContext;
            const row = getActiveRows()[meetingIndex];

            const previousTeacher = row[subjectKey];
            row[subjectKey] = newTeacherName;

            if (!row.swappedInfo) row.swappedInfo = {};
            row.swappedInfo[subjectKey] = previousTeacher;

            saveSchedulesToStorage(false);
            renderAll();
            closeReplacementModal();
            showToast(`Berhasil diganti: ${getTeacherFullName(previousTeacher)} ➔ ${getTeacherFullName(newTeacherName)}`, 'success');
        }

        function autoPickRecommendedReplacement() {
            if (!activeReplacementContext || !activeReplacementContext.topCandidate) {
                showToast('Tidak ada kandidat pengganti yang tersedia', 'error');
                return;
            }
            selectReplacementTeacher(activeReplacementContext.topCandidate);
        }


        // --- TEACHER DATABASE, PREFIX (SAPAAN), AVATAR & WEIGHT MANAGEMENT ---
        function renderTeacherDatabase() {
            const tbody = document.getElementById('teacher-db-tbody');
            const query = (document.getElementById('search-teacher-input')?.value || '').toLowerCase().trim();
            document.getElementById('teacher-count-badge').textContent = teachers.length;

            const filtered = teachers.filter(t =>
                t.name.toLowerCase().includes(query) ||
                (t.prefix || '').toLowerCase().includes(query)
            );

            if (filtered.length === 0) {
                tbody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-slate-400 text-sm">Nama pengajar tidak ditemukan.</td></tr>`;
                return;
            }

            tbody.innerHTML = filtered.map(t => {
                return `
                    <tr class="hover:bg-slate-50/90 transition">
                        <td class="py-3 px-3">
                            <div class="flex items-center gap-2.5">
                                <!-- Mini Cartoon Avatar Preview Button -->
                                <button onclick="openAvatarModal('${t.id}')" class="relative group shrink-0" title="Klik untuk Upload Foto / Edit Kartun Poster">
                                    <canvas id="mini-avatar-${t.id}" width="88" height="88" class="w-11 h-11 rounded-full border-2 border-purple-400 shadow-xs"></canvas>
                                    <span class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-purple-600 text-white text-[10px] flex items-center justify-center shadow">
                                        <i class="fa-solid fa-camera"></i>
                                    </span>
                                </button>
                                <div class="space-y-1">
                                    <div class="flex items-center gap-1.5">
                                        <input type="text" value="${(t.prefix || '').replace(/"/g, '&quot;')}" list="prefix-options" onchange="updateTeacherPrefix('${t.id}', this.value)" placeholder="Sapaan" class="w-16 px-2 py-0.5 rounded-lg border border-slate-300 text-xs font-bold text-emerald-800 bg-emerald-50/50 focus:outline-none focus:ring-1 focus:ring-emerald-500" title="Ubah Sapaan (Bapak / Cak / Mas / Ust.)">
                                        <span class="font-bold text-slate-800 text-sm">${t.name}</span>
                                    </div>
                                    <button onclick="openAvatarModal('${t.id}')" class="text-[11px] text-purple-700 hover:underline font-semibold flex items-center gap-1">
                                        <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
                                        <span>${t.photoDataUrl ? 'Ganti Foto' : 'Upload Foto'}</span>
                                    </button>
                                    <div class="flex items-center gap-1 mt-1">
                                        <i class="fa-brands fa-whatsapp text-green-600 text-xs"></i>
                                        <input type="tel" value="${(t.phone || '').replace(/"/g, '&quot;')}" onchange="updateTeacherPhone('${t.id}', this.value)" placeholder="No. WA (08xx)" class="w-32 px-2 py-0.5 rounded-md border border-slate-300 text-[11px] focus:outline-none focus:ring-1 focus:ring-green-400">
                                    </div>
                                </div>
                            </div>
                        </td>

                        <!-- Bobot per materi (urutan sama dengan kolom jadwal; materi tersembunyi diredupkan) -->
                        ${materiCfg.order.map(k => `
                        <td class="py-3 px-2 text-center ${isMateriActive(k) ? '' : 'opacity-40'}">
                            ${renderSubjectWeightControl(t.id, k, t[k])}
                        </td>`).join('')}

                        <!-- Delete Action -->
                        <td class="py-3 px-2 text-center">
                            <button onclick="deleteTeacher('${t.id}')" class="w-8 h-8 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 inline-flex items-center justify-center transition" title="Hapus Pengajar">
                                <i class="fa-solid fa-trash-can text-xs"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            // Render all mini avatar canvases
            requestAnimationFrame(() => {
                filtered.forEach(t => {
                    const c = document.getElementById(`mini-avatar-${t.id}`);
                    if (c) {
                        const ctx = c.getContext('2d');
                        drawCartoonTeacherOnCanvas(ctx, 44, 44, 42, t, '#c084fc');
                    }
                });
            });
        }

        function updateTeacherPhone(teacherId, value) {
            const tc = teachers.find(item => item.id === teacherId);
            if (!tc) return;
            tc.phone = value.trim();
            saveTeachersToStorage(false);
            renderScheduleTable();
            showToast(tc.phone ? 'Nomor WA disimpan' : 'Nomor WA dihapus', 'info');
        }

        function updateTeacherPrefix(teacherId, newPrefix) {
            const t = teachers.find(item => item.id === teacherId);
            if (!t) return;
            t.prefix = newPrefix.trim();
            saveTeachersToStorage(true);
            renderScheduleTable();
            renderWorkloadSummary();
        }

        function renderSubjectWeightControl(teacherId, subjectKey, currentWeight) {
            const isActive = currentWeight > 0;
            return `
                <div class="inline-flex items-center gap-1.5 px-2 py-1 rounded-xl border ${isActive ? (currentWeight >= 3 ? 'bg-amber-50 border-amber-300' : 'bg-emerald-50/70 border-emerald-200') : 'bg-slate-100 border-slate-200 opacity-60'}">
                    <input type="checkbox" ${isActive ? 'checked' : ''} onchange="toggleTeacherSubject('${teacherId}', '${subjectKey}', this.checked)" class="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer" title="Aktifkan/Nonaktifkan Materi">
                    ${isActive ? `
                        <select onchange="updateTeacherWeight('${teacherId}', '${subjectKey}', this.value)" class="text-xs font-bold bg-transparent text-slate-800 focus:outline-none cursor-pointer">
                            <option value="1" ${currentWeight === 1 ? 'selected' : ''}>1x</option>
                            <option value="2" ${currentWeight === 2 ? 'selected' : ''}>2x</option>
                            <option value="3" ${currentWeight === 3 ? 'selected' : ''}>3x (3:1)</option>
                            <option value="4" ${currentWeight === 4 ? 'selected' : ''}>4x</option>
                            <option value="5" ${currentWeight === 5 ? 'selected' : ''}>5x</option>
                        </select>
                    ` : '<span class="text-[11px] text-slate-400 font-medium">Off</span>'}
                </div>
            `;
        }

        function toggleTeacherSubject(teacherId, subjectKey, isChecked) {
            const t = teachers.find(item => item.id === teacherId);
            if (!t) return;
            t[subjectKey] = isChecked ? 1 : 0;
            saveTeachersToStorage(true);
            renderTeacherDatabase();
        }

        function updateTeacherWeight(teacherId, subjectKey, newWeight) {
            const t = teachers.find(item => item.id === teacherId);
            if (!t) return;
            t[subjectKey] = parseInt(newWeight, 10) || 1;
            saveTeachersToStorage(true);
            renderTeacherDatabase();
            renderScheduleTable();
            renderWorkloadSummary();
        }

        function handleAddTeacher(event) {
            event.preventDefault();
            const prefixInput = document.getElementById('new-teacher-prefix');
            const nameInput = document.getElementById('new-teacher-name');
            const prefix = (prefixInput.value || '').trim();
            const name = (nameInput.value || '').trim();

            if (!name) {
                showToast('Nama pengajar tidak boleh kosong', 'error');
                return;
            }
            if (teachers.some(t => t.name.toLowerCase() === name.toLowerCase())) {
                showToast('Nama pengajar tersebut sudah ada di database', 'error');
                return;
            }

            const haditsChecked = document.getElementById('new-subj-hadits').checked;
            const quranChecked = document.getElementById('new-subj-quran').checked;
            const nasehatChecked = document.getElementById('new-subj-nasehat').checked;

            if (!haditsChecked && !quranChecked && !nasehatChecked) {
                showToast('Pilih minimal 1 materi yang dipegang', 'error');
                return;
            }

            const newTeacher = {
                id: 't_' + Date.now(),
                prefix: prefix,
                name: name,
                hadits: haditsChecked ? parseInt(document.getElementById('new-weight-hadits').value, 10) : 0,
                quran: quranChecked ? parseInt(document.getElementById('new-weight-quran').value, 10) : 0,
                nasehat: nasehatChecked ? parseInt(document.getElementById('new-weight-nasehat').value, 10) : 0,
                phone: (document.getElementById('new-teacher-phone')?.value || '').trim(),
                avatarMode: 'vector',
                traits: {
                    beard: 'goatee',
                    glasses: 'none',
                    peci: 'white',
                    skin: '#fcd5b5',
                    smile: 'big',
                    face: 'oval',
                    overlayKoko: true,
                    overlayPeci: false,
                    zoom: 108
                }
            };

            teachers.push(newTeacher);
            saveTeachersToStorage(false);
            nameInput.value = '';
            const phoneInput = document.getElementById('new-teacher-phone');
            if (phoneInput) phoneInput.value = '';
            renderTeacherDatabase();
            showToast(`${getTeacherFullName(name)} berhasil ditambahkan!`, 'success');
        }

        function deleteTeacher(teacherId) {
            const idx = teachers.findIndex(t => t.id === teacherId);
            if (idx === -1) return;
            const removed = teachers[idx];
            teachers.splice(idx, 1);
            saveTeachersToStorage(false);
            renderTeacherDatabase();
            showToast(`Pengajar ${getTeacherFullName(removed.name)} dihapus`, 'info');
        }

        function openResetConfirmModal() {
            const modal = document.getElementById('reset-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeResetConfirmModal() {
            const modal = document.getElementById('reset-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function confirmResetDefaultData() {
            teachers = JSON.parse(JSON.stringify(DEFAULT_TEACHERS));
            schedulesByMonth = {};
            events = [];
            invalidateEff();
            pushEvents();
            saveTeachersToStorage(false);
            saveSchedulesToStorage(false);
            closeResetConfirmModal();
            generateMonthlySchedule(true);
            showToast('Database pengajar & jadwal berhasil di-reset ke awal!', 'success');
        }

        // --- DOCUMENT & POSTER CONFIG + CUSTOM ASSETS (LOGO & 3 SUBJECT ICONS) ---
        async function handleAssetUpload(event, assetKey) {
            const file = event.target.files?.[0];
            if (!file) return;
            try {
                const dataUrl = await resizeImageFilePNG(file, 320, 320);
                customAssets[assetKey] = dataUrl;
                pushAssets();

                const img = new Image();
                img.onload = () => {
                    customAssetImages[assetKey] = img;
                    updateAssetPreviewsUI();
                    if (!document.getElementById('poster-modal').classList.contains('hidden')) {
                        renderPosterCanvas();
                    }
                    const labels = { logo: 'Logo Organisasi', hadits: 'Ikon Hadist', quran: 'Ikon Al Qur\'an', nasehat: 'Ikon Nasehat', tanggal: 'Ikon Waktu (Tanggal)', lokasi: 'Ikon Lokasi', jam: 'Ikon Jam' };
                    showToast(`${labels[assetKey]} berhasil diunggah & diterapkan!`, 'success');
                };
                img.src = dataUrl;
            } catch (err) {
                console.error(err);
                showToast('Gagal mengunggah gambar aset', 'error');
            }
        }

        function resetSingleAsset(assetKey) {
            customAssets[assetKey] = null;
            customAssetImages[assetKey] = null;
            pushAssets();
            updateAssetPreviewsUI();
            if (!document.getElementById('poster-modal').classList.contains('hidden')) {
                renderPosterCanvas();
            }
            showToast('Aset dikembalikan ke ilustrasi bawaan', 'info');
        }

        function resetAllCustomAssets() {
            customAssets = emptyAssets();
            customAssetImages = emptyAssets();
            pushAssets();
            updateAssetPreviewsUI();
            if (!document.getElementById('poster-modal').classList.contains('hidden')) {
                renderPosterCanvas();
            }
            showToast('Semua logo & ikon dikembalikan ke bawaan', 'info');
        }

        function updateAssetPreviewsUI() {
            ASSET_KEYS.forEach(key => {
                const dataUrl = customAssets[key];
                const sImg = document.getElementById(`settings-preview-${key}`);
                const sIcon = document.getElementById(`settings-icon-${key}`);
                if (sImg && sIcon) {
                    if (dataUrl) {
                        sImg.src = dataUrl;
                        sImg.classList.remove('hidden');
                        sIcon.classList.add('hidden');
                    } else {
                        sImg.classList.add('hidden');
                        sIcon.classList.remove('hidden');
                    }
                }

                const mImg = document.getElementById(`modal-asset-preview-${key}`);
                const mIcon = document.getElementById(`modal-asset-icon-${key}`);
                if (mImg && mIcon) {
                    if (dataUrl) {
                        mImg.src = dataUrl;
                        mImg.classList.remove('hidden');
                        mIcon.classList.add('hidden');
                    } else {
                        mImg.classList.add('hidden');
                        mIcon.classList.remove('hidden');
                    }
                }
            });
        }

        function resizeImageFilePNG(file, maxW, maxH) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = e => {
                    const img = new Image();
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        const scale = Math.min(maxW / img.width, maxH / img.height, 1);
                        canvas.width = Math.round(img.width * scale);
                        canvas.height = Math.round(img.height * scale);
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                        resolve(canvas.toDataURL('image/png'));
                    };
                    img.onerror = reject;
                    img.src = e.target.result;
                };
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }

        function loadDocConfig() {
            try {
                const raw = serverData.configRaw;
                if (!raw) return;
                const cfg = JSON.parse(raw);
                if (cfg.title) document.getElementById('cfg-title').value = cfg.title;
                if (cfg.subtitle) document.getElementById('cfg-subtitle').value = cfg.subtitle;
                if (cfg.pjp) document.getElementById('cfg-pjp').value = cfg.pjp;
                if (cfg.notes) document.getElementById('cfg-notes').value = cfg.notes;
                if (cfg.posterTopTitle) document.getElementById('cfg-poster-top-title').value = cfg.posterTopTitle;
                if (cfg.posterGroupName) document.getElementById('cfg-poster-group-name').value = cfg.posterGroupName;
                if (cfg.locMonday) document.getElementById('cfg-loc-monday').value = cfg.locMonday;
                if (cfg.locWednesday) document.getElementById('cfg-loc-wednesday').value = cfg.locWednesday;
                if (cfg.timeTotal) document.getElementById('cfg-time-total').value = cfg.timeTotal;
                // Konfigurasi lama (tanpa "materi"): jam per materi lama dipindah ke jam per kolom.
                materiCfg = normalizeMateri(cfg.materi || { times: [cfg.timeHadits, cfg.timeQuran, cfg.timeNasehat] });
                applyDocConfigToView();
            } catch (e) {
                console.error(e);
            }
        }

        function saveDocConfig() {
            const cfg = {
                title: document.getElementById('cfg-title').value,
                subtitle: document.getElementById('cfg-subtitle').value,
                pjp: document.getElementById('cfg-pjp').value,
                notes: document.getElementById('cfg-notes').value,
                posterTopTitle: document.getElementById('cfg-poster-top-title').value,
                posterGroupName: document.getElementById('cfg-poster-group-name').value,
                locMonday: document.getElementById('cfg-loc-monday').value,
                locWednesday: document.getElementById('cfg-loc-wednesday').value,
                timeTotal: document.getElementById('cfg-time-total').value,
                materi: materiCfg
            };
            pushConfig(JSON.stringify(cfg));
            applyDocConfigToView();
        }

        function applyDocConfigToView() {
            document.getElementById('doc-title-display').textContent = document.getElementById('cfg-title').value;
            document.getElementById('doc-subtitle-display').textContent = document.getElementById('cfg-subtitle').value;
            document.getElementById('doc-pjp-name').textContent = document.getElementById('cfg-pjp').value;
            document.getElementById('doc-notes-display').innerHTML = document.getElementById('cfg-notes').value.replace(/\n/g, '<br>');
        }

        function togglePrintRecap() {
            const checked = document.getElementById('toggle-print-recap').checked;
            const sec = document.getElementById('workload-recap-section');
            if (checked) {
                sec.classList.remove('no-print');
            } else {
                sec.classList.add('no-print');
            }
        }

        function printSchedulePDF() {
            switchTab('schedule');
            setTimeout(() => {
                window.print();
            }, 150);
        }

        function downloadDirectPDF() {
            switchTab('schedule');
            const element = document.getElementById('printable-area');
            const fileName = `Jadwal_Pengajian_DANDONG_${MONTH_NAMES[activeMonth]}_${activeYear}.pdf`;

            showToast('Menyiapkan file PDF...', 'info');

            const noPrintEls = element.querySelectorAll('.no-print');
            noPrintEls.forEach(el => el.style.display = 'none');

            const opt = {
                margin: [8, 8, 8, 8],
                filename: fileName,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }
            };

            html2pdf().set(opt).from(element).save().then(() => {
                noPrintEls.forEach(el => el.style.display = '');
                showToast('File PDF berhasil diunduh!', 'success');
            }).catch(() => {
                noPrintEls.forEach(el => el.style.display = '');
                window.print();
            });
        }


        // --- MATERI: editor di pengaturan + penerapan label ke seluruh tampilan ---
        function renderMateriEditor() {
            const box = document.getElementById('materi-editor');
            if (!box) return;
            const vm = visibleMateri();
            const last = materiCfg.order.length - 1;
            box.innerHTML = materiCfg.order.map((key, i) => {
                const active = isMateriActive(key);
                return `
                <div class="flex items-center gap-2 p-2 rounded-xl border border-slate-200 ${active ? 'bg-white' : 'bg-slate-50 opacity-70'}">
                    <div class="flex flex-col gap-0.5">
                        <button type="button" onclick="moveMateri('${key}', -1)" ${i === 0 ? 'disabled' : ''} class="w-6 h-5 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] disabled:opacity-30" title="Naik"><i class="fa-solid fa-chevron-up"></i></button>
                        <button type="button" onclick="moveMateri('${key}', 1)" ${i === last ? 'disabled' : ''} class="w-6 h-5 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] disabled:opacity-30" title="Turun"><i class="fa-solid fa-chevron-down"></i></button>
                    </div>
                    <label class="inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                        <input type="checkbox" ${active ? 'checked' : ''} onchange="toggleMateriActive('${key}', this.checked)" class="w-4 h-4 rounded text-emerald-600">
                        <span class="text-[11px] font-semibold text-slate-600 w-14">${active ? 'Tampil' : 'Sembunyi'}</span>
                    </label>
                    <i class="fa-solid ${MATERI_ICON[key].fa} text-slate-400"></i>
                    <input type="text" value="${eventEsc(materiCfg.names[key])}" oninput="setMateriName('${key}', this.value)" class="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-slate-300 text-sm" aria-label="Nama materi">
                </div>`;
            }).join('');
            const tbox = document.getElementById('materi-times');
            if (tbox) {
                tbox.innerHTML = [0, 1, 2].map(pos => {
                    const used = pos < vm.length;
                    const v = vm[pos];
                    return `
                    <div class="${used ? '' : 'opacity-40'}">
                        <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Jam kolom ${pos + 1}${v ? ' · ' + eventEsc(v.name) : ''}</label>
                        <input type="text" value="${eventEsc(materiCfg.times[pos])}" ${used ? '' : 'disabled'} oninput="setMateriTime(${pos}, this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">
                    </div>`;
                }).join('');
            }
        }

        // Menerapkan nama/urutan/jam materi ke semua bagian halaman yang bersifat statis.
        function applyMateriLabels(skipEditor) {
            const vm = visibleMateri();
            if (!skipEditor) renderMateriEditor();

            const head = document.getElementById('schedule-thead-row');
            if (head) {
                head.innerHTML = `
                    <th class="py-3.5 px-3 rounded-tl-xl font-bold w-10 text-center border border-emerald-800">No</th>
                    <th class="py-3.5 px-3 font-bold w-56 border border-emerald-800">Hari, Tanggal & Lokasi</th>
                    ${vm.map(m => `
                    <th class="py-3.5 px-3 font-bold border border-emerald-800">
                        <div class="flex flex-col">
                            <span class="flex items-center gap-1.5"><i class="fa-solid ${MATERI_ICON[m.key].fa} ${MATERI_ICON[m.key].color} no-print"></i> ${m.pos + 1}. ${eventEsc(m.name)}</span>
                            <span class="text-[10px] text-emerald-200 font-normal">${eventEsc(m.time)} WIB</span>
                        </div>
                    </th>`).join('')}
                    <th class="py-3.5 px-3 rounded-tr-xl font-bold w-36 text-center no-print border border-emerald-800">Poster & Aksi</th>`;
            }

            const legend = document.getElementById('materi-legend');
            if (legend) legend.innerHTML = vm.map(m => `<span><b>${m.pos + 1}. ${eventEsc(m.name)}</b> (${eventEsc(m.time)})</span>`).join('');

            const thead = document.getElementById('teacher-head-row');
            if (thead) {
                thead.innerHTML = `
                    <th class="py-3 px-3 rounded-tl-xl">Avatar & Sapaan Nama</th>
                    ${materiCfg.order.map(k => `<th class="py-3 px-2 text-center ${isMateriActive(k) ? '' : 'opacity-40'}" title="${isMateriActive(k) ? '' : 'Materi disembunyikan'}">${eventEsc(materiName(k))}</th>`).join('')}
                    <th class="py-3 px-2 rounded-tr-xl text-center w-14">Hapus</th>`;
            }

            const form = document.getElementById('new-subj-container');
            materiCfg.order.forEach((k, i) => {
                const blk = document.querySelector(`[data-materi="${k}"]`);
                if (form && blk) form.appendChild(blk);
                const lab = document.querySelector(`[data-materi-label="${k}"]`);
                if (lab) lab.textContent = `${i + 1}. ${materiName(k)}` + (isMateriActive(k) ? '' : ' (disembunyikan)');
                const a = document.getElementById('asset-label-' + k);
                if (a) a.textContent = `Ikon ${materiName(k)}`;
                const b = document.getElementById('modal-asset-label-' + k);
                if (b) b.textContent = `Ikon ${materiName(k)}`;
            });

            const rowsBox = document.getElementById('poster-rows');
            if (rowsBox) {
                materiCfg.order.forEach(k => {
                    const row = document.getElementById('poster-row-' + k);
                    if (!row) return;
                    rowsBox.appendChild(row);
                    row.classList.toggle('hidden', !isMateriActive(k));
                    const lab = document.getElementById('poster-label-' + k);
                    if (lab) lab.textContent = materiName(k);
                });
                vm.forEach(m => { const n = document.getElementById('poster-num-' + m.key); if (n) n.textContent = m.pos + 1; });
            }
        }

        function syncTotalTime() {
            const t = materiTotalTime();
            const el = document.getElementById('cfg-time-total');
            if (t && el) el.value = t;
        }

        function onMateriChanged(keepEditor) {
            syncTotalTime();
            applyMateriLabels(keepEditor);
            saveDocConfig();
            renderAll();
        }

        function moveMateri(key, dir) {
            const o = materiCfg.order;
            const i = o.indexOf(key);
            const j = i + dir;
            if (i < 0 || j < 0 || j >= o.length) return;
            [o[i], o[j]] = [o[j], o[i]];
            onMateriChanged();
        }

        function toggleMateriActive(key, on) {
            if (!on && visibleMateri().length <= 1) {
                showToast('Minimal 1 materi harus tampil', 'error');
                renderMateriEditor();
                return;
            }
            materiCfg.active[key] = !!on;
            if (on) fillMissingMateri();
            onMateriChanged();
        }

        function setMateriName(key, value) {
            materiCfg.names[key] = String(value).trim() || MATERI_DEFAULT.names[key];
            onMateriChanged(true);
        }

        function setMateriTime(pos, value) {
            materiCfg.times[pos] = value;
            onMateriChanged(true);
        }

        // --- CADANGAN DATA (unduh JSON) ---
        function downloadBackup() {
            let config = null;
            try { config = serverData.configRaw ? JSON.parse(serverData.configRaw) : null; } catch (e) { /* abaikan */ }
            const data = {
                app: 'PJP Manager', dibuat: new Date().toISOString(),
                teachers: liteTeachers(), schedules: schedulesByMonth, events: events,
                config: config, waTemplate: waSettings.template, eventTemplate: waSettings.eventTemplate
            };
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'cadangan-pjp-' + new Date().toISOString().slice(0, 10) + '.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1500);
            showToast('Cadangan data diunduh', 'success');
        }

        // =====================================================================
        // REKAP PEMBAGIAN TUGAS (rentang bulan): layar, cetak, CSV
        // =====================================================================
        let lastRekap = null;
        let rekapOpened = false;

        const REKAP_CSS = `
            .rk-wrap{overflow-x:auto}
            table.rk{border-collapse:collapse;width:100%;font-size:13px;font-family:Inter,Arial,sans-serif;color:#0f172a}
            table.rk th,table.rk td{border:1px solid #cbd5e1;padding:6px 10px;text-align:center}
            table.rk th{background:#065f46;color:#fff;font-weight:700}
            table.rk .nm{text-align:left}
            table.rk tr.zero td{color:#94a3b8}
            table.rk tr.tot td{background:#ecfdf5;font-weight:700}
            .rk-title{font-size:15px;font-weight:700;margin:18px 0 8px;color:#0f172a;font-family:Inter,Arial,sans-serif}
            .rk-title:first-child{margin-top:0}
            .rk-note{font-size:12px;color:#92400e;margin-top:6px;font-family:Inter,Arial,sans-serif}`;

        function initRekapControls() {
            const months = MONTH_NAMES.map((n, i) => `<option value="${i}">${n}</option>`).join('');
            let years = '';
            for (let y = 2025; y <= 2029; y++) years += `<option value="${y}">${y}</option>`;
            ['rekap-from-month', 'rekap-to-month'].forEach(id => { const el = document.getElementById(id); if (el && !el.options.length) el.innerHTML = months; });
            ['rekap-from-year', 'rekap-to-year'].forEach(id => { const el = document.getElementById(id); if (el && !el.options.length) el.innerHTML = years; });
        }

        function openRekapTab() {
            initRekapControls();
            if (!rekapOpened) {
                rekapOpened = true;
                document.getElementById('rekap-from-month').value = activeMonth;
                document.getElementById('rekap-to-month').value = activeMonth;
                document.getElementById('rekap-from-year').value = activeYear;
                document.getElementById('rekap-to-year').value = activeYear;
            }
            renderRekap();
        }

        // Nama pemateri acara dicocokkan ke database tanpa sapaan (Bapak/Ust/Mas/Cak/...).
        function normPerson(s) {
            return String(s || '').toLowerCase().replace(/[.,]/g, ' ')
                .replace(/\b(bapak|pak|ustadzah|ustadz|ust|mas|cak|kang|abah|kyai|kiai|bu|ibu)\b/g, ' ')
                .replace(/\s+/g, ' ').trim();
        }
        function findTeacherByPerson(text) {
            const n = normPerson(text);
            return n ? (teachers.find(t => normPerson(t.name) === n) || null) : null;
        }
        function splitPemateri(text) {
            return String(text || '').split(/\s*(?:,|&|;|\/|\bdan\b)\s*/i).map(s => s.trim()).filter(Boolean);
        }

        function computeRekap(fromY, fromM, toY, toM) {
            const fromIdx = fromY * 12 + fromM, toIdx = toY * 12 + toM;
            const months = [];
            for (let i = fromIdx; i <= toIdx; i++) months.push({ y: Math.floor(i / 12), m: i % 12, key: getPeriodKey(Math.floor(i / 12), i % 12) });
            const vis = visibleMateri();
            const st = {};
            teachers.forEach(t => { st[t.name] = { materi: Object.fromEntries(vis.map(v => [v.key, 0])), acara: 0, total: 0, bulan: {} }; });
            let unassigned = 0;
            const monthIdx = iso => { const p = iso.split('-').map(Number); return p[0] * 12 + (p[1] - 1); };

            getAllEffectiveRows().forEach(r => {
                const idx = monthIdx(r.isoDate);
                if (idx < fromIdx || idx > toIdx) return;
                const mk = r.isoDate.slice(0, 7);
                if (r.tipe === 'acara') {
                    (r.materi || []).forEach(it => splitPemateri(it.pemateri).forEach(p => {
                        const t = findTeacherByPerson(p);
                        if (!t) return;                                  // tamu di luar database tidak dihitung
                        const s = st[t.name];
                        s.acara++; s.total++; s.bulan[mk] = (s.bulan[mk] || 0) + 1;
                    }));
                    return;
                }
                vis.forEach(v => {                                       // materi yang disembunyikan tidak dihitung
                    const s = st[r[v.key]];
                    if (!s) { unassigned++; return; }
                    s.materi[v.key]++; s.total++; s.bulan[mk] = (s.bulan[mk] || 0) + 1;
                });
            });
            const missing = months.filter(m => !(schedulesByMonth[m.key] || []).length);
            return { months, vis, st, unassigned, missing, fromIdx, toIdx };
        }

        function rekapLabel(d) {
            const f = d.months[0], t = d.months[d.months.length - 1];
            const lb = m => `${MONTH_NAMES[m.m]} ${m.y}`;
            return d.months.length === 1 ? lb(f) : `${lb(f)} – ${lb(t)}`;
        }

        function rekapSortedRows(d) {
            return teachers.map(t => ({ t, s: d.st[t.name] }))
                .sort((a, b) => b.s.total - a.s.total || a.t.name.localeCompare(b.t.name));
        }

        function rekapTablesHtml(d) {
            const rows = rekapSortedRows(d);
            const monthCols = d.months.map(m => `${MONTH_NAMES[m.m].slice(0, 3)} ${m.y}`);
            const sum = (fn) => rows.reduce((a, r) => a + fn(r.s), 0);
            const cell = n => n ? n : '-';
            const t1 = `
                <div class="rk-title">Total per pengajar · ${eventEsc(rekapLabel(d))}</div>
                <div class="rk-wrap"><table class="rk">
                    <thead><tr><th class="nm">Pengajar</th>${d.vis.map(v => `<th>${eventEsc(v.name)}</th>`).join('')}<th>Acara</th><th>Total</th></tr></thead>
                    <tbody>
                        ${rows.map(({ t, s }) => `<tr class="${s.total ? '' : 'zero'}"><td class="nm">${eventEsc(getTeacherFullName(t.name))}</td>${d.vis.map(v => `<td>${cell(s.materi[v.key])}</td>`).join('')}<td>${cell(s.acara)}</td><td><b>${cell(s.total)}</b></td></tr>`).join('')}
                        <tr class="tot"><td class="nm">Total</td>${d.vis.map(v => `<td>${sum(s => s.materi[v.key])}</td>`).join('')}<td>${sum(s => s.acara)}</td><td>${sum(s => s.total)}</td></tr>
                    </tbody>
                </table></div>
                ${d.unassigned ? `<div class="rk-note">Belum ada pengajar untuk ${d.unassigned} tugas.</div>` : ''}
                ${d.missing.length ? `<div class="rk-note">Belum ada jadwal untuk: ${d.missing.map(m => eventEsc(MONTH_NAMES[m.m] + ' ' + m.y)).join(', ')}.</div>` : ''}`;
            const t2 = `
                <div class="rk-title">Tugas per bulan</div>
                <div class="rk-wrap"><table class="rk">
                    <thead><tr><th class="nm">Pengajar</th>${monthCols.map(c => `<th>${eventEsc(c)}</th>`).join('')}<th>Total</th></tr></thead>
                    <tbody>
                        ${rows.map(({ t, s }) => `<tr class="${s.total ? '' : 'zero'}"><td class="nm">${eventEsc(getTeacherFullName(t.name))}</td>${d.months.map(m => `<td>${cell(s.bulan[m.key] || 0)}</td>`).join('')}<td><b>${cell(s.total)}</b></td></tr>`).join('')}
                        <tr class="tot"><td class="nm">Total</td>${d.months.map(m => `<td>${sum(s => s.bulan[m.key] || 0)}</td>`).join('')}<td>${sum(s => s.total)}</td></tr>
                    </tbody>
                </table></div>`;
            return t1 + t2;
        }

        function renderRekap() {
            const fy = +document.getElementById('rekap-from-year').value, fm = +document.getElementById('rekap-from-month').value;
            const ty = +document.getElementById('rekap-to-year').value, tm = +document.getElementById('rekap-to-month').value;
            const a = fy * 12 + fm, b = ty * 12 + tm;
            if (a > b) { showToast('Bulan "Dari" harus sebelum atau sama dengan "Sampai"', 'error'); return; }
            if (b - a > 35) { showToast('Rentang maksimal 36 bulan', 'error'); return; }
            lastRekap = computeRekap(fy, fm, ty, tm);
            document.getElementById('rekap-result').innerHTML = `<style>${REKAP_CSS}</style>` + rekapTablesHtml(lastRekap);
        }

        function printRekap() {
            if (!lastRekap) renderRekap();
            if (!lastRekap) return;
            const w = window.open('', '_blank');
            if (!w) { showToast('Pop-up diblokir browser. Izinkan pop-up untuk situs ini.', 'error'); return; }
            const now = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
            w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Rekap Pembagian Tugas</title>
                <style>@page{size:A4 landscape;margin:10mm} body{font-family:Inter,Arial,sans-serif;margin:16px;color:#0f172a}
                h1{font-size:18px;margin:0 0 2px} .sub{margin:0 0 14px;color:#475569;font-size:12px}
                *{-webkit-print-color-adjust:exact;print-color-adjust:exact} ${REKAP_CSS}</style></head>
                <body><h1>Rekap Pembagian Tugas Pengajar</h1><p class="sub">${eventEsc(rekapLabel(lastRekap))} · dicetak ${eventEsc(now)}</p>
                ${rekapTablesHtml(lastRekap)}</body></html>`);
            w.document.close();
            w.focus();
            setTimeout(() => w.print(), 400);
        }

        function csvCell(v) {
            const s = String(v == null ? '' : v);
            return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
        }

        function rekapCsvText(d) {
            const rows = rekapSortedRows(d);
            const L = [];
            L.push(['Rekap Pembagian Tugas Pengajar', rekapLabel(d)].map(csvCell).join(';'));
            L.push('');
            L.push(['Pengajar', ...d.vis.map(v => v.name), 'Acara', 'Total'].map(csvCell).join(';'));
            rows.forEach(({ t, s }) => L.push([getTeacherFullName(t.name), ...d.vis.map(v => s.materi[v.key]), s.acara, s.total].map(csvCell).join(';')));
            L.push(['Total', ...d.vis.map(v => rows.reduce((a, r) => a + r.s.materi[v.key], 0)), rows.reduce((a, r) => a + r.s.acara, 0), rows.reduce((a, r) => a + r.s.total, 0)].map(csvCell).join(';'));
            L.push('');
            L.push(['Pengajar', ...d.months.map(m => `${MONTH_NAMES[m.m].slice(0, 3)} ${m.y}`), 'Total'].map(csvCell).join(';'));
            rows.forEach(({ t, s }) => L.push([getTeacherFullName(t.name), ...d.months.map(m => s.bulan[m.key] || 0), s.total].map(csvCell).join(';')));
            L.push(['Total', ...d.months.map(m => rows.reduce((a, r) => a + (r.s.bulan[m.key] || 0), 0)), rows.reduce((a, r) => a + r.s.total, 0)].map(csvCell).join(';'));
            return '\ufeff' + L.join('\r\n');
        }

        function downloadRekapCsv() {
            if (!lastRekap) renderRekap();
            if (!lastRekap) return;
            const f = lastRekap.months[0], t = lastRekap.months[lastRekap.months.length - 1];
            const p = m => `${m.y}-${String(m.m + 1).padStart(2, '0')}`;
            const blob = new Blob([rekapCsvText(lastRekap)], { type: 'text/csv;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `rekap-tugas-${p(f)}${p(f) === p(t) ? '' : '_sd_' + p(t)}.csv`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1500);
            showToast('CSV diunduh', 'success');
        }

        // --- PENGATURAN GRUP WA ---
        async function saveGroupIdFromUI() {
            const v = document.getElementById('wa-group-id-input').value.trim();
            try {
                await gs('saveGroupId', v);
                serverData.groupId = v;
                showToast(v ? 'ID grup tersimpan' : 'ID grup dihapus', 'success');
            } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
        }

        async function findWaGroups(doFetch) {
            const box = document.getElementById('wa-group-list');
            box.innerHTML = '<p class="text-xs text-slate-500">Mencari grup...</p>';
            try {
                const r = await gs('listWaGroups', !!doFetch);
                if (r.ok) {
                    box.innerHTML = r.groups.map(g => `
                        <div class="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs">
                            <div class="min-w-0"><div class="font-semibold text-slate-800 truncate">${esc(g.name)}</div><div class="font-mono text-[10px] text-slate-500 truncate">${esc(g.id)}</div></div>
                            <button data-gid="${esc(g.id)}" onclick="useGroupId(this.dataset.gid)" class="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold shrink-0">Pakai</button>
                        </div>`).join('');
                } else if (r.needFetch) {
                    box.innerHTML = `<div class="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">Daftar grup belum pernah diperbarui di Fonnte. Perbarui sekali saja, jangan sering-sering karena bisa membuat nomor dibatasi WhatsApp.
                        <button onclick="findWaGroups(true)" class="ml-2 px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold">Perbarui Daftar Grup</button></div>`;
                } else {
                    box.innerHTML = `<p class="text-xs text-rose-700">${esc(r.info || 'Tidak ada grup ditemukan')}</p>`;
                }
            } catch (e) { box.innerHTML = `<p class="text-xs text-rose-700">Gagal: ${esc(e.message)}</p>`; }
        }

        function useGroupId(id) {
            document.getElementById('wa-group-id-input').value = id;
            saveGroupIdFromUI();
        }

        async function saveEventTemplateFromUI() {
            const v = document.getElementById('wa-event-template-input').value;
            if (!v.trim()) { showToast('Isi pesan tidak boleh kosong', 'error'); return; }
            try {
                await gs('saveEventTemplate', v);
                waSettings.eventTemplate = v;
                showToast('Isi pesan acara tersimpan', 'success');
            } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
        }

        async function resetEventTemplateFromUI() {
            try {
                await gs('saveEventTemplate', '');
                const d = await gs('getAppData');
                waSettings.eventTemplate = d.eventTemplate || '';
                document.getElementById('wa-event-template-input').value = waSettings.eventTemplate;
                showToast('Pesan acara dikembalikan ke bawaan', 'success');
            } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
        }

        async function sendGroupTestFromUI() {
            try {
                const r = await gs('sendGroupTest');
                showToast(r.ok ? 'Pesan tes terkirim ke grup' : 'Gagal: ' + r.info, r.ok ? 'success' : 'error');
            } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
        }

        // --- PANEL WHATSAPP (pengaturan) ---
        function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

        async function refreshWaPanel() {
            const tpl = document.getElementById('wa-template-input');
            if (tpl && document.activeElement !== tpl) tpl.value = waSettings.template || '';
            const gi = document.getElementById('wa-group-id-input');
            if (gi && document.activeElement !== gi) gi.value = serverData.groupId || '';
            const et = document.getElementById('wa-event-template-input');
            if (et && document.activeElement !== et) et.value = waSettings.eventTemplate || '';
            const tb = document.getElementById('wa-token-badge');
            if (tb) tb.textContent = serverData.fonnteTokenSet ? '✓ token tersimpan' : '(belum diisi)';
            const sc = serverData.waSched || { provider: 'fonnte', timeTeacher: '05:00', timeGroup: '05:00' };
            const setIf = (id, v) => { const el = document.getElementById(id); if (el && document.activeElement !== el) el.value = v; };
            setIf('wa-provider', sc.provider);
            setIf('wa-time-teacher', sc.timeTeacher);
            setIf('wa-time-group', sc.timeGroup);
            try { applyAutoWaState(await gs('getAutoWaStatus')); } catch (e) { /* abaikan */ }
            refreshWaLog();
        }

        // ---- tombol power WA otomatis ----
        function applyAutoWaState(st) {
            serverData.autoWa = !!st.active;
            serverData.autoWaLegacy = !!st.legacy;
            renderPowerButton();
        }

        function renderPowerButton() {
            const b = document.getElementById('wa-power-btn');
            const label = document.getElementById('wa-power-label');
            const known = typeof serverData.autoWa === 'boolean';
            const on = serverData.autoWa === true;
            if (b) {
                b.className = 'shrink-0 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow transition text-white ' +
                    (!known ? 'bg-slate-500' : on ? 'bg-green-500 hover:bg-green-600' : 'bg-red-600 hover:bg-red-700');
                b.title = !known ? 'Memeriksa status WA otomatis...' : (on ? 'WA otomatis MENYALA. Klik dua kali untuk mematikan.' : 'WA otomatis MATI. Klik dua kali untuk menyalakan.');
            }
            if (label) label.textContent = !known ? 'WA ...' : (on ? 'WA Nyala' : 'WA Mati');
            const badge = document.getElementById('wa-trigger-badge');
            if (badge) {
                badge.textContent = !known ? 'Memeriksa...' : (on ? 'Menyala' : 'Mati');
                badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold border ' +
                    (!known ? 'bg-slate-100 text-slate-500 border-slate-200' : on ? 'bg-green-100 text-green-700 border-green-300' : 'bg-red-100 text-red-700 border-red-300');
            }
            const note = document.getElementById('wa-legacy-note');
            if (note) note.classList.toggle('hidden', !(on && serverData.autoWaLegacy));
        }

        function togglePower(btn) {
            if (typeof serverData.autoWa !== 'boolean') return;
            const turnOn = !serverData.autoWa;
            armConfirm(btn, turnOn ? 'Klik lagi: NYALAKAN' : 'Klik lagi: MATIKAN', async () => {
                try {
                    const st = await gs('setAutoWa', turnOn);
                    applyAutoWaState(st);
                    showToast(st.active ? 'WA otomatis MENYALA' : 'WA otomatis MATI', st.active ? 'success' : 'info');
                } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
            });
        }

        async function saveWaSchedFromUI() {
            const sc = {
                provider: document.getElementById('wa-provider').value,
                timeTeacher: document.getElementById('wa-time-teacher').value,
                timeGroup: document.getElementById('wa-time-group').value
            };
            if (!sc.timeTeacher || !sc.timeGroup) { showToast('Isi kedua jam kirim', 'error'); return; }
            try {
                serverData.waSched = await gs('saveWaSched', JSON.stringify(sc));
                showToast(`Jam kirim tersimpan: pengajar ${sc.timeTeacher}, grup ${sc.timeGroup}`, 'success');
            } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
        }

        async function refreshWaLog() {
            try {
                const rows = await gs('getSendLog');
                const tb = document.getElementById('wa-log-tbody');
                if (!rows.length) { tb.innerHTML = '<tr><td colspan="5" class="px-2 py-3 text-center text-slate-400">Belum ada data</td></tr>'; return; }
                tb.innerHTML = rows.map(r => {
                    const color = r[5].startsWith('TERKIRIM') ? 'text-green-700' : (r[5] === 'GAGAL' ? 'text-rose-700' : 'text-amber-700');
                    return `<tr class="border-t border-slate-100"><td class="px-2 py-1.5">${esc(r[0])}</td><td class="px-2 py-1.5">${esc(r[2])}</td><td class="px-2 py-1.5">${esc(r[4])}</td><td class="px-2 py-1.5 font-bold ${color}">${esc(r[5])}</td><td class="px-2 py-1.5 text-slate-500">${esc(r[6])}</td></tr>`;
                }).join('');
            } catch (e) { showToast('Gagal memuat riwayat: ' + e.message, 'error'); }
        }

        async function saveFonnteToken() {
            const v = document.getElementById('wa-token-input').value.trim();
            if (!v) { showToast('Token masih kosong', 'error'); return; }
            try {
                await gs('saveSecret', 'FONNTE_TOKEN', v);
                serverData.fonnteTokenSet = true;
                document.getElementById('wa-token-input').value = '';
                refreshWaPanel();
                showToast('Token Fonnte tersimpan di server', 'success');
            } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
        }

        async function saveWaTemplate() {
            const v = document.getElementById('wa-template-input').value;
            if (!v.trim()) { showToast('Isi pesan tidak boleh kosong', 'error'); return; }
            try {
                await gs('saveWaTemplate', v);
                waSettings.template = v;
                showToast('Isi pesan tersimpan', 'success');
            } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
        }

        function resetWaTemplate() {
            document.getElementById('wa-template-input').value = [
                "Assalamu'alaikum {nama_lengkap},", '', 'Pengingat jadwal pengajian hari ini:',
                '📅 {hari}, {tanggal}', '🕕 {waktu}', '📍 {lokasi}', '📖 Materi: {materi}', '📝 Judul: {judul}',
                '', 'Mohon kesediaannya. Jazakumullahu khairan.'
            ].join('\n');
            showToast('Klik "Simpan Pesan" untuk menyimpan', 'info');
        }

        async function runWaToday() {
            showToast('Memproses pengiriman hari ini...', 'info');
            try {
                const r = await gs('runTodayNow');
                showToast(`Terkirim ${r.terkirim}, gagal ${r.gagal}, dilewati ${r.dilewati}`, r.gagal ? 'error' : 'success');
                refreshWaLog();
            } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
        }

        async function sendWaTest() {
            const ph = document.getElementById('wa-test-phone').value.trim();
            if (!ph) { showToast('Isi nomor tujuan tes', 'error'); return; }
            try {
                const r = await gs('sendTestMessage', ph);
                showToast(r.ok ? 'Pesan tes terkirim' : 'Gagal: ' + r.info, r.ok ? 'success' : 'error');
            } catch (e) { showToast('Gagal: ' + e.message, 'error'); }
        }

        // --- ACARA KHUSUS: baris tabel, modal, simpan/hapus ---
        function eventEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

        function renderEventRow(row, idx) {
            const materi = (row.materi || []).map(m => `
                <div class="text-xs text-rose-900"><span class="font-semibold">${eventEsc(m.judul) || '(materi)'}</span>${m.pemateri ? ' — ' + eventEsc(m.pemateri) : ''}${m.jam ? ` <span class="text-rose-600">(${eventEsc(m.jam)})</span>` : ''}</div>`).join('');
            const label = row.jenis === 'pengajian' ? 'Pengajian khusus' : 'Acara khusus';
            return `
                <tr class="bg-rose-50 hover:bg-rose-100/70 transition">
                    <td class="py-3 px-2.5 text-center font-bold text-rose-600 border border-rose-200">${idx + 1}</td>
                    <td class="py-3 px-3 border border-rose-200">
                        <div class="flex items-center gap-2">
                            <span class="px-2 py-0.5 rounded-md text-xs font-bold border bg-rose-100 text-rose-800 border-rose-300">${row.dayName}</span>
                            <span class="font-bold text-rose-900 text-sm">${row.formattedDate}</span>
                        </div>
                        <div class="mt-1.5 text-xs text-rose-800"><i class="fa-solid fa-location-dot mr-1.5 no-print"></i>${eventEsc(row.location) || '-'}</div>
                    </td>
                    <td colspan="${visibleMateri().length}" class="py-3 px-3 border border-rose-200">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-rose-600 text-white">${label}</span>
                            <span class="font-extrabold text-rose-900 text-sm">${eventEsc(row.nama)}</span>
                            ${row.jam ? `<span class="text-xs text-rose-700"><i class="fa-regular fa-clock mr-1"></i>${eventEsc(row.jam)}</span>` : ''}
                        </div>
                        <div class="mt-1.5 space-y-0.5">${materi}</div>
                    </td>
                    <td class="py-3 px-2.5 text-center no-print border border-rose-200">
                        <div class="flex flex-col items-center gap-1.5">
                            <button onclick="openEventModal('${row.isoDate}')" class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5">
                                <i class="fa-solid fa-pen"></i><span>Ubah</span>
                            </button>
                            <button onclick="armConfirm(this, 'Klik lagi untuk kirim', () => sendEventToGroupNow('${row.eventId}'))" class="px-3 py-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5" title="Kirim pesan acara ke grup WA">
                                <i class="fa-brands fa-whatsapp"></i><span>Kirim ke Grup</span>
                            </button>
                        </div>
                    </td>
                </tr>`;
        }

        let eventModalState = { id: null, confirmDelete: false };

        function genEventId() { return 'ev' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

        function eventMateriRowHtml(m) {
            return `
                <div class="ev-materi-row grid grid-cols-12 gap-1.5 items-center bg-slate-50 border border-slate-200 rounded-xl p-2">
                    <input type="text" data-f="judul" value="${eventEsc(m.judul)}" placeholder="Judul / nama materi" class="col-span-12 sm:col-span-5 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-rose-400">
                    <input type="text" data-f="jam" value="${eventEsc(m.jam)}" placeholder="19.00 - 19.30" class="col-span-5 sm:col-span-2 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-rose-400">
                    <input type="text" data-f="pemateri" list="ev-pemateri-list" value="${eventEsc(m.pemateri)}" placeholder="Pemateri" class="col-span-7 sm:col-span-3 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-rose-400">
                    <div class="col-span-12 sm:col-span-2 flex items-center justify-end gap-1">
                        <button onclick="moveEventMateriRow(this, -1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-500 hover:bg-slate-100 text-xs" title="Naik"><i class="fa-solid fa-arrow-up"></i></button>
                        <button onclick="moveEventMateriRow(this, 1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-500 hover:bg-slate-100 text-xs" title="Turun"><i class="fa-solid fa-arrow-down"></i></button>
                        <button onclick="this.closest('.ev-materi-row').remove()" class="w-7 h-7 rounded-lg bg-white border border-rose-200 text-rose-500 hover:bg-rose-50 text-xs" title="Hapus"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                </div>`;
        }

        function addEventMateriRow(m) {
            const holder = document.createElement('div');
            holder.innerHTML = eventMateriRowHtml(m && m.judul !== undefined ? m : { judul: '', jam: '', pemateri: '' }).trim();
            document.getElementById('ev-materi-list').appendChild(holder.firstChild);
        }

        function moveEventMateriRow(btn, dir) {
            const row = btn.closest('.ev-materi-row');
            if (dir < 0 && row.previousElementSibling) row.parentNode.insertBefore(row, row.previousElementSibling);
            if (dir > 0 && row.nextElementSibling) row.parentNode.insertBefore(row.nextElementSibling, row);
        }

        function readEventMateri() {
            return Array.from(document.querySelectorAll('#ev-materi-list .ev-materi-row')).map(r => ({
                judul: r.querySelector('[data-f=judul]').value.trim(),
                jam: r.querySelector('[data-f=jam]').value.trim(),
                pemateri: r.querySelector('[data-f=pemateri]').value.trim()
            })).filter(m => m.judul || m.pemateri || m.jam);
        }

        function onEventDateChange() {
            const iso = document.getElementById('ev-tanggal').value;
            const hint = document.getElementById('ev-date-hint');
            if (!iso) { hint.textContent = ''; return; }
            const di = dateInfo(iso);
            const isSlot = di.dayName === 'Senin' || di.dayName === 'Rabu';
            hint.textContent = `${di.dayName}, ${di.formattedDate} — ` + (isSlot
                ? 'jadwal rutin mulai tanggal ini bergeser satu pertemuan.'
                : 'menambah satu pertemuan, jadwal rutin tidak bergeser.');
            hint.className = 'text-[11px] mt-1 ' + (isSlot ? 'text-amber-700 font-medium' : 'text-slate-500');
        }

        function openEventModal(isoDate) {
            const existing = isoDate ? events.find(e => e.tanggal === isoDate) : null;
            eventModalState = { id: existing ? existing.id : null, confirmDelete: false };
            document.getElementById('ev-pemateri-list').innerHTML = teachers.map(tc => `<option value="${eventEsc(getTeacherFullName(tc.name))}"></option>`).join('');

            let slotLoc = '';
            if (isoDate && !existing) {
                const r = getAllEffectiveRows().find(x => x.isoDate === isoDate);
                slotLoc = r ? r.location : '';
            }
            document.getElementById('ev-tanggal').value = isoDate || '';
            document.getElementById('ev-jenis').value = existing ? existing.jenis : 'acara';
            document.getElementById('ev-nama').value = existing ? existing.nama : '';
            document.getElementById('ev-tempat').value = existing ? existing.tempat : slotLoc;
            document.getElementById('ev-jam').value = existing ? existing.jam : '';
            document.getElementById('ev-materi-list').innerHTML = '';
            const mats = existing && existing.materi && existing.materi.length ? existing.materi : [{ judul: '', jam: '', pemateri: '' }];
            mats.forEach(m => addEventMateriRow(m));
            document.getElementById('event-modal-title').textContent = existing ? 'Ubah Acara Khusus' : 'Acara Khusus Baru';
            const del = document.getElementById('ev-delete-btn');
            del.classList.toggle('hidden', !existing);
            del.textContent = 'Hapus Acara';
            document.getElementById('ev-preview-box').classList.add('hidden');
            onEventDateChange();
            const modal = document.getElementById('event-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeEventModal() {
            const modal = document.getElementById('event-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function persistEventFromModal() {
            const tanggal = document.getElementById('ev-tanggal').value;
            const nama = document.getElementById('ev-nama').value.trim();
            if (!tanggal) { showToast('Tanggal acara belum dipilih', 'error'); return null; }
            if (!nama) { showToast('Nama acara belum diisi', 'error'); return null; }
            const clash = events.find(e => e.tanggal === tanggal && e.id !== eventModalState.id);
            if (clash) { showToast(`Sudah ada acara "${clash.nama}" di tanggal itu. Ubah acara tersebut.`, 'error'); return null; }

            const ev = {
                id: eventModalState.id || genEventId(),
                tanggal, nama,
                jenis: document.getElementById('ev-jenis').value,
                tempat: document.getElementById('ev-tempat').value.trim(),
                jam: document.getElementById('ev-jam').value.trim(),
                materi: readEventMateri()
            };
            const i = events.findIndex(e => e.id === ev.id);
            if (i >= 0) events[i] = ev; else events.push(ev);

            const [y, m] = tanggal.split('-').map(Number);
            ensureBaseRange(y, m - 1);
            invalidateEff();
            closeEventModal();
            renderAll();
            return ev;
        }

        function saveEventFromModal() {
            const ev = persistEventFromModal();
            if (!ev) return;
            pushEvents(ev.id);
            showToast('Acara tersimpan. Jadwal rutin menyesuaikan.', 'success');
        }

        function saveAndSendEventFromModal() {
            const ev = persistEventFromModal();
            if (!ev) return;
            sendEventToGroupNow(ev.id);
            showToast('Acara tersimpan, mengirim ke grup...', 'info');
        }

        async function previewEventMessage() {
            const ev = {
                tanggal: document.getElementById('ev-tanggal').value,
                nama: document.getElementById('ev-nama').value.trim() || '(nama acara)',
                jenis: document.getElementById('ev-jenis').value,
                tempat: document.getElementById('ev-tempat').value.trim(),
                jam: document.getElementById('ev-jam').value.trim(),
                materi: readEventMateri()
            };
            try {
                const txt = await gs('previewEventMessage', JSON.stringify(ev));
                document.getElementById('ev-preview').textContent = txt;
                document.getElementById('ev-preview-box').classList.remove('hidden');
            } catch (e) { showToast('Gagal membuat pratinjau: ' + e.message, 'error'); }
        }

        function deleteEventFromModal() {
            const btn = document.getElementById('ev-delete-btn');
            if (!eventModalState.confirmDelete) {
                eventModalState.confirmDelete = true;
                btn.textContent = 'Klik lagi untuk menghapus';
                return;
            }
            events = events.filter(e => e.id !== eventModalState.id);
            invalidateEff();
            pushEvents();
            closeEventModal();
            renderAll();
            showToast('Acara dihapus. Jadwal rutin kembali menyesuaikan.', 'success');
        }

        // --- TAB SWITCHING & TOASTS ---
        function switchTab(tabName) {
            ['schedule', 'teachers', 'rekap', 'settings'].forEach(t => {
                const sec = document.getElementById(`tab-${t}`);
                const btn = document.getElementById(`tab-btn-${t}`);
                if (t === tabName) {
                    sec.classList.remove('hidden');
                    btn.className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 bg-emerald-600 text-white shadow';
                } else {
                    sec.classList.add('hidden');
                    btn.className = 'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 text-emerald-200 hover:text-white hover:bg-emerald-800/50';
                }
            });
            if (tabName === 'teachers') {
                renderTeacherDatabase();
            }
            if (tabName === 'rekap') {
                openRekapTab();
            }
            if (tabName === 'settings') {
                refreshWaPanel();
            }
        }

        function showToast(message, type = 'success') {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            
            const colors = {
                success: 'bg-emerald-900 text-white border-emerald-700',
                info: 'bg-slate-800 text-white border-slate-700',
                error: 'bg-rose-800 text-white border-rose-600'
            };
            const icons = {
                success: 'fa-circle-check text-emerald-400',
                info: 'fa-circle-info text-sky-400',
                error: 'fa-circle-exclamation text-rose-300'
            };

            toast.className = `px-4 py-3 rounded-xl shadow-lg border text-xs sm:text-sm font-medium flex items-center gap-2.5 transition-all duration-300 ${colors[type] || colors.info}`;
            toast.innerHTML = `
                <i class="fa-solid ${icons[type] || icons.info}"></i>
                <span>${message}</span>
            `;

            container.appendChild(toast);
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(8px)';
                setTimeout(() => toast.remove(), 300);
            }, 2800);
        }
    
