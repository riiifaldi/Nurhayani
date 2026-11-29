/**
 * SIMAGANG-RISET - Dinas Tenaga Kerja dan Transmigrasi Provinsi Sulawesi Selatan
 * Logika Aplikasi & Integrasi Database Supabase
 */

// ==============================================================================
// 1. DATA DEFAULT RESMI (FALLBACK / INITIAL REPOSITORY)
// ==============================================================================
// Daftar unit dikosongkan secara default; Admin mengisi/mengelola melalui Panel Admin atau Supabase
const INITIAL_UNITS = [];

const INITIAL_APPLICATIONS = [
    {
        id: "c7d81234-9e12-4fe8-b5bc-a1d2e3f40001",
        registration_number: "MAG-2026-00125",
        type: "magang",
        unit_id: "b2a95574-8b01-4be3-b9dc-c3c2b0373803",
        unit_name: "Bidang Penempatan Tenaga Kerja",
        applicant_name: "Nurhayani Isra",
        applicant_id_number: "123456789",
        institution: "Universitas Negeri Makassar",
        faculty: "Fakultas Teknik",
        major: "Pendidikan Teknik Informatika & Komputer",
        phone: "081234567890",
        email: "nurhayani@student.unm.ac.id",
        advisor_name: "Dr. Ir. Ahmad, M.T.",
        start_date: "2026-08-26",
        end_date: "2026-10-27",
        member_count: 1,
        surat_balasan_number: "560/124/DISNAKERTRANS/IX/2026",
        surat_balasan_date: "2026-09-03",
        status: "selesai",
        timeline: [
            { time: "2026-08-20 08:30 WITA", title: "Permohonan Masuk ke Sistem", note: "Berkas formulir magang dan surat pengantar kampus terunggah.", actor: "Nurhayani Isra" },
            { time: "2026-08-21 11:15 WITA", title: "Verifikasi Berkas Administrasi", note: "Pemeriksaan berkas administrasi dan kuota dinyatakan LENGKAP & VALID.", actor: "Staf TU Disnakertrans" },
            { time: "2026-08-22 09:00 WITA", title: "Disposisi Unit Kerja", note: "Diterima oleh Bidang Penempatan Tenaga Kerja untuk penugasan pembimbing.", actor: "Kepala Bidang Penempatan" },
            { time: "2026-08-23 14:00 WITA", title: "Surat Balasan Diterbitkan", note: "Surat Balasan No. 560/124/DISNAKERTRANS/IX/2026 diterbitkan.", actor: "Kepala Dinas" },
            { time: "2026-10-26 15:30 WITA", title: "Evaluasi Selesai & Sertifikat Terbit", note: "Seluruh tahapan magang selesai dengan predikat SANGAT BAIK.", actor: "Pembimbing Instansi" }
        ],
        evaluation: {
            discipline: 96,
            cooperation: 98,
            initiative: 95,
            attitude: 95,
            responsibility: 98,
            average: 96.4,
            predicate: "SANGAT BAIK",
            mentor_name: "SURIAMMA, SH, M.Si",
            mentor_position: "Kepala Sub Bagian Umum Dinas Tenaga Kerja dan Transmigrasi Provinsi Sulawesi Selatan",
            mentor_rank: "Pembina (IV/a)",
            mentor_nip: "19780712 200212 2 011",
            evaluated_at: "26 Oktober 2026"
        },
        certificate: {
            number: "CERT/MAG/2026/00125",
            qr_code: "VERIF-SULSEL-560-MAG-00125-NURHAYANI",
            head_officer: "Dr. Jayadi Nas, S.Sos, M.Si",
            head_rank: "Pembina Utama Muda",
            head_nip: "19710501 199803 1 004",
            head_title: "KEPALA DINAS TENAGA KERJA DAN TRANSMIGRASI PROVINSI SULAWESI SELATAN",
            issue_date: "26 Oktober 2026"
        }
    },
    {
        id: "c7d81234-9e12-4fe8-b5bc-a1d2e3f40002",
        registration_number: "RIS-2026-00047",
        type: "penelitian",
        unit_id: "b2a95574-8b01-4be3-b9dc-c3c2b0373803",
        unit_name: "Bidang Penempatan Tenaga Kerja",
        applicant_name: "Andi Tenri",
        applicant_id_number: "987654321",
        institution: "Universitas Hasanuddin",
        faculty: "Fakultas Ekonomi & Bisnis",
        major: "Ilmu Ekonomi & Studi Pembangunan",
        phone: "081399887766",
        email: "anditenri@student.unhas.ac.id",
        advisor_name: "Prof. Dr. Syamsul Alam, SE, M.Si",
        start_date: "2026-10-01",
        end_date: "2026-12-31",
        member_count: 1,
        research_title: "Analisis Penyerapan Tenaga Kerja Sektor Formal dan Efektivitas Bursa Kerja di Sulawesi Selatan",
        status: "diproses_unit",
        timeline: [
            { time: "2026-09-28 09:10 WITA", title: "Permohonan Riset Masuk", note: "Proposal dan surat izin riset kampus berhasil diunggah.", actor: "Andi Tenri" },
            { time: "2026-09-29 13:45 WITA", title: "Verifikasi Berkas Riset", note: "Proposal disetujui untuk pengambilan data dinas.", actor: "Tim Riset Disnakertrans" }
        ]
    },
    {
        id: "c7d81234-9e12-4fe8-b5bc-a1d2e3f40003",
        registration_number: "MAG-2026-00128",
        type: "magang",
        unit_id: "b2a95574-8b01-4be3-b9dc-c3c2b0373802",
        unit_name: "Bidang Pelatihan & Produktivitas",
        applicant_name: "Ahmad Fauzan",
        applicant_id_number: "135792468",
        institution: "Universitas Hasanuddin",
        faculty: "Fakultas Ilmu Sosial & Ilmu Politik",
        major: "Administrasi Publik",
        phone: "082199887711",
        email: "ahmadfauzan@student.unhas.ac.id",
        advisor_name: "Drs. H. M. Kasim, M.Si",
        start_date: "2026-11-01",
        end_date: "2027-01-31",
        member_count: 2,
        status: "verifikasi_berkas",
        timeline: [
            { time: "2026-10-25 10:00 WITA", title: "Permohonan Dikirim", note: "Menunggu verifikasi administrasi staf TU.", actor: "Ahmad Fauzan" }
        ]
    }
];

// Logbook Dummy Nurhayani
const INITIAL_LOGBOOKS = [
    { id: 1, date: "26 Agustus 2026", title: "Orientasi & Pengenalan Struktur Organisasi Disnakertrans", status: "Terverifikasi" },
    { id: 2, date: "02 September 2026", title: "Pendataan Rekapitulasi Pencari Kerja Terdaftar (Kartu AK-1)", status: "Terverifikasi" },
    { id: 3, date: "15 September 2026", title: "Penyusunan Laporan Penempatan Tenaga Kerja Khusus Vokasi", status: "Terverifikasi" },
    { id: 4, date: "20 Oktober 2026", title: "Finalisasi Data Penempatan & Evaluasi Bursa Kerja Triwulan III", status: "Terverifikasi" }
];

// ==============================================================================
// 2. STATE MANAGER & PERSISTENCE
// ==============================================================================
class AppState {
    constructor() {
        this.supabase = null;
        this.isSupabaseConnected = false;
        this.units = this.load('disnakertrans_units_v2', INITIAL_UNITS);
        this.applications = this.load('disnakertrans_apps', INITIAL_APPLICATIONS);
        this.logbooks = this.load('disnakertrans_logs', INITIAL_LOGBOOKS);
        this.pesertaAccounts = this.load('disnakertrans_peserta_accounts', []);
        this.adminAccounts = this.load('disnakertrans_admin_accounts', [
            { id: 'admin-default', name: 'Operator Admin Disnaker', email: 'admin@disnaker.sulsel.go.id', password: 'admin123', created_at: new Date().toISOString() }
        ]);
        this.currentUser = this.load('disnakertrans_auth_user', null);
        this.migrateLegacyNames();
        this.currentCert = null;
        this.currentLetter = null;
        this.initSupabase();
    }

    migrateLegacyNames() {
        let changed = false;
        this.applications.forEach(a => {
            if (a.applicant_name && a.applicant_name.trim().toLowerCase() === 'nurhayani') {
                a.applicant_name = 'Nurhayani Isra';
                changed = true;
            }
        });
        this.pesertaAccounts.forEach(acc => {
            if (acc.name && acc.name.trim().toLowerCase() === 'nurhayani') {
                acc.name = 'Nurhayani Isra';
                changed = true;
            }
        });
        if (this.currentUser && this.currentUser.name && this.currentUser.name.trim().toLowerCase() === 'nurhayani') {
            this.currentUser.name = 'Nurhayani Isra';
            changed = true;
        }
        if (changed) this.save();
    }

    load(key, fallback) {
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    save() {
        try {
            localStorage.setItem('disnakertrans_units_v2', JSON.stringify(this.units));
            localStorage.setItem('disnakertrans_apps', JSON.stringify(this.applications));
            localStorage.setItem('disnakertrans_logs', JSON.stringify(this.logbooks));
            localStorage.setItem('disnakertrans_peserta_accounts', JSON.stringify(this.pesertaAccounts));
            localStorage.setItem('disnakertrans_admin_accounts', JSON.stringify(this.adminAccounts));
            if (this.currentUser) {
                localStorage.setItem('disnakertrans_auth_user', JSON.stringify(this.currentUser));
            } else {
                localStorage.removeItem('disnakertrans_auth_user');
            }
        } catch (e) {
            console.warn("Gagal menyimpan ke localStorage:", e);
        }
    }

    initSupabase() {
        const DEFAULT_URL = 'https://wnouqolivmlpcaesmusb.supabase.co';
        const DEFAULT_KEY = 'sb_publishable_F_iaW6gj63vYlO8T8m5p0g_cu7hCEhb';
        const url = localStorage.getItem('supabase_url') || window.SUPABASE_URL || DEFAULT_URL;
        const key = localStorage.getItem('supabase_key') || window.SUPABASE_ANON_KEY || DEFAULT_KEY;

        if (url && key && window.supabase) {
            try {
                this.supabase = window.supabase.createClient(url, key);
                this.isSupabaseConnected = true;
                this.syncFromSupabase();
                console.log("Supabase Client berhasil diinisialisasi ke project:", url);
            } catch (err) {
                console.error("Gagal menginisialisasi Supabase:", err);
                this.isSupabaseConnected = false;
            }
        }
        this.updateConnectionStatusBadge();
    }

    async syncFromSupabase() {
        if (!this.supabase) return;
        try {
            const { data: accData, error: accErr } = await this.supabase.from('peserta_accounts').select('*');
            if (!accErr && accData && accData.length > 0) {
                accData.forEach(remoteAcc => {
                    const exists = this.pesertaAccounts.find(l => l.email.toLowerCase() === remoteAcc.email.toLowerCase());
                    if (!exists) this.pesertaAccounts.push(remoteAcc);
                });
            }

            const { data: unitsData, error: uErr } = await this.supabase.from('units').select('*');
            if (!uErr && unitsData && unitsData.length > 0) {
                this.units = unitsData;
            }

            const { data: appsData, error: aErr } = await this.supabase.from('applications').select(`
                *,
                application_timeline (*),
                evaluations (*),
                certificates (*)
            `);
            if (!aErr && appsData && appsData.length > 0) {
                this.applications = appsData.map(a => ({
                    ...a,
                    timeline: (a.application_timeline || []).map(t => ({
                        time: new Date(t.created_at).toLocaleString('id-ID', { timeZone: 'Asia/Makassar' }) + ' WITA',
                        title: t.title,
                        note: t.description,
                        actor: t.actor
                    })),
                    evaluation: a.evaluations && a.evaluations[0] ? {
                        discipline: a.evaluations[0].discipline_score,
                        cooperation: a.evaluations[0].cooperation_score,
                        initiative: a.evaluations[0].initiative_score,
                        attitude: a.evaluations[0].attitude_score,
                        responsibility: a.evaluations[0].responsibility_score,
                        average: a.evaluations[0].average_score,
                        predicate: a.evaluations[0].predicate,
                        mentor_name: a.evaluations[0].mentor_name,
                        mentor_position: a.evaluations[0].mentor_position,
                        mentor_rank: a.evaluations[0].mentor_rank,
                        mentor_nip: a.evaluations[0].mentor_nip,
                        evaluated_at: a.evaluations[0].evaluated_at
                    } : null,
                    certificate: a.certificates && a.certificates[0] ? {
                        number: a.certificates[0].certificate_number,
                        qr_code: a.certificates[0].qr_verification_code,
                        head_officer: a.certificates[0].head_officer_name,
                        head_rank: a.certificates[0].head_officer_rank,
                        head_nip: a.certificates[0].head_officer_nip,
                        head_title: a.certificates[0].head_officer_title,
                        issue_date: a.certificates[0].issue_date
                    } : null
                }));
            }
            this.migrateLegacyNames();
            this.save();
            renderUnitsTable();
            renderAdminTable();
        } catch (e) {
            console.warn("Sinkronisasi Supabase menggunakan local state:", e);
        }
    }

    updateConnectionStatusBadge() {
        const badge = document.getElementById('supabase-status-badge');
        if (!badge) return;
        if (this.isSupabaseConnected) {
            badge.className = "inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 border border-emerald-300 px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer hover:bg-emerald-100 transition shadow-sm";
            badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span><span>Supabase Terhubung</span>';
            badge.onclick = () => openSupabaseModal();
        } else {
            badge.className = "inline-flex items-center space-x-1.5 bg-slate-100 text-slate-700 border border-slate-300 px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer hover:bg-slate-200 transition";
            badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-amber-400"></span><span>Mode Data Lokal</span>';
            badge.onclick = () => openSupabaseModal();
        }
    }
}

const state = new AppState();

// ==============================================================================
// 3. NAVIGASI TAB & TAMPILAN
// ==============================================================================
function switchTab(tabId) {
    // Proteksi Login untuk Dashboard Peserta & Panel Admin
    if (tabId === 'dashboard-admin') {
        if (state.currentUser && state.currentUser.role === 'peserta') {
            showAlert("Fitur Admin tidak tersedia di akun Peserta.", "Akses Dibatasi");
            return;
        }
        if (!state.currentUser || state.currentUser.role !== 'admin') {
            openLoginModal('admin');
            return;
        }
    }
    if (tabId === 'dashboard-peserta' && (!state.currentUser || state.currentUser.role !== 'peserta')) {
        openLoginModal('peserta');
        return;
    }

    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(btn => {
        btn.classList.remove('text-blue-900', 'font-bold', 'border-b-2', 'border-blue-900', 'bg-slate-100');
        btn.classList.add('text-slate-700', 'font-medium');
        if (btn.dataset.target === tabId) {
            btn.classList.add('text-blue-900', 'font-bold', 'border-b-2', 'border-blue-900', 'bg-slate-100');
            btn.classList.remove('text-slate-700', 'font-medium');
        }
    });

    const targetTab = document.getElementById('tab-' + tabId);
    if (targetTab) {
        targetTab.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (tabId === 'unit-kuota') renderUnitsTable();
    if (tabId === 'formulir-magang' || tabId === 'formulir-riset') prefillApplicationForms();
    if (tabId === 'dashboard-admin') {
        renderAdminUnitsTable();
        renderAdminTable();
        renderAdminAccountsList();
        renderAdminPesertaAccounts();
    }
    if (tabId === 'dashboard-peserta') renderPesertaDashboardHeader();
    if (tabId === 'sertifikat') renderCertificatesList();
}

function prefillApplicationForms() {
    if (!state.currentUser || state.currentUser.role !== 'peserta') return;
    const { name, identifier, institution } = state.currentUser;
    const mNama = document.getElementById('m-nama');
    const mNim = document.getElementById('m-nim');
    const mUniv = document.getElementById('m-univ');
    if (mNama && !mNama.value) mNama.value = name || '';
    if (mNim && !mNim.value) mNim.value = identifier || '';
    if (mUniv && !mUniv.value) mUniv.value = institution || '';

    const rNama = document.getElementById('r-nama');
    const rNim = document.getElementById('r-nim');
    const rUniv = document.getElementById('r-univ');
    if (rNama && !rNama.value) rNama.value = name || '';
    if (rNim && !rNim.value) rNim.value = identifier || '';
    if (rUniv && !rUniv.value) rUniv.value = institution || '';
}

function toggleMobileMenu() {
    const m = document.getElementById('mobile-menu');
    m.classList.toggle('hidden');
}

// ==============================================================================
// 4. TABEL UNIT & KUOTA REALTIME
// ==============================================================================
function renderUnitsTable() {
    const tbody = document.getElementById('units-table-body');
    const searchVal = (document.getElementById('search-unit-input')?.value || '').toLowerCase();
    const filterStatus = document.getElementById('filter-unit-status')?.value || 'all';

    if (!tbody) return;
    tbody.innerHTML = '';

    const filtered = state.units.filter(u => {
        const matchSearch = u.name.toLowerCase().includes(searchVal) || u.sub_name.toLowerCase().includes(searchVal);
        const matchStatus = filterStatus === 'all' || u.status === filterStatus;
        return matchSearch && matchStatus;
    });

    if (filtered.length === 0) {
        if (state.units.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center py-12 px-4">
                        <div class="max-w-md mx-auto">
                            <div class="w-12 h-12 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center text-xl mx-auto mb-3">
                                <i class="fa-solid fa-folder-open"></i>
                            </div>
                            <p class="font-bold text-slate-800 text-sm">Belum Ada Unit / Bidang Terdaftar</p>
                            <p class="text-xs text-slate-500 mt-1">Daftar unit penempatan dan kuota belum ditambahkan oleh Admin Disnakertrans.</p>
                        </div>
                    </td>
                </tr>`;
        } else {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-slate-500 text-sm">Tidak ada unit kerja yang sesuai filter.</td></tr>`;
        }
        populateUnitDropdowns();
        return;
    }

    filtered.forEach(u => {
        let badgeHtml = '';
        let buttonDisabled = false;

        if (u.status === 'Menerima') {
            badgeHtml = `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>Menerima
            </span>`;
        } else if (u.status === 'Kuota Terbatas') {
            badgeHtml = `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5"></span>Kuota Terbatas
            </span>`;
        } else {
            badgeHtml = `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                <span class="w-1.5 h-1.5 rounded-full bg-rose-500 mr-1.5"></span>Penuh
            </span>`;
            buttonDisabled = true;
        }

        const remaining = Math.max(0, u.quota - u.filled);

        const tr = document.createElement('tr');
        tr.className = "border-b border-slate-200 hover:bg-slate-50/80 transition-colors";
        tr.innerHTML = `
            <td class="py-4 px-4 text-left">
                <div class="font-bold text-slate-900 text-base">${u.name}</div>
                <div class="text-xs text-slate-600 mt-0.5">${u.sub_name}</div>
                <div class="text-xs text-slate-500 mt-1 max-w-md hidden sm:block">${u.description}</div>
            </td>
            <td class="py-4 px-4 text-center font-bold text-slate-800">${u.quota} Orang</td>
            <td class="py-4 px-4 text-center">
                <div class="font-bold text-slate-900">${u.filled} Terisi</div>
                <div class="text-xs text-slate-500">Sisa: ${remaining}</div>
            </td>
            <td class="py-4 px-4 text-center">${badgeHtml}</td>
            <td class="py-4 px-4 text-right">
                ${buttonDisabled ? 
                    `<button disabled class="cursor-not-allowed bg-slate-100 text-slate-400 font-semibold px-4 py-2 rounded-lg text-xs">Penuh</button>` :
                    `<button onclick="selectUnitForApplication('${u.id}', '${u.name}')" class="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-4 py-2 rounded-lg text-xs transition shadow-sm">Pilih Unit</button>`
                }
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Perbarui dropdown form magang
    populateUnitDropdowns();
}

function populateUnitDropdowns() {
    const sel = document.getElementById('form-magang-unit');
    if (!sel) return;
    const currentVal = sel.value;
    sel.innerHTML = '';

    const defaultOpt = document.createElement('option');
    defaultOpt.value = "";
    defaultOpt.textContent = "-- Pilih Unit / Bidang Kerja (Opsional) --";
    sel.appendChild(defaultOpt);

    state.units.forEach(u => {
        const opt = document.createElement('option');
        opt.value = u.name;
        opt.textContent = `${u.name} (Sisa: ${Math.max(0, u.quota - u.filled)} orang - ${u.status})`;
        if (u.status === 'Penuh') opt.disabled = true;
        sel.appendChild(opt);
    });
    if (currentVal) sel.value = currentVal;
}

function selectUnitForApplication(unitId, unitName) {
    switchTab('formulir-magang');
    const sel = document.getElementById('form-magang-unit');
    if (sel) {
        for (let i = 0; i < sel.options.length; i++) {
            if (sel.options[i].value === unitName) {
                sel.selectedIndex = i;
                break;
            }
        }
    }
    showAlert("Unit " + unitName + " dipilih. Silakan lengkapi formulir di bawah ini.", "Unit Terpilih");
}

// ==============================================================================
// 5. PENGIRIMAN FORMULIR PENGAJUAN (MAGANG & RISET)
// ==============================================================================
function handleMagangSubmit(e) {
    e.preventDefault();
    const nama = document.getElementById('m-nama').value.trim();
    const nim = document.getElementById('m-nim').value.trim();
    const univ = document.getElementById('m-univ').value.trim();
    const fakultas = document.getElementById('m-fakultas').value.trim();
    const prodi = document.getElementById('m-prodi').value.trim();
    const hp = document.getElementById('m-hp').value.trim();
    const unit = document.getElementById('form-magang-unit').value || 'Ditentukan oleh Disnakertrans';
    const startDate = document.getElementById('m-start-date').value;
    const endDate = document.getElementById('m-end-date').value;
    const jumlah = parseInt(document.getElementById('m-jumlah').value) || 1;
    const dosen = document.getElementById('m-dosen').value.trim();

    // Generate Nomor Registrasi Resmi
    const seq = String(state.applications.length + 126).padStart(5, '0');
    const regNumber = `MAG-2026-${seq}`;

    const newApp = {
        id: "app-" + Date.now(),
        registration_number: regNumber,
        type: "magang",
        unit_name: unit,
        applicant_name: nama,
        applicant_id_number: nim,
        institution: univ,
        faculty: fakultas,
        major: prodi,
        phone: hp,
        email: state.currentUser?.email || '',
        advisor_name: dosen,
        start_date: startDate,
        end_date: endDate,
        member_count: jumlah,
        status: "verifikasi_berkas",
        timeline: [
            {
                time: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Makassar' }) + ' WITA',
                title: "Permohonan Berhasil Dikirim",
                note: "Berkas berhasil masuk ke antrean verifikasi administrasi staf Disnakertrans Sulsel.",
                actor: nama
            }
        ]
    };

    state.applications.unshift(newApp);
    state.save();

    // Update Supabase jika terhubung
    if (state.supabase) {
        state.supabase.from('applications').insert([{
            registration_number: regNumber,
            type: 'magang',
            applicant_name: nama,
            applicant_id_number: nim,
            institution: univ,
            faculty: fakultas,
            major: prodi,
            phone: hp,
            email: state.currentUser?.email || '',
            advisor_name: dosen,
            start_date: startDate,
            end_date: endDate,
            member_count: jumlah,
            status: 'verifikasi_berkas'
        }]).then(({ error }) => {
            if (error) console.error("Supabase insert error:", error);
        });
    }

    e.target.reset();
    showAlert(`Permohonan magang atas nama ${nama} berhasil didaftarkan!\n\nNomor Registrasi Resmi Anda:\n${regNumber}\n\nGunakan nomor ini untuk memantau status secara berkala.`, "Pengajuan Berhasil Dikirim", () => {
        switchTab('tracking');
        document.getElementById('track-search-input').value = regNumber;
        runTrackingSearch();
    });
}

function handleRisetSubmit(e) {
    e.preventDefault();
    const nama = document.getElementById('r-nama').value.trim();
    const nim = document.getElementById('r-nim').value.trim();
    const univ = document.getElementById('r-univ').value.trim();
    const prodi = document.getElementById('r-prodi').value.trim();
    const hp = document.getElementById('r-hp').value.trim();
    const judul = document.getElementById('r-judul').value.trim();
    const unit = document.getElementById('r-unit').value || 'Ditentukan oleh Disnakertrans';
    const startDate = document.getElementById('r-start-date').value;
    const endDate = document.getElementById('r-end-date').value;

    const seq = String(state.applications.length + 48).padStart(5, '0');
    const regNumber = `RIS-2026-${seq}`;

    const newApp = {
        id: "ris-" + Date.now(),
        registration_number: regNumber,
        type: "penelitian",
        unit_name: unit,
        applicant_name: nama,
        applicant_id_number: nim,
        institution: univ,
        faculty: "Ekonomi / Terkait",
        major: prodi,
        phone: hp,
        email: state.currentUser?.email || '',
        start_date: startDate,
        end_date: endDate,
        research_title: judul,
        member_count: 1,
        status: "verifikasi_berkas",
        timeline: [
            {
                time: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Makassar' }) + ' WITA',
                title: "Permohonan Riset Terdaftar",
                note: "Proposal penelitian dalam penelaahan relevansi bidang.",
                actor: nama
            }
        ]
    };

    state.applications.unshift(newApp);
    state.save();

    e.target.reset();
    showAlert(`Permohonan penelitian ilmiah atas nama ${nama} berhasil dikirim!\n\nNomor Registrasi Riset Anda:\n${regNumber}`, "Pengajuan Riset Diterima", () => {
        switchTab('tracking');
        document.getElementById('track-search-input').value = regNumber;
        runTrackingSearch();
    });
}

// ==============================================================================
// 6. PELACAKAN STATUS REALTIME (TRACKING TIMELINE)
// ==============================================================================
function runTrackingSearch() {
    const input = document.getElementById('track-search-input');
    const resultBox = document.getElementById('tracking-result-box');
    const query = (input?.value || '').trim().toUpperCase();

    if (!query) {
        showAlert("Silakan masukkan Nomor Registrasi (contoh: MAG-2026-00125)", "Peringatan");
        return;
    }

    const app = state.applications.find(a => a.registration_number.toUpperCase() === query);

    if (!app) {
        resultBox.classList.remove('hidden');
        resultBox.innerHTML = `
            <div class="bg-amber-50 border border-amber-300 rounded-2xl p-6 text-center">
                <i class="fa-solid fa-circle-exclamation text-amber-600 text-3xl mb-2"></i>
                <h4 class="font-bold text-amber-900 text-lg">Nomor Registrasi Tidak Ditemukan</h4>
                <p class="text-xs text-amber-800 mt-1">Pastikan Anda memasukkan nomor dengan format yang benar (misal: MAG-2026-00125 atau RIS-2026-00047).</p>
            </div>
        `;
        return;
    }

    // Build timeline UI
    let statusBadge = '';
    let statusLabel = '';
    if (app.status === 'selesai' || app.status === 'disetujui') {
        statusBadge = '<span class="bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 rounded-full text-xs font-bold"><i class="fa-solid fa-circle-check mr-1 text-emerald-600"></i> Disetujui / Selesai</span>';
        statusLabel = "Permohonan telah disetujui & dokumen resmi tersedia.";
    } else if (app.status === 'verifikasi_berkas' || app.status === 'diajukan') {
        statusBadge = '<span class="bg-amber-100 text-amber-800 border border-amber-300 px-3 py-1 rounded-full text-xs font-bold"><i class="fa-solid fa-clock mr-1 text-amber-600"></i> Verifikasi Berkas Administrasi</span>';
        statusLabel = "Berkas sedang diperiksa oleh Staf Tata Usaha Disnakertrans Sulsel.";
    } else {
        statusBadge = '<span class="bg-blue-100 text-blue-800 border border-blue-300 px-3 py-1 rounded-full text-xs font-bold"><i class="fa-solid fa-building-user mr-1 text-blue-600"></i> Disposisi Unit</span>';
        statusLabel = "Sedang diproses oleh Kepala Bidang terkait.";
    }

    let timelineItemsHtml = '';
    (app.timeline || []).forEach((t, idx) => {
        const isLatest = idx === (app.timeline.length - 1);
        timelineItemsHtml += `
            <div class="flex items-start space-x-4 relative">
                <div class="w-8 h-8 rounded-full ${isLatest ? 'bg-blue-900 text-white ring-4 ring-blue-100' : 'bg-emerald-600 text-white'} flex items-center justify-center font-bold text-xs shrink-0 shadow">
                    <i class="fa-solid ${isLatest ? 'fa-check-double' : 'fa-check'}"></i>
                </div>
                <div class="flex-grow pb-6 border-l-2 ${isLatest ? 'border-transparent' : 'border-slate-200'} pl-4 -ml-4">
                    <p class="font-bold text-slate-900 text-sm">${t.title}</p>
                    <p class="text-xs text-slate-500 mt-0.5">${t.time} • Oleh: <strong class="text-slate-700">${t.actor}</strong></p>
                    <p class="text-xs text-slate-600 mt-1 bg-slate-50 p-2.5 rounded-lg border border-slate-200">${t.note}</p>
                </div>
            </div>
        `;
    });

    let actionButtons = '';
    if (app.surat_balasan_number) {
        actionButtons += `
            <button onclick="openSuratModal('${app.registration_number}')" class="bg-blue-900 hover:bg-blue-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition shadow">
                <i class="fa-solid fa-file-contract"></i>
                <span>Lihat Surat Balasan Resmi</span>
            </button>
        `;
    }
    if (app.certificate) {
        actionButtons += `
            <button onclick="openCertificateModal('${app.registration_number}')" class="bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition shadow">
                <i class="fa-solid fa-award"></i>
                <span>Lihat & Cetak Sertifikat Digital</span>
            </button>
        `;
    }

    resultBox.classList.remove('hidden');
    resultBox.innerHTML = `
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-slate-200 gap-4">
                <div>
                    <span class="text-xs font-bold text-blue-900 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">Nomor Registrasi: ${app.registration_number}</span>
                    <h3 class="text-2xl font-black text-slate-900 mt-2">${app.applicant_name}</h3>
                    <p class="text-xs text-slate-600 mt-0.5">${app.institution} • ${app.major}</p>
                </div>
                <div>${statusBadge}</div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                <div>
                    <span class="text-slate-500 block">Jenis Pelayanan</span>
                    <strong class="text-slate-900 uppercase">${app.type}</strong>
                </div>
                <div>
                    <span class="text-slate-500 block">Unit Penempatan</span>
                    <strong class="text-slate-900">${app.unit_name || 'Sekretariat'}</strong>
                </div>
                <div>
                    <span class="text-slate-500 block">Periode</span>
                    <strong class="text-slate-900">${app.start_date} s/d ${app.end_date}</strong>
                </div>
            </div>

            <h4 class="font-bold text-slate-900 text-sm mb-4">Riwayat Pemeriksaan & Disposisi (Audit Trail)</h4>
            <div class="space-y-1">
                ${timelineItemsHtml}
            </div>

            ${actionButtons ? `<div class="mt-6 pt-6 border-t border-slate-200 flex flex-wrap gap-3">${actionButtons}</div>` : ''}
        </div>
    `;
}

// ==============================================================================
// 7. SURAT BALASAN RESMI KEDINASAN (MODAL & CETAK)
// ==============================================================================
function formatTanggalIndo(dateStr) {
    if (!dateStr) return '-';
    const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr).trim());
    if (m) {
        const day = parseInt(m[3], 10);
        const monthName = months[parseInt(m[2], 10) - 1] || m[2];
        return `${day} ${monthName} ${m[1]}`;
    }
    return dateStr;
}

function openSuratModal(regNo) {
    let app = null;
    if (regNo) {
        app = state.applications.find(a => a.registration_number === regNo);
    }
    if (!app && state.currentUser && state.currentUser.role === 'peserta') {
        app = findCurrentPesertaApplication(false);
    }
    if (!app && (!state.currentUser || state.currentUser.role === 'admin')) {
        app = state.applications[0];
    }

    if (!app) {
        showAlert("Surat balasan belum tersedia untuk akun Anda.", "Dokumen Belum Tersedia");
        return;
    }

    // Hak akses Peserta: Tolak jika membuka surat milik peserta lain
    if (state.currentUser && state.currentUser.role === 'peserta') {
        const uEmail = (state.currentUser.email || '').trim().toLowerCase();
        const uNim = (state.currentUser.identifier || '').trim().toLowerCase();
        const uName = (state.currentUser.name || '').trim().toLowerCase();

        const aEmail = (app.email || '').trim().toLowerCase();
        const aNim = (app.applicant_id_number || '').trim().toLowerCase();
        const aName = (app.applicant_name || '').trim().toLowerCase();

        const isOwner = (uEmail && aEmail && uEmail === aEmail) ||
                        (uNim && aNim && uNim === aNim) ||
                        (uName && aName && uName === aName);

        if (!isOwner) {
            showAlert("Akses ditolak. Anda tidak berhak membuka surat balasan milik peserta lain.", "Akses Dibatasi");
            return;
        }
    }

    state.currentLetter = app;

    const isOwnerPeserta = state.currentUser && state.currentUser.role === 'peserta' && app.email && state.currentUser.email && app.email.toLowerCase() === state.currentUser.email.toLowerCase();
    const displayName = isOwnerPeserta ? (state.currentUser.name || app.applicant_name) : app.applicant_name;
    const displayNim = isOwnerPeserta ? (state.currentUser.identifier || app.applicant_id_number) : app.applicant_id_number;
    const displayInst = isOwnerPeserta ? (state.currentUser.institution || app.institution) : app.institution;

    const isRiset = app.type === 'penelitian';
    const perihalText = isRiset
        ? 'Persetujuan Pelaksanaan Penelitian / Riset Akademik'
        : 'Persetujuan Pelaksanaan Praktik Kerja Magang';
    const jenisText = isRiset
        ? 'Penelitian / Riset Akademik'
        : 'Praktik Kerja Magang';

    document.getElementById('letter-reg-no').innerText = app.registration_number;
    document.getElementById('letter-nomor-surat').innerText = app.surat_balasan_number || '560/124/DISNAKERTRANS/IX/2026';
    const letterTanggalEl = document.getElementById('letter-tanggal');
    if (letterTanggalEl) {
        const tanggalSurat = app.surat_balasan_date || new Date().toISOString().slice(0, 10);
        letterTanggalEl.innerText = `Makassar, ${formatTanggalIndo(tanggalSurat)}`;
    }
    document.getElementById('letter-perihal').innerText = perihalText;
    document.getElementById('letter-jenis-kegiatan').innerText = jenisText;
    document.getElementById('letter-applicant-name').innerText = displayName;
    document.getElementById('letter-applicant-nim').innerText = displayNim;
    document.getElementById('letter-major').innerText = app.major || '-';
    document.getElementById('letter-institution').innerText = displayInst;
    document.getElementById('letter-institution-body').innerText = displayInst;
    document.getElementById('letter-unit-name').innerText = app.unit_name;
    document.getElementById('letter-tembusan-unit').innerText = app.unit_name;
    document.getElementById('letter-periode').innerText = `${formatTanggalIndo(app.start_date)} s.d. ${formatTanggalIndo(app.end_date)}`;

    const researchRow = document.getElementById('letter-research-row');
    const researchTitleEl = document.getElementById('letter-research-title');
    if (researchRow && researchTitleEl) {
        if (isRiset && app.research_title) {
            researchRow.classList.remove('hidden');
            researchTitleEl.innerText = app.research_title;
        } else {
            researchRow.classList.add('hidden');
        }
    }

    // Generate QR Code untuk surat
    generateQrCode('letter-qr-container', `https://disnakertrans.sulselprov.go.id/verifikasi?doc=${app.surat_balasan_number || '560-124'}`);

    const isAdmin = state.currentUser && state.currentUser.role === 'admin';
    const btnAdminEdit = document.getElementById('btn-admin-edit-nomor-surat');
    const btnInlineEdit = document.getElementById('btn-inline-edit-nomor');
    if (btnAdminEdit) {
        btnAdminEdit.classList.toggle('hidden', !isAdmin);
    }
    if (btnInlineEdit) {
        btnInlineEdit.classList.toggle('hidden', !isAdmin);
    }

    document.getElementById('modal-surat-balasan').classList.remove('hidden');
}

function closeSuratModal() {
    document.getElementById('modal-surat-balasan').classList.add('hidden');
}

function adminPromptEditNomorSurat() {
    if (!state.currentUser || state.currentUser.role !== 'admin') {
        showAlert("Hanya Admin Disnakertrans yang berhak mengedit nomor surat resmi.", "Akses Dibatasi");
        return;
    }
    const app = state.currentLetter;
    if (!app) return;

    const now = new Date();
    const romanMonths = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const romanMonth = romanMonths[now.getMonth()];
    const year = now.getFullYear();
    const currentNum = app.surat_balasan_number || `560/124/DISNAKERTRANS/${romanMonth}/${year}`;

    const newNumber = prompt(`[WAJIB] Edit Nomor Surat Balasan Resmi untuk ${app.applicant_name}:\n(Format Kedinasan: 560/XXX/DISNAKERTRANS/${romanMonth}/${year})`, currentNum);
    if (newNumber === null) return;
    if (!newNumber.trim()) {
        showAlert("Nomor surat tidak boleh kosong.", "Peringatan");
        return;
    }

    app.surat_balasan_number = newNumber.trim();
    const letterNomorEl = document.getElementById('letter-nomor-surat');
    if (letterNomorEl) {
        letterNomorEl.innerText = app.surat_balasan_number;
    }

    const tglDefault = app.surat_balasan_date || `${year}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const tglBaru = prompt(`Ubah Tanggal Surat Balasan (Format: YYYY-MM-DD):`, tglDefault);
    if (tglBaru && tglBaru.trim()) {
        app.surat_balasan_date = tglBaru.trim();
        const letterTanggalEl = document.getElementById('letter-tanggal');
        if (letterTanggalEl) {
            letterTanggalEl.innerText = `Makassar, ${formatTanggalIndo(app.surat_balasan_date)}`;
        }
    }

    app.timeline.push({
        time: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Makassar' }) + ' WITA',
        title: "Pembaruan Nomor Surat Balasan",
        note: `Nomor surat balasan resmi diperbarui oleh Admin menjadi: ${app.surat_balasan_number} (Tanggal: ${formatTanggalIndo(app.surat_balasan_date)}).`,
        actor: state.currentUser.name || "Admin Disnakertrans"
    });

    if (state.supabase && state.isSupabaseConnected) {
        state.supabase.from('applications').update({
            surat_balasan_number: app.surat_balasan_number,
            surat_balasan_date: app.surat_balasan_date
        }).eq('registration_number', app.registration_number).then(({ error }) => {
            if (error) console.error("Supabase update error:", error);
        });
    }

    generateQrCode('letter-qr-container', `https://disnakertrans.sulselprov.go.id/verifikasi?doc=${app.surat_balasan_number}`);
    state.save();
    renderAdminTable();
    showAlert(`Nomor surat balasan resmi berhasil diperbarui menjadi:\n${app.surat_balasan_number}`, "Berhasil Disimpan");
}

// ==============================================================================
// 8. SERTIFIKAT DIGITAL 2 SISI & TRANSKRIP PENILAIAN RESMI
// ==============================================================================
function openCertificateModal(regNo) {
    let app = null;
    if (regNo) {
        app = state.applications.find(a => a.registration_number === regNo && a.certificate);
    }
    if (!app && state.currentUser && state.currentUser.role === 'peserta') {
        app = findCurrentPesertaApplication(true);
    }
    if (!app && (!state.currentUser || state.currentUser.role === 'admin')) {
        app = state.applications.find(a => a.certificate) || state.applications[0];
    }

    if (!app || !app.certificate) {
        showAlert("Sertifikat belum diterbitkan oleh Admin untuk akun Anda.", "Sertifikat Belum Tersedia");
        return;
    }

    // Hak akses Peserta: Tolak jika membuka sertifikat milik peserta lain
    if (state.currentUser && state.currentUser.role === 'peserta') {
        const uEmail = (state.currentUser.email || '').trim().toLowerCase();
        const uNim = (state.currentUser.identifier || '').trim().toLowerCase();
        const uName = (state.currentUser.name || '').trim().toLowerCase();

        const aEmail = (app.email || '').trim().toLowerCase();
        const aNim = (app.applicant_id_number || '').trim().toLowerCase();
        const aName = (app.applicant_name || '').trim().toLowerCase();

        const isOwner = (uEmail && aEmail && uEmail === aEmail) ||
                        (uNim && aNim && uNim === aNim) ||
                        (uName && aName && uName === aName);

        if (!isOwner) {
            showAlert("Akses ditolak. Anda tidak berhak membuka atau mengunduh sertifikat milik peserta lain.", "Akses Dibatasi");
            return;
        }
    }

    state.currentCert = app;

    const isOwnerPeserta = state.currentUser && state.currentUser.role === 'peserta' && app.email && state.currentUser.email && app.email.toLowerCase() === state.currentUser.email.toLowerCase();
    const displayName = isOwnerPeserta ? (state.currentUser.name || app.applicant_name) : app.applicant_name;
    const displayInst = isOwnerPeserta ? (state.currentUser.institution || app.institution) : app.institution;

    const cert = app.certificate || {
        number: "CERT/MAG/2026/00125",
        qr_code: "VERIF-SULSEL-560-MAG-00125-NURHAYANI",
        head_officer: "Dr. Jayadi Nas, S.Sos, M.Si",
        head_rank: "Pembina Utama Muda",
        head_nip: "19710501 199803 1 004",
        head_title: "KEPALA DINAS TENAGA KERJA DAN TRANSMIGRASI PROVINSI SULAWESI SELATAN",
        issue_date: "26 Oktober 2026"
    };

    const ev = app.evaluation || {
        discipline: 96,
        cooperation: 98,
        initiative: 95,
        attitude: 95,
        responsibility: 98,
        average: 96.4,
        predicate: "SANGAT BAIK",
        mentor_name: "SURIAMMA, SH, M.Si",
        mentor_position: "Kepala Sub Bagian Umum Dinas Tenaga Kerja dan Transmigrasi Provinsi Sulawesi Selatan",
        mentor_rank: "Pembina (IV/a)",
        mentor_nip: "19780712 200212 2 011",
        evaluated_at: "26 Oktober 2026"
    };

    // Sisi Depan (Muka Sertifikat)
    document.getElementById('cert-number').innerText = cert.number;
    document.getElementById('cert-applicant-name').innerText = displayName.toUpperCase();
    document.getElementById('cert-institution').innerText = displayInst.toUpperCase();
    document.getElementById('cert-date-range').innerText = `pada ${formatTanggalIndo(app.start_date)} sampai dengan ${formatTanggalIndo(app.end_date)}`;
    document.getElementById('cert-predicate').innerText = ev.predicate;
    const certIssueDateEl = document.getElementById('cert-issue-date');
    if (certIssueDateEl) certIssueDateEl.innerText = `Makassar, ${formatTanggalIndo(cert.issue_date)}`;
    document.getElementById('cert-head-officer').innerText = cert.head_officer;
    document.getElementById('cert-head-rank').innerText = cert.head_rank;
    document.getElementById('cert-head-nip').innerText = cert.head_nip;

    // Sisi Belakang (Transkrip Kriteria Penilaian Sesuai Lampiran Pengguna)
    const transcriptIssueDateEl = document.getElementById('transcript-issue-date');
    if (transcriptIssueDateEl) transcriptIssueDateEl.innerText = `Makassar, ${formatTanggalIndo(ev.evaluated_at || cert.issue_date)}`;
    document.getElementById('eval-score-disiplin').innerText = ev.discipline;
    document.getElementById('eval-score-kerjasama').innerText = ev.cooperation;
    document.getElementById('eval-score-inisiatif').innerText = ev.initiative;
    document.getElementById('eval-score-sikap').innerText = ev.attitude;
    document.getElementById('eval-score-tanggungjawab').innerText = ev.responsibility;
    document.getElementById('eval-score-average').innerText = ev.average;
    document.getElementById('eval-mentor-name').innerText = ev.mentor_name;
    document.getElementById('eval-mentor-position').innerText = ev.mentor_position;
    document.getElementById('eval-mentor-rank').innerText = ev.mentor_rank;
    document.getElementById('eval-mentor-nip').innerText = ev.mentor_nip;

    // QR Codes
    generateQrCode('cert-front-qr', `https://disnakertrans.sulselprov.go.id/verifikasi?cert=${cert.number}`);
    generateQrCode('cert-back-qr', `https://disnakertrans.sulselprov.go.id/verifikasi?eval=${cert.number}`);

    document.getElementById('modal-sertifikat').classList.remove('hidden');
    switchCertView('front');
}

function switchCertView(side) {
    const frontView = document.getElementById('cert-view-front');
    const backView = document.getElementById('cert-view-back');
    const btnFront = document.getElementById('btn-cert-side-front');
    const btnBack = document.getElementById('btn-cert-side-back');

    if (side === 'front') {
        frontView.classList.remove('hidden');
        backView.classList.add('hidden');
        btnFront.className = "px-4 py-2 rounded-xl text-xs font-bold bg-blue-900 text-white shadow";
        btnBack.className = "px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200";
    } else {
        frontView.classList.add('hidden');
        backView.classList.remove('hidden');
        btnBack.className = "px-4 py-2 rounded-xl text-xs font-bold bg-blue-900 text-white shadow";
        btnFront.className = "px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200";
    }
}

function closeCertificateModal() {
    document.getElementById('modal-sertifikat').classList.add('hidden');
}

function printCurrentCertificate() {
    window.print();
}

// ==============================================================================
// 9. VERIFIKASI KEASLIAN DOKUMEN & SERTIFIKAT PUBLIK
// ==============================================================================
function runVerification() {
    const input = document.getElementById('verify-cert-input');
    const resultBox = document.getElementById('verify-result-box');
    const code = (input?.value || '').trim();

    if (!code) {
        showAlert("Silakan masukkan Nomor Sertifikat atau Kode QR Verifikasi.", "Input Kosong");
        return;
    }

    const app = state.applications.find(a => 
        (a.certificate && a.certificate.number.toLowerCase() === code.toLowerCase()) ||
        (a.certificate && a.certificate.qr_code.toLowerCase() === code.toLowerCase()) ||
        (a.registration_number.toLowerCase() === code.toLowerCase())
    );

    resultBox.classList.remove('hidden');

    if (app && app.certificate) {
        const isOwnerOrAdmin = (state.currentUser && state.currentUser.role === 'admin') || (
            state.currentUser && state.currentUser.role === 'peserta' && (
                (state.currentUser.email && app.email && state.currentUser.email.toLowerCase() === app.email.toLowerCase()) ||
                (state.currentUser.identifier && app.applicant_id_number && state.currentUser.identifier.toLowerCase() === app.applicant_id_number.toLowerCase()) ||
                (state.currentUser.name && app.applicant_name && state.currentUser.name.toLowerCase() === app.applicant_name.toLowerCase())
            )
        );

        let actionButtonHtml = '';
        if (isOwnerOrAdmin) {
            actionButtonHtml = `
                <div class="mt-6 pt-4 border-t border-emerald-200 flex justify-end">
                    <button onclick="openCertificateModal('${app.registration_number}')" class="bg-blue-900 hover:bg-blue-800 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow">
                        <i class="fa-solid fa-eye"></i>
                        <span>Buka Tampilan Sertifikat Lengkap</span>
                    </button>
                </div>
            `;
        } else {
            actionButtonHtml = `
                <div class="mt-6 pt-4 border-t border-emerald-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs text-slate-500">
                    <span class="text-emerald-800 font-semibold"><i class="fa-solid fa-circle-check text-emerald-600 mr-1"></i> Data Keaslian Dokumen Tervalidasi</span>
                    <span class="italic text-[11px] text-slate-400">Dokumen asli hanya dapat diakses oleh pemilik akun (${app.applicant_name}) atau Admin.</span>
                </div>
            `;
        }

        resultBox.innerHTML = `
            <div class="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-6 sm:p-8 text-left animate-fade">
                <div class="flex items-center space-x-3 pb-4 border-b border-emerald-200">
                    <div class="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center font-bold text-2xl shadow">
                        <i class="fa-solid fa-stamp"></i>
                    </div>
                    <div>
                        <span class="bg-emerald-600 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded">Resmi Terdaftar</span>
                        <h4 class="font-black text-emerald-900 text-xl mt-0.5">SERTIFIKAT ASLI & TERVERIFIKASI</h4>
                        <p class="text-xs text-emerald-800">Database Dinas Tenaga Kerja dan Transmigrasi Provinsi Sulawesi Selatan</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 text-xs text-slate-700">
                    <div>
                        <span class="text-slate-500 block">Nama Peserta:</span>
                        <strong class="text-slate-900 text-sm">${app.applicant_name}</strong>
                    </div>
                    <div>
                        <span class="text-slate-500 block">Nomor Sertifikat:</span>
                        <strong class="text-slate-900 text-sm font-mono">${app.certificate.number}</strong>
                    </div>
                    <div>
                        <span class="text-slate-500 block">Asal Perguruan Tinggi:</span>
                        <strong class="text-slate-900">${app.institution}</strong>
                    </div>
                    <div>
                        <span class="text-slate-500 block">Unit Penempatan:</span>
                        <strong class="text-slate-900">${app.unit_name}</strong>
                    </div>
                    <div>
                        <span class="text-slate-500 block">Predikat Kinerja:</span>
                        <strong class="text-emerald-700 font-bold">${app.evaluation?.predicate || 'Sangat Baik'} (Nilai: ${app.evaluation?.average || '96.4'})</strong>
                    </div>
                    <div>
                        <span class="text-slate-500 block">Pejabat Penandatangan:</span>
                        <strong class="text-slate-900">${app.certificate.head_officer}</strong>
                    </div>
                </div>

                ${actionButtonHtml}
            </div>
        `;
    } else {
        resultBox.innerHTML = `
            <div class="bg-rose-50 border-2 border-rose-400 rounded-2xl p-6 sm:p-8 text-center animate-fade">
                <i class="fa-solid fa-triangle-exclamation text-rose-600 text-3xl mb-2"></i>
                <h4 class="font-black text-rose-900 text-lg">DOKUMEN TIDAK TERDAFTAR</h4>
                <p class="text-xs text-rose-800 max-w-md mx-auto mt-1">
                    Nomor sertifikat <strong>"${code}"</strong> tidak ditemukan dalam basis data resmi Disnakertrans Sulsel. Harap periksa kembali nomor yang Anda masukkan.
                </p>
            </div>
        `;
    }
}

// ==============================================================================
// 10. LIST SERTIFIKAT TERBIT DI TAB SERTIFIKAT
// ==============================================================================
function renderCertificatesList() {
    const container = document.getElementById('certs-grid-container');
    if (!container) return;
    container.innerHTML = '';

    let validCerts = state.applications.filter(a => a.certificate || a.uploaded_certificate);

    // Jika masuk sebagai Peserta, hanya tampilkan sertifikat miliknya sendiri
    if (state.currentUser && state.currentUser.role === 'peserta') {
        const uEmail = (state.currentUser.email || '').toLowerCase();
        const uNim = (state.currentUser.identifier || '').trim();
        const uName = (state.currentUser.name || '').toLowerCase();

        validCerts = validCerts.filter(a =>
            (uEmail && a.email && a.email.toLowerCase() === uEmail) ||
            (uNim && a.applicant_id_number === uNim) ||
            (uName && a.applicant_name && a.applicant_name.toLowerCase() === uName)
        );
    }

    if (validCerts.length === 0) {
        container.innerHTML = `
            <div class="col-span-full bg-white rounded-3xl p-10 border border-slate-200 text-center shadow-sm">
                <div class="w-14 h-14 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3">
                    <i class="fa-solid fa-award"></i>
                </div>
                <h3 class="font-bold text-slate-900 text-base">Belum Ada Sertifikat untuk Akun Anda</h3>
                <p class="text-xs text-slate-500 max-w-md mx-auto mt-1">
                    Sertifikat akan muncul secara otomatis di sini setelah Anda menyelesaikan kegiatan dan Admin Disnakertrans memberikan penilaian atau mengunggah sertifikat Anda.
                </p>
            </div>`;
        return;
    }

    validCerts.forEach(a => {
        const certNumber = a.certificate?.number || 'Tervalidasi Disnakertrans';
        const card = document.createElement('div');
        card.className = "bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg flex flex-col justify-between hover:shadow-xl transition";
        card.innerHTML = `
            <div>
                <div class="flex justify-between items-start mb-4">
                    <span class="bg-blue-50 text-blue-900 border border-blue-200 text-xs font-bold px-3 py-1 rounded-full uppercase">Sertifikat Resmi</span>
                    <span class="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full">🟢 Valid</span>
                </div>
                <h3 class="text-xl font-black text-slate-900">${a.applicant_name}</h3>
                <p class="text-xs text-slate-600 font-semibold mt-0.5">${a.institution}</p>
                <div class="mt-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-1">
                    <p><strong class="text-slate-800">Nomor:</strong> <span class="font-mono">${certNumber}</span></p>
                    <p><strong class="text-slate-800">Unit:</strong> ${a.unit_name || 'Sekretariat'}</p>
                    <p><strong class="text-slate-800">Predikat:</strong> <span class="text-emerald-700 font-bold">${a.evaluation?.predicate || 'Sangat Baik'}</span></p>
                    ${a.uploaded_certificate ? `<p class="text-[11px] text-amber-700 font-semibold"><i class="fa-solid fa-file-arrow-down mr-1"></i> File Admin: ${a.uploaded_certificate.name}</p>` : ''}
                </div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-200 flex flex-wrap gap-2">
                ${a.certificate ? `
                    <button onclick="openCertificateModal('${a.registration_number}')" class="bg-blue-900 hover:bg-blue-800 text-white font-bold px-4 py-2 rounded-xl text-xs transition shadow flex items-center space-x-1.5">
                        <i class="fa-solid fa-eye"></i><span>Lihat Dokumen</span>
                    </button>
                    <button onclick="openCertificateModal('${a.registration_number}'); setTimeout(printCurrentCertificate, 300);" class="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-2 rounded-xl text-xs transition flex items-center space-x-1">
                        <i class="fa-solid fa-print"></i><span>Cetak</span>
                    </button>
                ` : ''}
                ${a.uploaded_certificate ? `
                    <a href="${a.uploaded_certificate.url}" download="${a.uploaded_certificate.name}" class="bg-amber-600 hover:bg-amber-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition shadow flex items-center space-x-1.5">
                        <i class="fa-solid fa-download"></i><span>Unduh File Asli</span>
                    </a>
                ` : ''}
            </div>
        `;
        container.appendChild(card);
    });
}

// ==============================================================================
// 11. PANEL ADMIN LAYANAN (MODERASI & PENILAIAN)
// ==============================================================================
function renderAdminTable() {
    const tbody = document.getElementById('admin-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    // Hitung statistik
    document.getElementById('stat-total-magang').innerText = state.applications.filter(a => a.type === 'magang').length;
    document.getElementById('stat-total-riset').innerText = state.applications.filter(a => a.type === 'penelitian').length;
    document.getElementById('stat-pending-verify').innerText = state.applications.filter(a => a.status === 'verifikasi_berkas' || a.status === 'diajukan').length;
    document.getElementById('stat-total-cert').innerText = state.applications.filter(a => a.certificate).length;

    state.applications.forEach(a => {
        let badgeHtml = '';
        if (a.status === 'selesai' || a.status === 'disetujui') {
            badgeHtml = '<span class="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-bold">🟢 Disetujui/Selesai</span>';
        } else if (a.status === 'verifikasi_berkas') {
            badgeHtml = '<span class="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-full font-bold">🟡 Verifikasi TU</span>';
        } else {
            badgeHtml = '<span class="bg-blue-100 text-blue-800 text-xs px-2.5 py-1 rounded-full font-bold">🔵 Diproses Unit</span>';
        }

        const tr = document.createElement('tr');
        tr.className = "border-b border-slate-200 hover:bg-slate-50 transition text-sm";
        tr.innerHTML = `
            <td class="py-4 px-4">
                <strong class="text-blue-900 block font-mono text-xs">${a.registration_number}</strong>
                <span class="font-bold text-slate-900">${a.applicant_name}</span>
                <span class="text-xs text-slate-500 block uppercase">${a.type}</span>
                ${a.surat_balasan_number ? `
                    <div class="mt-1 flex items-center gap-1.5 text-[11px] text-blue-900 font-mono bg-blue-50 px-2 py-0.5 rounded border border-blue-200 w-fit" title="Nomor Surat Balasan Resmi">
                        <i class="fa-solid fa-file-signature text-blue-700"></i>
                        <span>${a.surat_balasan_number}</span>
                        <button onclick="adminEditNomorSurat('${a.registration_number}')" class="text-amber-600 hover:text-amber-800 ml-1 font-bold" title="Edit Nomor Surat Balasan"><i class="fa-solid fa-pen"></i></button>
                    </div>
                ` : ''}
            </td>
            <td class="py-4 px-4">
                <span class="text-slate-800 font-medium">${a.institution}</span>
                <span class="text-xs text-slate-500 block">${a.major}</span>
            </td>
            <td class="py-4 px-4 text-slate-700 font-medium">${a.unit_name || 'Sekretariat'}</td>
            <td class="py-4 px-4 text-center">${badgeHtml}</td>
            <td class="py-4 px-4 text-right space-x-1 space-y-1">
                ${a.status === 'verifikasi_berkas' ? `
                    <button onclick="adminApproveApp('${a.registration_number}')" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs shadow transition">Setujui</button>
                    <button onclick="adminRejectApp('${a.registration_number}')" class="bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold px-3 py-1.5 rounded-lg text-xs transition">Tolak</button>
                ` : ''}
                <button onclick="openAdminDocModal('${a.registration_number}')" class="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs shadow transition inline-flex items-center gap-1" title="Upload dan kirim file resmi ke peserta">
                    <i class="fa-solid fa-cloud-arrow-up"></i><span>Kirim Dokumen</span>
                </button>
                <button onclick="adminEditNomorSurat('${a.registration_number}')" class="bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold px-2.5 py-1.5 rounded-lg text-xs transition inline-flex items-center gap-1" title="Edit Nomor Surat Balasan Resmi">
                    <i class="fa-solid fa-pen-to-square text-amber-600"></i><span>Edit No. Surat</span>
                </button>
                ${a.surat_balasan_number ? `
                    <button onclick="openSuratModal('${a.registration_number}')" class="bg-blue-100 hover:bg-blue-200 text-blue-900 font-bold px-2.5 py-1.5 rounded-lg text-xs transition inline-flex items-center gap-1" title="Lihat Lembar Surat Balasan Resmi">
                        <i class="fa-solid fa-file-lines text-blue-700"></i><span>Lihat Surat</span>
                    </button>
                ` : ''}
                ${!a.certificate ? `
                    <button onclick="openEvaluationModal('${a.registration_number}')" class="bg-amber-600 hover:bg-amber-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs shadow transition">Input Nilai</button>
                ` : `
                    <button onclick="openCertificateModal('${a.registration_number}')" class="bg-blue-900 hover:bg-blue-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition">Sertifikat Digital</button>
                `}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function adminApproveApp(regNo) {
    if (!state.currentUser || state.currentUser.role !== 'admin') {
        showAlert("Hanya Admin Disnaker yang berhak menyetujui dan menerbitkan surat balasan.", "Akses Dibatasi");
        return;
    }
    const app = state.applications.find(a => a.registration_number === regNo);
    if (!app) return;

    const now = new Date();
    const romanMonths = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const romanMonth = romanMonths[now.getMonth()];
    const year = now.getFullYear();
    const yyyyMmDd = `${year}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const defaultNomor = app.surat_balasan_number || `560/${Math.floor(100 + Math.random() * 899)}/DISNAKERTRANS/${romanMonth}/${year}`;
    const inputNomor = prompt(`[WAJIB] Masukkan Nomor Surat Balasan Resmi Disnakertrans Sulsel untuk ${app.applicant_name}:\n(Format: 560/XXX/DISNAKERTRANS/${romanMonth}/${year})`, defaultNomor);

    if (inputNomor === null) {
        // Dibatalkan Admin
        return;
    }
    if (!inputNomor.trim()) {
        showAlert("Persetujuan dibatalkan: Nomor Surat Balasan resmi wajib diisi oleh Admin.", "Nomor Surat Wajib");
        return;
    }

    app.status = "disetujui";
    app.surat_balasan_number = inputNomor.trim();
    app.surat_balasan_date = yyyyMmDd;
    app.timeline.push({
        time: now.toLocaleString('id-ID', { timeZone: 'Asia/Makassar' }) + ' WITA',
        title: "Permohonan Disetujui Pimpinan",
        note: `Surat balasan resmi telah diterbitkan pada ${formatTanggalIndo(yyyyMmDd)} dengan Nomor: ${app.surat_balasan_number}.`,
        actor: state.currentUser.name || "Admin Disnakertrans"
    });

    if (state.supabase && state.isSupabaseConnected) {
        state.supabase.from('applications').update({
            status: 'disetujui',
            surat_balasan_number: app.surat_balasan_number,
            surat_balasan_date: app.surat_balasan_date
        }).eq('registration_number', regNo).then(({ error }) => {
            if (error) console.error("Supabase approve update error:", error);
        });
    }

    state.save();
    renderAdminTable();
    showAlert(`Permohonan ${regNo} atas nama ${app.applicant_name} telah disetujui.\nNomor Surat Balasan: ${app.surat_balasan_number}\nTanggal: ${formatTanggalIndo(yyyyMmDd)}.`, "Persetujuan Berhasil");
}

function adminEditNomorSurat(regNo) {
    if (!state.currentUser || state.currentUser.role !== 'admin') {
        showAlert("Hanya Admin yang berhak mengedit nomor surat resmi.", "Akses Dibatasi");
        return;
    }
    const app = state.applications.find(a => a.registration_number === regNo);
    if (!app) return;

    const now = new Date();
    const romanMonths = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const romanMonth = romanMonths[now.getMonth()];
    const year = now.getFullYear();
    const currentNum = app.surat_balasan_number || `560/124/DISNAKERTRANS/${romanMonth}/${year}`;

    const newNumber = prompt(`[WAJIB] Edit Nomor Surat Balasan Resmi untuk ${app.applicant_name} (${regNo}):`, currentNum);
    if (newNumber === null) return;
    if (!newNumber.trim()) {
        showAlert("Nomor surat tidak boleh kosong.", "Peringatan");
        return;
    }

    app.surat_balasan_number = newNumber.trim();
    if (!app.surat_balasan_date) {
        app.surat_balasan_date = `${year}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    }

    const tglDefault = app.surat_balasan_date;
    const tglBaru = prompt(`Ubah Tanggal Surat Balasan (Format: YYYY-MM-DD):`, tglDefault);
    if (tglBaru && tglBaru.trim()) {
        app.surat_balasan_date = tglBaru.trim();
    }

    app.timeline.push({
        time: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Makassar' }) + ' WITA',
        title: "Pembaruan Nomor Surat Balasan",
        note: `Nomor surat balasan resmi diperbarui oleh Admin menjadi: ${app.surat_balasan_number} (Tanggal: ${formatTanggalIndo(app.surat_balasan_date)}).`,
        actor: state.currentUser.name || "Admin Disnakertrans"
    });

    if (state.supabase && state.isSupabaseConnected) {
        state.supabase.from('applications').update({
            surat_balasan_number: app.surat_balasan_number,
            surat_balasan_date: app.surat_balasan_date
        }).eq('registration_number', app.registration_number).then(({ error }) => {
            if (error) console.error("Supabase update error:", error);
        });
    }

    state.save();
    renderAdminTable();
    showAlert(`Nomor surat balasan untuk ${app.applicant_name} berhasil disimpan:\n${app.surat_balasan_number}`, "Berhasil Diperbarui");
}

function adminRejectApp(regNo) {
    const reason = prompt("Masukkan alasan penolakan/revisi:", "Berkas pengantar belum berstempel basah universitas.");
    if (!reason) return;

    const app = state.applications.find(a => a.registration_number === regNo);
    if (!app) return;

    app.status = "ditolak";
    app.timeline.push({
        time: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Makassar' }) + ' WITA',
        title: "Permohonan Perlu Perbaikan / Ditolak",
        note: reason,
        actor: "Staf Verifikator TU"
    });

    state.save();
    renderAdminTable();
    showAlert(`Permohonan ${regNo} telah ditolak dengan catatan: ${reason}`, "Penolakan Dicatat");
}

function openEvaluationModal(regNo) {
    if (!state.currentUser || state.currentUser.role !== 'admin') {
        showAlert("Hanya Admin Disnaker yang berhak memberikan nilai dan menerbitkan sertifikat.", "Akses Dibatasi");
        return;
    }
    const app = state.applications.find(a => a.registration_number === regNo);
    if (!app) return;

    document.getElementById('eval-modal-applicant-name').innerText = app.applicant_name;
    document.getElementById('eval-modal-reg-no').value = app.registration_number;
    document.getElementById('modal-input-penilaian').classList.remove('hidden');
}

function closeEvaluationModal() {
    document.getElementById('modal-input-penilaian').classList.add('hidden');
}

async function submitEvaluationAndIssueCertificate(e) {
    e.preventDefault();
    if (!state.currentUser || state.currentUser.role !== 'admin') {
        showAlert("Hanya Admin Disnaker yang berhak memberikan nilai.", "Akses Ditolak");
        return;
    }
    const regNo = document.getElementById('eval-modal-reg-no').value;
    const app = state.applications.find(a => a.registration_number === regNo);
    if (!app) return;

    const nDisiplin = parseFloat(document.getElementById('input-eval-disiplin').value) || 95;
    const nKerjasama = parseFloat(document.getElementById('input-eval-kerjasama').value) || 95;
    const nInisiatif = parseFloat(document.getElementById('input-eval-inisiatif').value) || 95;
    const nSikap = parseFloat(document.getElementById('input-eval-sikap').value) || 95;
    const nTanggungJawab = parseFloat(document.getElementById('input-eval-tanggungjawab').value) || 95;

    const avg = ((nDisiplin + nKerjasama + nInisiatif + nSikap + nTanggungJawab) / 5).toFixed(1);
    let predikat = "SANGAT BAIK";
    if (avg < 60) predikat = "KURANG";
    else if (avg < 75) predikat = "CUKUP";
    else if (avg < 90) predikat = "BAIK";

    const issueDateStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    app.evaluation = {
        discipline: nDisiplin,
        cooperation: nKerjasama,
        initiative: nInisiatif,
        attitude: nSikap,
        responsibility: nTanggungJawab,
        average: avg,
        predicate: predikat,
        mentor_name: "SURIAMMA, SH, M.Si",
        mentor_position: "Kepala Sub Bagian Umum Dinas Tenaga Kerja dan Transmigrasi Provinsi Sulawesi Selatan",
        mentor_rank: "Pembina (IV/a)",
        mentor_nip: "19780712 200212 2 011",
        evaluated_at: issueDateStr
    };

    const certSeq = String(Math.floor(100 + Math.random() * 899)).padStart(5, '0');
    app.certificate = {
        number: `CERT/MAG/2026/${certSeq}`,
        qr_code: `VERIF-SULSEL-560-MAG-${certSeq}-${app.applicant_name.replace(/\s+/g, '').toUpperCase()}`,
        head_officer: "Dr. Jayadi Nas, S.Sos, M.Si",
        head_rank: "Pembina Utama Muda",
        head_nip: "19710501 199803 1 004",
        head_title: "KEPALA DINAS TENAGA KERJA DAN TRANSMIGRASI PROVINSI SULAWESI SELATAN",
        issue_date: issueDateStr
    };

    const certFileInput = document.getElementById('input-eval-cert-file');
    if (certFileInput && certFileInput.files && certFileInput.files[0]) {
        try {
            const file = certFileInput.files[0];
            const dataUrl = await readFileAsDataURL(file);
            app.uploaded_certificate = {
                name: file.name,
                url: dataUrl,
                uploaded_at: issueDateStr
            };
        } catch (err) {
            console.warn("Gagal membaca file sertifikat:", err);
        }
    }

    app.status = "selesai";
    app.timeline.push({
        time: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Makassar' }) + ' WITA',
        title: "Sertifikat Magang & Transkrip Terbit",
        note: `Nomor Sertifikat: ${app.certificate.number} dengan nilai rata-rata ${avg} (${predikat}).` + (app.uploaded_certificate ? ` File sertifikat (${app.uploaded_certificate.name}) telah diunggah oleh Admin.` : ''),
        actor: "Pembimbing & Kepala Dinas"
    });

    state.save();
    closeEvaluationModal();
    renderAdminTable();
    showAlert(`Sertifikat Resmi dan Transkrip Nilai untuk ${app.applicant_name} berhasil diterbitkan!\nNomor: ${app.certificate.number}`, "Sertifikat Berhasil Diterbitkan", () => {
        openCertificateModal(regNo);
    });
}

// ==============================================================================
// 12. LOGBOOK & FEEDBACK PESERTA
// ==============================================================================
function addLogbookEntry(e) {
    e.preventDefault();
    const title = document.getElementById('log-title').value.trim();
    const date = document.getElementById('log-date').value;

    const newLog = {
        id: Date.now(),
        date: date || new Date().toLocaleDateString('id-ID'),
        title: title,
        status: "Menunggu Verifikasi"
    };

    state.logbooks.unshift(newLog);
    state.save();
    e.target.reset();
    renderLogbooks();
    showAlert("Catatan logbook berhasil ditambahkan dan menunggu paraf pembimbing.", "Logbook Tersimpan");
}

function renderLogbooks() {
    const list = document.getElementById('logbook-list');
    if (!list) return;
    list.innerHTML = '';
    state.logbooks.forEach(l => {
        const item = document.createElement('div');
        item.className = "flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs";
        item.innerHTML = `
            <div>
                <strong class="text-slate-900 block text-sm">${l.title}</strong>
                <span class="text-slate-500">${l.date}</span>
            </div>
            <span class="px-2.5 py-1 rounded-full font-bold ${l.status === 'Terverifikasi' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                ${l.status}
            </span>
        `;
        list.appendChild(item);
    });
}

function handleFeedbackSubmit(e) {
    e.preventDefault();
    showAlert("Terima kasih atas ulasan Anda. Masukan ini menjadi bagian dari Indeks Kepuasan Masyarakat (IKM) Disnakertrans Sulsel.", "Evaluasi Diterima");
    e.target.reset();
}

// ==============================================================================
// 13. MODAL ALERT SISTEM & KONFIGURASI SUPABASE
// ==============================================================================
function showAlert(message, title = "Informasi Layanan", callback = null) {
    document.getElementById('sys-modal-title').innerText = title;
    document.getElementById('sys-modal-message').innerText = message;
    const modal = document.getElementById('modal-system-alert');
    modal.classList.remove('hidden');

    const okBtn = document.getElementById('sys-modal-btn');
    okBtn.onclick = () => {
        modal.classList.add('hidden');
        if (typeof callback === 'function') callback();
    };
}

function closeSystemAlert() {
    document.getElementById('modal-system-alert').classList.add('hidden');
}

function openSupabaseModal() {
    document.getElementById('supabase-url-input').value = localStorage.getItem('supabase_url') || window.SUPABASE_URL || 'https://wnouqolivmlpcaesmusb.supabase.co';
    document.getElementById('supabase-key-input').value = localStorage.getItem('supabase_key') || window.SUPABASE_ANON_KEY || 'sb_publishable_F_iaW6gj63vYlO8T8m5p0g_cu7hCEhb';
    document.getElementById('modal-supabase-config').classList.remove('hidden');
}

function closeSupabaseModal() {
    document.getElementById('modal-supabase-config').classList.add('hidden');
}

function saveSupabaseConfig(e) {
    e.preventDefault();
    const url = document.getElementById('supabase-url-input').value.trim();
    const key = document.getElementById('supabase-key-input').value.trim();

    if (url && key) {
        localStorage.setItem('supabase_url', url);
        localStorage.setItem('supabase_key', key);
        state.initSupabase();
        closeSupabaseModal();
        showAlert("Koneksi Supabase berhasil disimpan! Sistem akan menyinkronkan data dengan tabel PostgreSQL Anda.", "Supabase Terhubung");
    } else {
        localStorage.removeItem('supabase_url');
        localStorage.removeItem('supabase_key');
        state.isSupabaseConnected = false;
        state.updateConnectionStatusBadge();
        closeSupabaseModal();
        showAlert("Konfigurasi dihapus. Aplikasi kembali menggunakan data lokal yang tersimpan di peramban.", "Mode Lokal Aktif");
    }
}

// Generator QR Code
function generateQrCode(elementId, text) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.innerHTML = '';
    if (window.QRCode) {
        new QRCode(el, {
            text: text,
            width: 72,
            height: 72,
            colorDark: "#0B2545",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.M
        });
    } else {
        el.innerText = "[QR VALID]";
    }
}

// ==============================================================================
// 14. SISTEM LOGIN (LOADING SCREEN + AUTH GATE + MODAL) + MANAJEMEN UNIT ADMIN
// ==============================================================================
function initSplashAndAuthGate() {
    const splash = document.getElementById('splash-loading-screen');
    const authGate = document.getElementById('auth-gate-screen');

    if (!state.currentUser && authGate) {
        authGate.classList.remove('hidden');
    }

    if (splash) {
        setTimeout(() => {
            splash.classList.add('opacity-0');
            setTimeout(() => {
                splash.classList.add('hidden');
            }, 450);
        }, 1600);
    }
}

function switchGateRole(role) {
    const tabPeserta = document.getElementById('gate-tab-peserta');
    const tabAdmin = document.getElementById('gate-tab-admin');
    const pesertaWrapper = document.getElementById('gate-peserta-wrapper');
    const formAdmin = document.getElementById('gate-form-admin');

    if (role === 'admin') {
        tabAdmin.className = "py-2.5 rounded-lg bg-white text-slate-900 shadow-sm transition";
        tabPeserta.className = "py-2.5 rounded-lg text-slate-600 hover:text-slate-900 transition";
        formAdmin.classList.remove('hidden');
        pesertaWrapper.classList.add('hidden');
    } else {
        tabPeserta.className = "py-2.5 rounded-lg bg-white text-blue-700 shadow-sm transition";
        tabAdmin.className = "py-2.5 rounded-lg text-slate-600 hover:text-slate-900 transition";
        pesertaWrapper.classList.remove('hidden');
        formAdmin.classList.add('hidden');
    }
}

function switchGatePesertaMode(mode) {
    const btnLogin = document.getElementById('gate-peserta-btn-login');
    const btnReg = document.getElementById('gate-peserta-btn-register');
    const formLogin = document.getElementById('gate-form-peserta');
    const formReg = document.getElementById('gate-form-peserta-register');

    if (mode === 'register') {
        btnReg.className = "font-bold text-blue-700 border-b-2 border-blue-700 pb-1 -mb-2.5 transition";
        btnLogin.className = "font-semibold text-slate-500 hover:text-blue-700 pb-1 -mb-2.5 transition";
        formReg.classList.remove('hidden');
        formLogin.classList.add('hidden');
    } else {
        btnLogin.className = "font-bold text-blue-700 border-b-2 border-blue-700 pb-1 -mb-2.5 transition";
        btnReg.className = "font-semibold text-slate-500 hover:text-blue-700 pb-1 -mb-2.5 transition";
        formLogin.classList.remove('hidden');
        formReg.classList.add('hidden');
    }
}

function switchModalPesertaMode(mode) {
    const btnLogin = document.getElementById('modal-peserta-btn-login');
    const btnReg = document.getElementById('modal-peserta-btn-register');
    const formLogin = document.getElementById('form-login-peserta');
    const formReg = document.getElementById('form-register-peserta');

    if (mode === 'register') {
        btnReg.className = "font-bold text-blue-700 border-b-2 border-blue-700 pb-1 -mb-2.5 transition";
        btnLogin.className = "font-semibold text-slate-500 hover:text-blue-700 pb-1 -mb-2.5 transition";
        formReg.classList.remove('hidden');
        formLogin.classList.add('hidden');
    } else {
        btnLogin.className = "font-bold text-blue-700 border-b-2 border-blue-700 pb-1 -mb-2.5 transition";
        btnReg.className = "font-semibold text-slate-500 hover:text-blue-700 pb-1 -mb-2.5 transition";
        formLogin.classList.remove('hidden');
        formReg.classList.add('hidden');
    }
}

function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const icon = btn ? btn.querySelector('i') : null;
    if (input.type === 'password') {
        input.type = 'text';
        if (icon) {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    } else {
        input.type = 'password';
        if (icon) {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }
}

async function processPesertaRegister(email, nama, nim, instansi, password) {
    if (!email || !nama || !nim || !instansi || !password) {
        showAlert("Harap lengkapi Email, Nama Lengkap, NIM, Asal Instansi, dan Password.", "Data Wajib Diisi");
        return false;
    }

    // Cek duplikat lokal maupun di Supabase
    if (state.supabase) {
        try {
            const { data: existingRemote } = await state.supabase
                .from('peserta_accounts')
                .select('email, nim')
                .or(`email.eq.${email},nim.eq.${nim}`);
            if (existingRemote && existingRemote.length > 0) {
                showAlert("Email atau NIM ini sudah terdaftar di database. Silakan langsung masuk.", "Akun Sudah Terdaftar");
                return false;
            }
        } catch (err) {
            console.warn("Cek duplikat Supabase fallback lokal:", err);
        }
    }

    const exists = state.pesertaAccounts.find(acc =>
        acc.email.toLowerCase() === email.toLowerCase() || acc.nim === nim
    );
    if (exists) {
        showAlert("Email atau NIM ini sudah terdaftar. Silakan masuk menggunakan tab 'Masuk Akun'.", "Akun Sudah Ada");
        return false;
    }

    const newAccount = {
        id: (crypto && crypto.randomUUID) ? crypto.randomUUID() : 'usr-' + Date.now(),
        name: nama,
        nim: nim,
        institution: instansi,
        email: email,
        password: password,
        created_at: new Date().toISOString()
    };

    // Simpan ke database Supabase (tabel peserta_accounts & Supabase Auth)
    if (state.supabase) {
        try {
            await state.supabase.from('peserta_accounts').insert([{
                name: nama,
                nim: nim,
                institution: instansi,
                email: email,
                password: password
            }]);
            await state.supabase.auth.signUp({
                email,
                password,
                options: { data: { full_name: nama, nim: nim, institution: instansi, role: 'peserta' } }
            });
        } catch (err) {
            console.warn("Supabase insert peserta_accounts fallback lokal:", err);
        }
    }

    state.pesertaAccounts.push(newAccount);
    state.save();
    return true;
}

async function handleGatePesertaRegister(e) {
    e.preventDefault();
    const email = document.getElementById('gate-reg-email').value.trim();
    const nama = document.getElementById('gate-reg-nama').value.trim();
    const nim = document.getElementById('gate-reg-nim').value.trim();
    const instansi = document.getElementById('gate-reg-univ').value.trim();
    const pass = document.getElementById('gate-reg-pass').value.trim();

    const ok = await processPesertaRegister(email, nama, nim, instansi, pass);
    if (!ok) return;

    e.target.reset();
    switchGatePesertaMode('login');
    const loginEmailEl = document.getElementById('gate-peserta-email');
    const loginPassEl = document.getElementById('gate-peserta-pass');
    if (loginEmailEl) loginEmailEl.value = email;
    if (loginPassEl) loginPassEl.value = '';
    showAlert(`Akun atas nama ${nama} (${instansi}) berhasil dibuat dan disimpan ke database!\n\nSilakan masukkan ulang Email dan Password Anda untuk masuk.`, "Akun Berhasil Dibuat");
}

async function handleModalPesertaRegister(e) {
    e.preventDefault();
    const email = document.getElementById('modal-reg-email').value.trim();
    const nama = document.getElementById('modal-reg-nama').value.trim();
    const nim = document.getElementById('modal-reg-nim').value.trim();
    const instansi = document.getElementById('modal-reg-univ').value.trim();
    const pass = document.getElementById('modal-reg-pass').value.trim();

    const ok = await processPesertaRegister(email, nama, nim, instansi, pass);
    if (!ok) return;

    e.target.reset();
    switchModalPesertaMode('login');
    const loginEmailEl = document.getElementById('login-peserta-email');
    const loginPassEl = document.getElementById('login-peserta-pass');
    if (loginEmailEl) loginEmailEl.value = email;
    if (loginPassEl) loginPassEl.value = '';
    showAlert(`Akun atas nama ${nama} berhasil dibuat dan disimpan ke database!\n\nSilakan masukkan ulang Email dan Password Anda untuk masuk.`, "Akun Berhasil Dibuat");
}

async function processPesertaAuth(email, password) {
    if (!email || !password) {
        showAlert("Harap masukkan Email dan Password.", "Data Belum Lengkap");
        return false;
    }

    // 1. Cek di daftar akun peserta lokal
    let registeredAcc = state.pesertaAccounts.find(acc =>
        acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
    );

    // 2. Jika tidak ketemu lokal & Supabase aktif, cek langsung ke tabel peserta_accounts Supabase
    if (!registeredAcc && state.supabase) {
        try {
            const { data, error } = await state.supabase
                .from('peserta_accounts')
                .select('*')
                .eq('email', email)
                .eq('password', password)
                .maybeSingle();
            if (!error && data) {
                registeredAcc = data;
                if (!state.pesertaAccounts.find(a => a.email.toLowerCase() === data.email.toLowerCase())) {
                    state.pesertaAccounts.push(data);
                }
            }
        } catch (err) {
            console.warn("Query peserta_accounts Supabase gagal:", err);
        }
    }

    // 3. Cek juga Supabase Auth (jika sudah terdaftar di Auth)
    if (!registeredAcc && state.supabase && email.includes('@')) {
        try {
            const { data, error } = await state.supabase.auth.signInWithPassword({ email, password });
            if (!error && data?.user) {
                const meta = data.user.user_metadata || {};
                registeredAcc = {
                    name: meta.full_name || email.split('@')[0],
                    nim: meta.nim || '-',
                    institution: meta.institution || 'Perguruan Tinggi Terdaftar',
                    email: email
                };
            }
        } catch (err) {
            console.warn("Supabase auth peserta:", err);
        }
    }

    if (!registeredAcc) {
        showAlert("Email belum terdaftar atau Password salah.\n\nJika belum memiliki akun, silakan klik '+ Buat Akun Baru' terlebih dahulu.", "Login Gagal");
        return false;
    }

    // Hubungkan otomatis dengan pengajuan & sertifikat peserta (berdasarkan email / NIM / nama)
    const matchedApp = state.applications.find(a =>
        (a.email && a.email.toLowerCase() === registeredAcc.email.toLowerCase()) ||
        (registeredAcc.nim && a.applicant_id_number === registeredAcc.nim)
    );

    state.currentUser = {
        role: 'peserta',
        name: registeredAcc.name,
        identifier: registeredAcc.nim,
        email: registeredAcc.email,
        regNo: matchedApp ? matchedApp.registration_number : '-',
        institution: registeredAcc.institution,
        major: matchedApp ? matchedApp.major : 'Peserta Magang / Riset',
        status: matchedApp ? matchedApp.status : 'aktif'
    };
    state.save();
    updateAuthNavbarUI();
    prefillApplicationForms();
    renderCertificatesList();
    return true;
}

async function handleGatePesertaLogin(e) {
    e.preventDefault();
    const email = document.getElementById('gate-peserta-email').value.trim();
    const pass = document.getElementById('gate-peserta-pass').value.trim();

    const ok = await processPesertaAuth(email, pass);
    if (!ok) return;

    document.getElementById('auth-gate-screen').classList.add('hidden');
    e.target.reset();
    switchTab('beranda');
}

async function handleGateAdminLogin(e) {
    e.preventDefault();
    const email = document.getElementById('gate-admin-email').value.trim();
    const password = document.getElementById('gate-admin-pass').value.trim();

    const ok = await processAdminAuth(email, password);
    if (!ok) return;

    document.getElementById('auth-gate-screen').classList.add('hidden');
    e.target.reset();
    switchTab('dashboard-admin');
}

function openLoginModal(defaultRole = 'peserta') {
    switchLoginRole(defaultRole);
    document.getElementById('modal-login').classList.remove('hidden');
}

function closeLoginModal() {
    document.getElementById('modal-login').classList.add('hidden');
}

function switchLoginRole(role) {
    const tabPeserta = document.getElementById('login-tab-peserta');
    const tabAdmin = document.getElementById('login-tab-admin');
    const pesertaWrapper = document.getElementById('modal-peserta-wrapper');
    const formAdmin = document.getElementById('form-login-admin');

    if (role === 'admin') {
        tabAdmin.className = "py-2 rounded-lg bg-white text-slate-900 shadow-sm transition";
        tabPeserta.className = "py-2 rounded-lg text-slate-600 hover:text-slate-900 transition";
        formAdmin.classList.remove('hidden');
        pesertaWrapper.classList.add('hidden');
    } else {
        tabPeserta.className = "py-2 rounded-lg bg-white text-blue-700 shadow-sm transition";
        tabAdmin.className = "py-2 rounded-lg text-slate-600 hover:text-slate-900 transition";
        pesertaWrapper.classList.remove('hidden');
        formAdmin.classList.add('hidden');
    }
}

async function handlePesertaLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-peserta-email').value.trim();
    const pass = document.getElementById('login-peserta-pass').value.trim();

    const ok = await processPesertaAuth(email, pass);
    if (!ok) return;

    closeLoginModal();
    const authGate = document.getElementById('auth-gate-screen');
    if (authGate) authGate.classList.add('hidden');
    e.target.reset();
    switchTab('dashboard-peserta');
}

async function processAdminAuth(email, password) {
    const inputEmail = (email || '').trim().toLowerCase();
    const inputPass = (password || '').trim();
    let authenticated = false;
    let matchedAdmin = (state.adminAccounts || []).find(a => 
        (a.email.toLowerCase() === inputEmail || (inputEmail === 'admin' && a.email.toLowerCase().includes('admin'))) && 
        a.password === inputPass
    );

    if (matchedAdmin) {
        authenticated = true;
    } else if ((inputEmail === 'admin@disnaker.sulsel.go.id' || inputEmail === 'admin') && inputPass === 'admin123') {
        matchedAdmin = {
            id: 'admin-default',
            name: 'Operator Admin Disnaker',
            email: 'admin@disnaker.sulsel.go.id',
            password: 'admin123'
        };
        authenticated = true;
    }

    if (state.supabase && inputEmail.includes('@')) {
        try {
            const { data, error } = await state.supabase.auth.signInWithPassword({ email: inputEmail, password: inputPass });
            if (!error && data?.user) {
                authenticated = true;
                if (!matchedAdmin) {
                    matchedAdmin = {
                        id: data.user.id,
                        name: data.user.user_metadata?.name || 'Operator Admin Disnaker',
                        email: inputEmail,
                        password: inputPass
                    };
                }
            }
        } catch (err) {
            console.warn("Supabase auth fallback ke kredensial lokal:", err);
        }
    }

    if (!authenticated || !matchedAdmin) {
        showAlert("Email atau Password Admin salah.", "Akses Ditolak");
        return false;
    }

    state.currentUser = {
        role: 'admin',
        id: matchedAdmin.id,
        name: matchedAdmin.name,
        email: matchedAdmin.email
    };
    state.save();
    updateAuthNavbarUI();
    return true;
}

async function handleAdminLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-admin-email').value.trim();
    const password = document.getElementById('login-admin-pass').value.trim();

    const ok = await processAdminAuth(email, password);
    if (!ok) return;

    closeLoginModal();
    const authGate = document.getElementById('auth-gate-screen');
    if (authGate) authGate.classList.add('hidden');
    e.target.reset();
    switchTab('dashboard-admin');
}

async function logoutUser() {
    if (state.supabase) {
        try { await state.supabase.auth.signOut(); } catch (e) {}
    }
    state.currentUser = null;
    state.save();
    updateAuthNavbarUI();
    switchTab('beranda');
    const authGate = document.getElementById('auth-gate-screen');
    if (authGate) authGate.classList.remove('hidden');
    showAlert("Anda telah keluar dari sistem.", "Logout Berhasil");
}

function updateAuthNavbarUI() {
    const pesertaLabel = document.getElementById('nav-label-peserta');
    const adminLabel = document.getElementById('nav-label-admin');
    const adminBtn = document.getElementById('nav-btn-admin');
    const mobileAdminBtn = document.getElementById('mobile-btn-admin');
    const isPeserta = state.currentUser && state.currentUser.role === 'peserta';

    if (pesertaLabel) {
        pesertaLabel.innerText = isPeserta
            ? state.currentUser.name
            : 'Peserta';
    }
    if (adminBtn) {
        adminBtn.classList.toggle('hidden', !!isPeserta);
    }
    if (mobileAdminBtn) {
        mobileAdminBtn.classList.toggle('hidden', !!isPeserta);
    }
    if (adminLabel) {
        adminLabel.innerText = (state.currentUser && state.currentUser.role === 'admin')
            ? 'Panel Admin'
            : 'Admin';
    }
}

function renderPesertaDashboardHeader() {
    if (!state.currentUser || state.currentUser.role !== 'peserta') return;
    const nameEl = document.getElementById('peserta-dash-name');
    const metaEl = document.getElementById('peserta-dash-meta');
    if (nameEl) nameEl.innerText = state.currentUser.name;
    if (metaEl) metaEl.innerText = `NIM: ${state.currentUser.identifier} • ${state.currentUser.institution} • ${state.currentUser.major || 'Peserta Magang / Riset'}`;

    // Render file resmi yang diupload/dikirim oleh Admin
    const uploadedContainer = document.getElementById('peserta-uploaded-files');
    if (uploadedContainer) {
        uploadedContainer.innerHTML = '';
        const myApp = findCurrentPesertaApplication(false);
        if (myApp) {
            if (myApp.uploaded_surat_balasan) {
                const s = myApp.uploaded_surat_balasan;
                const card = document.createElement('div');
                card.className = "bg-blue-50 border border-blue-300 rounded-2xl p-3 flex items-center justify-between shadow-sm";
                card.innerHTML = `
                    <div class="pr-2">
                        <p class="text-xs font-bold text-blue-950 flex items-center"><i class="fa-solid fa-file-contract mr-1.5 text-blue-700"></i> File Surat Balasan (Upload Admin)</p>
                        <p class="text-[11px] text-blue-800 font-mono mt-0.5">${s.name} • ${s.uploaded_at || 'Resmi'}</p>
                    </div>
                    <a href="${s.url}" download="${s.name}" class="bg-blue-900 hover:bg-blue-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs shadow transition flex items-center gap-1 shrink-0">
                        <i class="fa-solid fa-download"></i><span>Unduh</span>
                    </a>
                `;
                uploadedContainer.appendChild(card);
            }
            if (myApp.uploaded_certificate) {
                const c = myApp.uploaded_certificate;
                const card = document.createElement('div');
                card.className = "bg-amber-50 border border-amber-300 rounded-2xl p-3 flex items-center justify-between shadow-sm";
                card.innerHTML = `
                    <div class="pr-2">
                        <p class="text-xs font-bold text-amber-950 flex items-center"><i class="fa-solid fa-award mr-1.5 text-amber-700"></i> File Sertifikat Resmi (Upload Admin)</p>
                        <p class="text-[11px] text-amber-800 font-mono mt-0.5">${c.name} • ${c.uploaded_at || 'Resmi'}</p>
                    </div>
                    <a href="${c.url}" download="${c.name}" class="bg-amber-600 hover:bg-amber-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs shadow transition flex items-center gap-1 shrink-0">
                        <i class="fa-solid fa-download"></i><span>Unduh</span>
                    </a>
                `;
                uploadedContainer.appendChild(card);
            }
        }
    }
}

function findCurrentPesertaApplication(requireCert = false) {
    if (!state.currentUser || state.currentUser.role !== 'peserta') return null;
    const uEmail = (state.currentUser.email || '').trim().toLowerCase();
    const uId = (state.currentUser.identifier || '').trim().toLowerCase();
    const uName = (state.currentUser.name || '').trim().toLowerCase();

    const pool = requireCert
        ? state.applications.filter(a => !!a.certificate || !!a.uploaded_certificate)
        : state.applications;

    let match = null;
    if (uEmail) {
        match = pool.find(a => (a.email || '').trim().toLowerCase() === uEmail);
    }
    if (!match && uName) {
        match = pool.find(a => {
            const aName = (a.applicant_name || '').trim().toLowerCase();
            const aId = (a.applicant_id_number || '').trim().toLowerCase();
            return aName === uName && (!uId || !aId || aId === uId);
        });
    }
    return match;
}

function openMySurat() {
    if (!state.currentUser || state.currentUser.role !== 'peserta') {
        openSuratModal('MAG-2026-00125');
        return;
    }
    const myApp = findCurrentPesertaApplication(false);
    if (!myApp) {
        showAlert("Belum ada pengajuan magang atau riset atas nama akun Anda. Silakan ajukan permohonan terlebih dahulu melalui menu Magang / Penelitian.", "Surat Balasan Belum Tersedia");
        return;
    }

    if (myApp.uploaded_surat_balasan && !myApp.surat_balasan_number) {
        const downloadLink = document.createElement('a');
        downloadLink.href = myApp.uploaded_surat_balasan.url;
        downloadLink.download = myApp.uploaded_surat_balasan.name;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        showAlert(`File Surat Balasan "${myApp.uploaded_surat_balasan.name}" dari Admin sedang diunduh.`, "Unduh Surat Balasan");
        return;
    }

    openSuratModal(myApp.registration_number);
}

function openMyCertificate() {
    if (!state.currentUser || state.currentUser.role !== 'peserta') {
        openCertificateModal('MAG-2026-00125');
        return;
    }
    const myApp = findCurrentPesertaApplication(true);
    if (!myApp) {
        showAlert("Sertifikat Anda belum diterbitkan atau diunggah oleh Admin. Penilaian dan penerbitan sertifikat dilakukan oleh Admin setelah masa magang/riset selesai.", "Sertifikat Belum Tersedia");
        return;
    }

    if (myApp.uploaded_certificate && !myApp.certificate) {
        const downloadLink = document.createElement('a');
        downloadLink.href = myApp.uploaded_certificate.url;
        downloadLink.download = myApp.uploaded_certificate.name;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        showAlert(`File Sertifikat resmi "${myApp.uploaded_certificate.name}" dari Admin sedang diunduh.`, "Unduh Sertifikat");
        return;
    }

    openCertificateModal(myApp.registration_number);
}

// --- CRUD Unit / Bidang oleh Admin ---
function renderAdminUnitsTable() {
    const tbody = document.getElementById('admin-units-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (state.units.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center py-8 text-slate-500 text-xs">
                    Belum ada unit/bidang yang ditambahkan. Klik <strong>"+ Tambah Unit / Bidang"</strong> di atas untuk mengisi data.
                </td>
            </tr>`;
        return;
    }

    state.units.forEach(u => {
        const badgeClass = u.status === 'Menerima'
            ? 'bg-emerald-100 text-emerald-800'
            : u.status === 'Kuota Terbatas'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-rose-100 text-rose-800';

        const tr = document.createElement('tr');
        tr.className = "border-b border-slate-200 hover:bg-slate-50 transition text-xs";
        tr.innerHTML = `
            <td class="p-4">
                <span class="font-mono text-[11px] font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded">${u.code}</span>
                <strong class="block text-slate-900 text-sm mt-1">${u.name}</strong>
                <span class="text-slate-500">${u.sub_name}</span>
            </td>
            <td class="p-4 text-center font-bold">${u.quota} Orang</td>
            <td class="p-4 text-center font-bold">${u.filled} Terisi</td>
            <td class="p-4 text-center"><span class="px-2.5 py-1 rounded-full font-bold ${badgeClass}">${u.status}</span></td>
            <td class="p-4 text-right space-x-1">
                <button onclick="openUnitModal('${u.id}')" class="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1.5 rounded-lg transition">Edit</button>
                <button onclick="deleteUnit('${u.id}')" class="bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold px-3 py-1.5 rounded-lg transition">Hapus</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openUnitModal(unitId = null) {
    const titleEl = document.getElementById('unit-modal-title');
    if (unitId) {
        const u = state.units.find(x => x.id === unitId);
        if (!u) return;
        titleEl.innerText = "Edit Unit / Bidang";
        document.getElementById('unit-form-id').value = u.id;
        document.getElementById('unit-form-code').value = u.code;
        document.getElementById('unit-form-name').value = u.name;
        document.getElementById('unit-form-subname').value = u.sub_name;
        document.getElementById('unit-form-desc').value = u.description || '';
        document.getElementById('unit-form-quota').value = u.quota;
        document.getElementById('unit-form-filled').value = u.filled;
        document.getElementById('unit-form-status').value = u.status;
    } else {
        titleEl.innerText = "Tambah Unit / Bidang Magang";
        document.getElementById('unit-form-id').value = '';
        document.getElementById('unit-form-code').value = '';
        document.getElementById('unit-form-name').value = '';
        document.getElementById('unit-form-subname').value = '';
        document.getElementById('unit-form-desc').value = '';
        document.getElementById('unit-form-quota').value = 10;
        document.getElementById('unit-form-filled').value = 0;
        document.getElementById('unit-form-status').value = 'Menerima';
    }
    document.getElementById('modal-unit-form').classList.remove('hidden');
}

function closeUnitModal() {
    document.getElementById('modal-unit-form').classList.add('hidden');
}

async function saveUnitForm(e) {
    e.preventDefault();
    const id = document.getElementById('unit-form-id').value;
    const payload = {
        code: document.getElementById('unit-form-code').value.trim().toUpperCase(),
        name: document.getElementById('unit-form-name').value.trim(),
        sub_name: document.getElementById('unit-form-subname').value.trim(),
        description: document.getElementById('unit-form-desc').value.trim(),
        quota: parseInt(document.getElementById('unit-form-quota').value, 10) || 10,
        filled: parseInt(document.getElementById('unit-form-filled').value, 10) || 0,
        status: document.getElementById('unit-form-status').value
    };

    if (id) {
        const idx = state.units.findIndex(u => u.id === id);
        if (idx !== -1) state.units[idx] = { ...state.units[idx], ...payload };
        if (state.supabase) {
            await state.supabase.from('units').update(payload).eq('id', id);
        }
    } else {
        const newUnit = {
            id: (crypto && crypto.randomUUID) ? crypto.randomUUID() : 'unit-' + Date.now(),
            ...payload
        };
        state.units.push(newUnit);
        if (state.supabase) {
            await state.supabase.from('units').insert([newUnit]);
        }
    }

    state.save();
    renderAdminUnitsTable();
    renderUnitsTable();
    closeUnitModal();
    showAlert(`Unit "${payload.name}" berhasil disimpan.`, "Unit Diperbarui");
}

async function deleteUnit(unitId) {
    state.units = state.units.filter(u => u.id !== unitId);
    state.save();
    if (state.supabase) {
        await state.supabase.from('units').delete().eq('id', unitId);
    }
    renderAdminUnitsTable();
    renderUnitsTable();
    showAlert("Unit telah dihapus dari daftar.", "Unit Dihapus");
}

// ==============================================================================
// 14. PROFIL ADMIN, KELOLA AKUN ADMIN & PESERTA, SERTA UPLOAD DOKUMEN
// ==============================================================================
function switchAdminSubTab(subTab) {
    const btnLayanan = document.getElementById('admin-subtab-layanan');
    const btnProfil = document.getElementById('admin-subtab-profil');
    const viewLayanan = document.getElementById('admin-view-layanan');
    const viewProfil = document.getElementById('admin-view-profil');

    if (subTab === 'profil') {
        if (btnProfil) btnProfil.className = "px-5 py-2.5 rounded-xl text-xs font-bold bg-sulsel-navy text-white shadow transition flex items-center space-x-2";
        if (btnLayanan) btnLayanan.className = "px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition flex items-center space-x-2";
        if (viewLayanan) viewLayanan.classList.add('hidden');
        if (viewProfil) viewProfil.classList.remove('hidden');

        if (state.currentUser && state.currentUser.role === 'admin') {
            const nameInput = document.getElementById('admin-profile-name');
            const emailInput = document.getElementById('admin-profile-email');
            const passInput = document.getElementById('admin-profile-pass');
            const passConfirmInput = document.getElementById('admin-profile-pass-confirm');
            if (nameInput) nameInput.value = state.currentUser.name || '';
            if (emailInput) emailInput.value = state.currentUser.email || '';
            if (passInput) passInput.value = '';
            if (passConfirmInput) passConfirmInput.value = '';
        }
        renderAdminAccountsList();
        renderAdminPesertaAccounts();
    } else {
        if (btnLayanan) btnLayanan.className = "px-5 py-2.5 rounded-xl text-xs font-bold bg-sulsel-navy text-white shadow transition flex items-center space-x-2";
        if (btnProfil) btnProfil.className = "px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition flex items-center space-x-2";
        if (viewProfil) viewProfil.classList.add('hidden');
        if (viewLayanan) viewLayanan.classList.remove('hidden');
        renderAdminUnitsTable();
        renderAdminTable();
    }
}

async function handleAdminUpdateProfile(e) {
    e.preventDefault();
    if (!state.currentUser || state.currentUser.role !== 'admin') return;

    const newName = document.getElementById('admin-profile-name').value.trim();
    const newEmail = document.getElementById('admin-profile-email').value.trim().toLowerCase();
    const newPass = document.getElementById('admin-profile-pass').value.trim();
    const confirmPass = document.getElementById('admin-profile-pass-confirm').value.trim();

    if (newPass && newPass.length < 6) {
        showAlert("Password baru minimal 6 karakter.", "Validasi Gagal");
        return;
    }
    if (newPass && newPass !== confirmPass) {
        showAlert("Konfirmasi password baru tidak cocok.", "Validasi Gagal");
        return;
    }

    const currentEmail = (state.currentUser.email || '').toLowerCase();
    let adminAcc = state.adminAccounts.find(a => (a.email && a.email.toLowerCase() === currentEmail) || a.id === state.currentUser.id);
    if (!adminAcc) {
        adminAcc = {
            id: 'admin-' + Date.now(),
            name: newName,
            email: newEmail,
            password: newPass || 'admin123',
            created_at: new Date().toISOString()
        };
        state.adminAccounts.push(adminAcc);
    } else {
        adminAcc.name = newName;
        adminAcc.email = newEmail;
        if (newPass) adminAcc.password = newPass;
    }

    state.currentUser.name = newName;
    state.currentUser.email = newEmail;
    state.save();
    updateAuthNavbarUI();

    if (state.supabase && newPass) {
        try {
            await state.supabase.auth.updateUser({ email: newEmail, password: newPass, data: { name: newName } });
        } catch (err) {
            console.warn("Supabase update admin auth:", err);
        }
    }

    showAlert("Profil Admin berhasil diperbarui! Email dan Password baru Anda telah tersimpan.", "Profil Diperbarui");
    renderAdminAccountsList();
}

async function handleAddNewAdmin(e) {
    e.preventDefault();
    if (!state.currentUser || state.currentUser.role !== 'admin') return;

    const name = document.getElementById('new-admin-name').value.trim();
    const email = document.getElementById('new-admin-email').value.trim().toLowerCase();
    const pass = document.getElementById('new-admin-pass').value.trim();

    if (pass.length < 6) {
        showAlert("Password admin minimal 6 karakter.", "Validasi Gagal");
        return;
    }

    const exists = state.adminAccounts.find(a => a.email.toLowerCase() === email);
    if (exists) {
        showAlert(`Admin dengan email "${email}" sudah terdaftar dalam sistem.`, "Email Sudah Ada");
        return;
    }

    const newAdmin = {
        id: 'admin-' + Date.now(),
        name: name,
        email: email,
        password: pass,
        created_at: new Date().toISOString()
    };
    state.adminAccounts.push(newAdmin);
    state.save();

    if (state.supabase) {
        try {
            await state.supabase.auth.signUp({
                email,
                password: pass,
                options: { data: { name, role: 'admin' } }
            });
        } catch (err) {
            console.warn("Supabase signUp admin:", err);
        }
    }

    e.target.reset();
    renderAdminAccountsList();
    showAlert(`Akun Admin baru atas nama "${name}" (${email}) berhasil ditambahkan!`, "Admin Berhasil Ditambahkan");
}

function deleteAdminAccount(adminId) {
    if (!state.currentUser || state.currentUser.role !== 'admin') return;
    const target = state.adminAccounts.find(a => a.id === adminId);
    if (!target) return;

    if (target.email.toLowerCase() === (state.currentUser.email || '').toLowerCase()) {
        showAlert("Anda tidak dapat menghapus akun Admin yang sedang Anda gunakan saat ini.", "Operasi Ditolak");
        return;
    }

    if (state.adminAccounts.length <= 1) {
        showAlert("Minimal harus ada 1 akun Admin aktif dalam sistem.", "Operasi Ditolak");
        return;
    }

    if (!confirm(`Hapus akun Admin "${target.name}" (${target.email})?`)) return;

    state.adminAccounts = state.adminAccounts.filter(a => a.id !== adminId);
    state.save();
    renderAdminAccountsList();
    showAlert(`Akun Admin "${target.name}" berhasil dihapus.`, "Admin Dihapus");
}

function renderAdminAccountsList() {
    const listEl = document.getElementById('admin-accounts-list');
    if (!listEl) return;
    listEl.innerHTML = '';

    const currentEmail = (state.currentUser?.email || '').toLowerCase();

    state.adminAccounts.forEach(adm => {
        const isSelf = adm.email.toLowerCase() === currentEmail;
        const item = document.createElement('div');
        item.className = "flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 rounded-xl";
        item.innerHTML = `
            <div>
                <p class="font-bold text-slate-900">${adm.name} ${isSelf ? '<span class="text-[10px] bg-blue-100 text-blue-900 font-bold px-1.5 py-0.5 rounded ml-1">Akun Anda</span>' : ''}</p>
                <p class="text-slate-500 text-[11px] font-mono">${adm.email}</p>
            </div>
            ${!isSelf ? `
                <button onclick="deleteAdminAccount('${adm.id}')" class="text-rose-600 hover:text-rose-800 p-1.5 rounded-lg hover:bg-rose-50 transition" title="Hapus Admin">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            ` : '<span class="text-xs text-slate-400 font-semibold px-2">Aktif</span>'}
        `;
        listEl.appendChild(item);
    });
}

function renderAdminPesertaAccounts() {
    const tbody = document.getElementById('admin-peserta-accounts-body');
    const countEl = document.getElementById('peserta-accounts-count');
    if (!tbody) return;
    tbody.innerHTML = '';

    const accounts = state.pesertaAccounts || [];
    if (countEl) countEl.innerText = `${accounts.length} Akun`;

    if (accounts.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-6 text-center text-slate-400">Belum ada akun peserta yang terdaftar di database.</td></tr>`;
        return;
    }

    accounts.forEach(acc => {
        const tr = document.createElement('tr');
        tr.className = "border-b border-slate-100 hover:bg-slate-50 transition";
        tr.innerHTML = `
            <td class="p-3.5 font-bold text-slate-900">${acc.name}</td>
            <td class="p-3.5 font-mono text-slate-700">${acc.nim || '-'}</td>
            <td class="p-3.5 text-slate-700">${acc.institution || '-'}</td>
            <td class="p-3.5 font-mono text-slate-600">${acc.email}</td>
            <td class="p-3.5 text-right">
                <button onclick="deletePesertaAccount('${acc.email}')" class="bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold px-3 py-1.5 rounded-lg text-xs transition border border-rose-200 inline-flex items-center gap-1">
                    <i class="fa-solid fa-trash-can"></i><span>Hapus Akun</span>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function deletePesertaAccount(email) {
    if (!state.currentUser || state.currentUser.role !== 'admin') return;
    const target = state.pesertaAccounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (!target) return;

    if (!confirm(`Hapus akun peserta "${target.name}" (${target.email})?\nAkun ini tidak akan dapat login lagi ke portal.`)) return;

    state.pesertaAccounts = state.pesertaAccounts.filter(a => a.email.toLowerCase() !== email.toLowerCase());

    if (state.supabase && state.isSupabaseConnected) {
        state.supabase.from('peserta_accounts').delete().eq('email', email).then(({ error }) => {
            if (error) console.warn("Supabase delete peserta account error:", error);
        });
    }

    state.save();
    renderAdminPesertaAccounts();
    showAlert(`Akun peserta "${target.name}" (${email}) berhasil dihapus.`, "Akun Peserta Dihapus");
}

function openAdminDocModal(regNo) {
    if (!state.currentUser || state.currentUser.role !== 'admin') {
        showAlert("Hanya Admin yang berhak mengupload dan mengirim dokumen.", "Akses Dibatasi");
        return;
    }
    const app = state.applications.find(a => a.registration_number === regNo);
    if (!app) return;

    document.getElementById('admin-doc-reg-no').value = app.registration_number;
    document.getElementById('admin-doc-applicant-name').innerText = app.applicant_name;
    document.getElementById('admin-doc-reg-no-label').innerText = app.registration_number;

    const suratStatus = document.getElementById('admin-doc-surat-status');
    const certStatus = document.getElementById('admin-doc-cert-status');

    const now = new Date();
    const romanMonths = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const romanMonth = romanMonths[now.getMonth()];
    const year = now.getFullYear();
    const yyyyMmDd = `${year}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const suratNumInput = document.getElementById('admin-doc-surat-number');
    const suratDateInput = document.getElementById('admin-doc-surat-date');
    if (suratNumInput) {
        suratNumInput.value = app.surat_balasan_number || `560/124/DISNAKERTRANS/${romanMonth}/${year}`;
    }
    if (suratDateInput) {
        suratDateInput.value = app.surat_balasan_date || yyyyMmDd;
    }

    if (app.uploaded_surat_balasan) {
        suratStatus.innerText = `Terupload: ${app.uploaded_surat_balasan.name}`;
        suratStatus.className = "text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300";
    } else if (app.surat_balasan_number) {
        suratStatus.innerText = `Digital Terbit: ${app.surat_balasan_number}`;
        suratStatus.className = "text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-300";
    } else {
        suratStatus.innerText = "Belum Diterbitkan";
        suratStatus.className = "text-[10px] font-bold px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200";
    }

    if (app.uploaded_certificate) {
        certStatus.innerText = `Terupload: ${app.uploaded_certificate.name}`;
        certStatus.className = "text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300";
    } else if (app.certificate) {
        certStatus.innerText = `Digital Terbit: ${app.certificate.number}`;
        certStatus.className = "text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300";
    } else {
        certStatus.innerText = "Belum Diterbitkan";
        certStatus.className = "text-[10px] font-bold px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200";
    }

    document.getElementById('admin-doc-surat-file').value = '';
    document.getElementById('admin-doc-cert-file').value = '';
    document.getElementById('modal-admin-dokumen').classList.remove('hidden');
}

function closeAdminDocModal() {
    document.getElementById('modal-admin-dokumen').classList.add('hidden');
}

function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

async function handleAdminUploadDokumen(e) {
    e.preventDefault();
    if (!state.currentUser || state.currentUser.role !== 'admin') return;

    const regNo = document.getElementById('admin-doc-reg-no').value;
    const app = state.applications.find(a => a.registration_number === regNo);
    if (!app) return;

    const suratFileInput = document.getElementById('admin-doc-surat-file');
    const certFileInput = document.getElementById('admin-doc-cert-file');
    const sendSuratCheck = document.getElementById('admin-doc-send-surat').checked;

    const now = new Date();
    const romanMonths = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const romanMonth = romanMonths[now.getMonth()];
    const year = now.getFullYear();
    const yyyyMmDd = `${year}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    let updatedDocs = [];

    const suratNumInput = document.getElementById('admin-doc-surat-number');
    const suratDateInput = document.getElementById('admin-doc-surat-date');
    const customSuratNum = suratNumInput ? suratNumInput.value.trim() : '';
    const customSuratDate = (suratDateInput && suratDateInput.value) ? suratDateInput.value : yyyyMmDd;

    if (customSuratNum) {
        app.surat_balasan_number = customSuratNum;
    } else if (!app.surat_balasan_number) {
        app.surat_balasan_number = `560/${Math.floor(100 + Math.random() * 899)}/DISNAKERTRANS/${romanMonth}/${year}`;
    }
    app.surat_balasan_date = customSuratDate;

    // 1. Surat Balasan
    if (suratFileInput.files && suratFileInput.files[0]) {
        try {
            const file = suratFileInput.files[0];
            const dataUrl = await readFileAsDataURL(file);
            app.uploaded_surat_balasan = {
                name: file.name,
                url: dataUrl,
                uploaded_at: formatTanggalIndo(customSuratDate)
            };
            app.status = "disetujui";
            updatedDocs.push(`File Surat Balasan (${file.name}) [Nomor: ${app.surat_balasan_number}]`);
        } catch (err) {
            console.warn("Gagal membaca file surat balasan:", err);
        }
    } else if (sendSuratCheck) {
        app.status = "disetujui";
        updatedDocs.push(`Surat Balasan Digital resmi (Nomor: ${app.surat_balasan_number})`);
    }

    // 2. Sertifikat
    if (certFileInput.files && certFileInput.files[0]) {
        try {
            const file = certFileInput.files[0];
            const dataUrl = await readFileAsDataURL(file);
            app.uploaded_certificate = {
                name: file.name,
                url: dataUrl,
                uploaded_at: formatTanggalIndo(yyyyMmDd)
            };
            if (!app.certificate) {
                const certSeq = String(Math.floor(100 + Math.random() * 899)).padStart(5, '0');
                app.certificate = {
                    number: `CERT/MAG/2026/${certSeq}`,
                    qr_code: `VERIF-SULSEL-560-MAG-${certSeq}-${app.applicant_name.replace(/\s+/g, '').toUpperCase()}`,
                    head_officer: "Dr. Jayadi Nas, S.Sos, M.Si",
                    head_rank: "Pembina Utama Muda",
                    head_nip: "19710501 199803 1 004",
                    head_title: "KEPALA DINAS TENAGA KERJA DAN TRANSMIGRASI PROVINSI SULAWESI SELATAN",
                    issue_date: formatTanggalIndo(yyyyMmDd)
                };
            }
            app.status = "selesai";
            updatedDocs.push(`File Sertifikat Resmi (${file.name})`);
        } catch (err) {
            console.warn("Gagal membaca file sertifikat:", err);
        }
    }

    if (updatedDocs.length > 0) {
        app.timeline.push({
            time: now.toLocaleString('id-ID', { timeZone: 'Asia/Makassar' }) + ' WITA',
            title: "Dokumen Resmi Dikirim oleh Admin",
            note: `${updatedDocs.join(' dan ')} telah dikirim dan dapat diakses/diunduh oleh peserta.`,
            actor: state.currentUser.name || "Admin Disnakertrans"
        });
    }

    if (state.supabase && state.isSupabaseConnected) {
        state.supabase.from('applications').update({
            status: app.status,
            surat_balasan_number: app.surat_balasan_number,
            surat_balasan_date: app.surat_balasan_date
        }).eq('registration_number', regNo).then(({ error }) => {
            if (error) console.error("Supabase admin doc update error:", error);
        });
    }

    state.save();
    closeAdminDocModal();
    renderAdminTable();
    showAlert(`Dokumen berhasil dibuat, di-upload, dan dikirimkan kepada peserta ${app.applicant_name}!\n\nDokumen: ${updatedDocs.join(', ') || 'Disimpan'}`, "Dokumen Berhasil Dikirim");
}

// ==============================================================================
// 15. INISIALISASI SAAT DOM READY
// ==============================================================================
document.addEventListener('DOMContentLoaded', () => {
    initSplashAndAuthGate();
    updateAuthNavbarUI();
    renderUnitsTable();
    renderAdminUnitsTable();
    renderLogbooks();
    renderAdminTable();
    renderCertificatesList();
});
