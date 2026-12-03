/**
 * SIKARAMU — Sistem Informasi Kanker Rawat Jalan Muhammadiyah
 * setup.gs: Safe Migration & Inisialisasi Database Google Sheets (Idempoten & Non-Destruktif)
 *
 * ATURAN KETAT:
 * - Dilarang keras memakai karakter underscore (_) pada nama tab sheet.
 * - Jika tab sudah ada, jangan hapus atau clear isi tab tersebut.
 * - Kolom baru ditambahkan di posisi paling kanan tanpa menggeser kolom lama.
 * - Data sampel awal hanya diisi jika tab baru dibuat / masih kosong (lastRow <= 1).
 */

function getSchemaDefinitions_() {
  return [
    {
      name: 'Users',
      headers: [
        'IDUser',
        'Username',
        'PasswordHash',
        'NamaLengkap',
        'Peran',
        'IDPasienTerkait',
        'StatusAktif',
        'DibuatPada',
        'NoWhatsApp',
        'FiturNonaktifJSON',
        'PermintaanResetJSON',
        'SpesialisasiJadwal',
        'FotoURL',
        'NomorSTRSIP',
        'PendidikanGelar',
        'BiodataSingkat',
        'Email'
      ]
    },
    {
      name: 'DataPasien',
      headers: [
        'IDPasien',
        'NoRM',
        'NIK',
        'NamaPasien',
        'TanggalLahir',
        'JenisKelamin',
        'NoWhatsApp',
        'Alamat',
        'JenisKankerUtama',
        'StadiumAwal',
        'AlergiObat',
        'DibuatPada'
      ]
    },
    {
      name: 'KunjunganPoli',
      headers: [
        'IDKunjungan',
        'NoAntrean',
        'TanggalKunjungan',
        'IDPasien',
        'NamaPasien',
        'DokterTujuan',
        'JenisLayanan',
        'StatusAlur',
        'KeluhanUtama',
        'DibuatOleh',
        'WaktuDaftar'
      ]
    },
    {
      name: 'SkriningPerawat',
      headers: [
        'IDSkrining',
        'IDKunjungan',
        'IDPasien',
        'TekananDarah',
        'Nadi',
        'Suhu',
        'PernapasanRR',
        'BeratBadanKg',
        'TinggiBadanCm',
        'BSAM2',
        'CatatanPerawat',
        'NamaPerawat',
        'WaktuSkrining',
        'KonteksJadwal'
      ]
    },
    {
      name: 'CatatanDokter',
      headers: [
        'IDCatatan',
        'IDKunjungan',
        'IDPasien',
        'Diagnosis',
        'Stadium',
        'SiklusTerapi',
        'InstruksiMedis',
        'NamaDokter',
        'WaktuPeriksa'
      ]
    },
    {
      name: 'EfekSampingCTCAE',
      headers: [
        'IDEfekSamping',
        'IDPasien',
        'IDKunjungan',
        'TanggalLapor',
        'KategoriGejala',
        'GradeCTCAE',
        'DeskripsiKlinis',
        'KeluhanPasien',
        'StatusVerifikasi',
        'Pelapor',
        'TindakLanjut',
        'SiklusKemo'
      ]
    },
    {
      name: 'ResepObat',
      headers: [
        'IDResep',
        'IDKunjungan',
        'IDPasien',
        'NamaPasien',
        'NamaDokter',
        'DaftarObatJSON',
        'StatusResep',
        'CatatanApoteker',
        'NamaApoteker',
        'WaktuResep',
        'WaktuUpdateStatus'
      ]
    },
    {
      name: 'JadwalKontrol',
      headers: [
        'IDJadwal',
        'IDPasien',
        'NamaPasien',
        'TanggalJadwal',
        'JamEstimasi',
        'JenisAgenda',
        'DokterPJ',
        'StatusJadwal',
        'StatusPengingatWA',
        'Catatan'
      ]
    },
    {
      name: 'MasterCTCAE',
      headers: [
        'KodeCTCAE',
        'NamaIstilah',
        'SistemOrgan',
        'Grade1Teks',
        'Grade2Teks',
        'Grade3Teks',
        'Grade4Teks',
        'Grade5Teks'
      ]
    },
    {
      name: 'PengaturanFitur',
      headers: [
        'KodeFitur',
        'NamaFitur',
        'Deskripsi',
        'AktifPasien',
        'AktifDokter',
        'AktifPerawat',
        'AktifApoteker',
        'DiubahOleh',
        'WaktuUpdate'
      ]
    },
    {
      name: 'EdukasiDigital',
      headers: [
        'IDEdukasi',
        'KategoriCTCAE',
        'JudulMateri',
        'PenangananCepat',
        'TandaBahayaIGD',
        'YoutubeURL',
        'StatusTampil',
        'DibuatOleh',
        'WaktuUpdate'
      ]
    },
    {
      name: 'PesanKonsultasi',
      headers: [
        'IDPesan',
        'IDPasien',
        'NamaPasien',
        'TargetPeran',
        'PengirimID',
        'PengirimNama',
        'PengirimPeran',
        'IsiPesan',
        'LampiranGejala',
        'WaktuKirim',
        'StatusBaca'
      ]
    },
    {
      name: 'MasterObatBPJS',
      headers: [
        'KodeObat',
        'NamaObatGenerik',
        'SediaanKekuatan',
        'StatusKlaimBPJS',
        'RestriksiFornas',
        'RestriksiApotekOnline',
        'StatusAktif',
        'DiubahOleh',
        'WaktuUpdate'
      ]
    },
    {
      name: 'PengaturanKontakWA',
      headers: [
        'KodeKontak',
        'NamaKebutuhan',
        'DeskripsiSingkat',
        'NomorWA',
        'TemplatePesan',
        'StatusAktif',
        'DiubahOleh',
        'WaktuUpdate'
      ]
    },
    {
      name: 'ProfilRumahSakit',
      headers: [
        'KodeProfil',
        'NamaRumahSakit',
        'UnitLayanan',
        'DeskripsiRS',
        'DeskripsiAplikasi',
        'AlamatRS',
        'JamOperasional',
        'KeunggulanJSON',
        'DiubahOleh',
        'WaktuUpdate',
        'BannerRSURL',
        'HotlineIGD',
        'HeroJudul',
        'HeroSubjudul'
      ]
    },
    {
      name: 'ArtikelKanker',
      headers: [
        'IDArtikel',
        'Kategori',
        'Judul',
        'Ringkasan',
        'IsiLengkap',
        'GambarURL',
        'NomorKontak',
        'TanggalTerbit',
        'StatusTampil',
        'DibuatOleh',
        'WaktuUpdate'
      ]
    },
    {
      name: 'ObatAktifPasien',
      headers: [
        'IDObatAktif',
        'IDPasien',
        'NamaObatDosis',
        'StatusBPJS',
        'FrekuensiRute',
        'IndikasiKlinis',
        'Kategori',
        'WaktuUpdate'
      ]
    },
    {
      name: 'CatatanDRP',
      headers: [
        'IDDRP',
        'IDPasien',
        'TanggalTemuan',
        'JenisDRP',
        'ObatTerkait',
        'TemuanKlinis',
        'RekomendasiApoteker',
        'StatusDRP',
        'NamaApoteker'
      ]
    },
    {
      name: 'EvaluasiFinansial',
      headers: [
        'IDEvaluasiFin',
        'IDPasien',
        'TanggalEvaluasi',
        'SkorCOST',
        'TingkatBeban',
        'ParameterKendalaJSON',
        'CatatanKualitatif',
        'StatusRujukan',
        'JalurRujukan',
        'CatatanRujukan',
        'DiubahOleh'
      ]
    },
    {
      name: 'LogIntervensiFarmasi',
      headers: [
        'IDIntervensi',
        'WaktuTanggal',
        'IDPasien',
        'NamaPasien',
        'JenisIntervensi',
        'DomainPemicu',
        'RingkasanIntervensi',
        'LuaranKlinis',
        'TanggalReEvaluasi',
        'StatusIntervensi',
        'Pelaksana'
      ]
    }
  ];
}

/**
 * Jalankan fungsi ini dari editor Google Apps Script untuk inisialisasi atau Safe Migrate.
 */
function setupDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('Spreadsheet aktif tidak ditemukan. Pastikan script terikat ke Google Sheets.');
  }

  var schemas = getSchemaDefinitions_();
  var nowStr = formatNowWIB_();
  var todayStr = formatTodayWIB_();
  var report = [];

  for (var i = 0; i < schemas.length; i++) {
    var def = schemas[i];
    var sheet = ss.getSheetByName(def.name);
    var isNewOrEmpty = false;

    if (!sheet) {
      sheet = ss.insertSheet(def.name);
      sheet.getRange(1, 1, 1, def.headers.length).setValues([def.headers]);
      styleHeaderRow_(sheet, def.headers.length);
      sheet.setFrozenRows(1);
      isNewOrEmpty = true;
      report.push('Dibuat baru: ' + def.name);
    } else {
      var lastCol = sheet.getLastColumn();
      var existingHeaders = lastCol > 0 ? sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0] : [];
      if (existingHeaders.length === 0) {
        sheet.getRange(1, 1, 1, def.headers.length).setValues([def.headers]);
        styleHeaderRow_(sheet, def.headers.length);
        sheet.setFrozenRows(1);
        isNewOrEmpty = true;
        report.push('Header diisi pada tab kosong: ' + def.name);
      } else {
        var addedCols = [];
        for (var h = 0; h < def.headers.length; h++) {
          var expected = def.headers[h];
          if (existingHeaders.indexOf(expected) === -1) {
            addedCols.push(expected);
          }
        }
        if (addedCols.length > 0) {
          sheet.getRange(1, lastCol + 1, 1, addedCols.length).setValues([addedCols]);
          styleHeaderRow_(sheet, lastCol + addedCols.length);
          report.push('Kolom baru ditambahkan ke ' + def.name + ': ' + addedCols.join(', '));
        } else {
          report.push('Aman (sudah sinkron): ' + def.name);
        }
        if (sheet.getLastRow() <= 1) {
          isNewOrEmpty = true;
        }
      }
    }

    if (isNewOrEmpty) {
      seedInitialRows_(sheet, def.name, nowStr, todayStr);
    }
  }

  var defaultSheet = ss.getSheetByName('Sheet1');
  if (defaultSheet && ss.getSheets().length > 1 && defaultSheet.getLastRow() <= 1) {
    var valA1 = String(defaultSheet.getRange(1, 1).getDisplayValue() || '').trim();
    if (!valA1) {
      ss.deleteSheet(defaultSheet);
    }
  }

  // Migrasi aman v1.4: buka akses pantau CTCAE untuk Apoteker pada PengaturanFitur
  var fiturSheet = ss.getSheetByName('PengaturanFitur');
  if (fiturSheet && fiturSheet.getLastRow() > 1) {
    var fiturVals = fiturSheet.getRange(2, 1, fiturSheet.getLastRow() - 1, 7).getDisplayValues();
    for (var f = 0; f < fiturVals.length; f++) {
      if (fiturVals[f][0] === 'ctcae' && fiturVals[f][6] !== 'YA') {
        fiturSheet.getRange(f + 2, 7).setValue('YA');
        report.push('Migrasi fitur: ctcae diaktifkan untuk Apoteker');
      }
    }
  }

  SpreadsheetApp.flush();
  Logger.log(report.join('\n'));
  return { ok: true, summary: report };
}

function styleHeaderRow_(sheet, colCount) {
  var range = sheet.getRange(1, 1, 1, colCount);
  range.setBackground('#2FA4A4');
  range.setFontColor('#FFFFFF');
  range.setFontWeight('bold');
}

function seedInitialRows_(sheet, sheetName, nowStr, todayStr) {
  var ym = todayStr.substring(0, 7).replace('-', '');
  var ymd = todayStr.replace(/-/g, '');
  var nextControlDate = addDaysWIB_(todayStr, 21);
  var rows = [];

  if (sheetName === 'MasterCTCAE') {
    rows = [
      ['CTCAE-NAU', 'Nausea (Mual)', 'Gastrointestinal', 'Ringan: Nafsu makan berkurang namun kebiasaan makan tidak berubah', 'Sedang: Asupan makan/minum lewat mulut berkurang tanpa penurunan berat badan bermakna', 'Berat: Asupan kalori atau cairan lewat mulut tidak mencukupi; butuh cairan infus atau rawat inap', 'Darurat: Kondisi mengancam jiwa akibat dehidrasi berat; butuh tindakan gawat darurat', 'Kematian terkait efek samping'],
      ['CTCAE-VOM', 'Vomiting (Muntah)', 'Gastrointestinal', 'Ringan: Muntah 1–2 kali dalam 24 jam', 'Sedang: Muntah 3–5 kali dalam 24 jam; membatasi aktivitas harian', 'Berat: Muntah 6 kali atau lebih dalam 24 jam; butuh infus atau rawat inap', 'Darurat: Kondisi mengancam jiwa; butuh penanganan IGD segera', 'Kematian terkait efek samping'],
      ['CTCAE-FAT', 'Fatigue (Kelelahan)', 'Kondisi Umum', 'Ringan: Lelah ringan dan hilang setelah beristirahat', 'Sedang: Lelah tidak hilang dengan istirahat; membatasi aktivitas harian seperti belanja atau memasak', 'Berat: Sangat lelah hingga membatasi aktivitas merawat diri sendiri (mandi, berpakaian, makan)', 'Darurat: Kelemahan fisik berat yang melumpuhkan total dan berisiko tinggi', 'Kematian terkait efek samping'],
      ['CTCAE-DIA', 'Diarrhea (Diare)', 'Gastrointestinal', 'Ringan: BAB cair bertambah < 4 kali per hari dari kebiasaan normal', 'Sedang: BAB cair bertambah 4–6 kali per hari dari kebiasaan normal', 'Berat: BAB cair bertambah ≥ 7 kali per hari; inkontinensia; butuh infus atau rawat inap', 'Darurat: Kondisi mengancam jiwa (syok/dehidrasi berat); butuh tindakan IGD segera', 'Kematian terkait efek samping'],
      ['CTCAE-MUC', 'Oral Mucositis (Sariawan/Radang Mulut)', 'Gastrointestinal', 'Ringan: Tidak bergejala atau perih ringan; tidak perlu perubahan diet', 'Sedang: Nyeri sedang atau luka di mulut; masih bisa makan makanan lunak yang disesuaikan', 'Berat: Nyeri hebat di mulut hingga sangat sulit makan atau minum; butuh nutrisi tambahan/infus', 'Darurat: Luka mulut berat mengancam jalan napas atau infeksi sistemik; butuh IGD segera', 'Kematian terkait efek samping'],
      ['CTCAE-NEU', 'Peripheral Neuropathy (Kebas/Kesemutan)', 'Sistem Saraf', 'Ringan: Kesemutan/baal ringan tanpa mengganggu aktivitas', 'Sedang: Kesemutan/baal cukup mengganggu aktivitas halus (mengancingkan baju, memegang sendok)', 'Berat: Kebas/nyeri saraf berat hingga membatasi aktivitas perawatan diri sehari-hari', 'Darurat: Gangguan saraf berat yang mengancam fungsi tubuh; butuh intervensi segera', 'Kematian terkait efek samping'],
      ['CTCAE-FEV', 'Fever / Febrile Neutropenia (Demam)', 'Infeksi / Umum', 'Ringan: Suhu tubuh 38,0°C – 39,0°C tanpa tanda syok', 'Sedang: Suhu tubuh > 39,0°C – 40,0°C; perlu evaluasi segera oleh perawat/dokter', 'Berat: Suhu > 40,0°C selama > 24 jam atau demam pasca kemoterapi (suspek neutropenia); wajib ke IGD', 'Darurat: Demam disertai menggigil hebat, sesak, atau penurunan kesadaran (syok sepsis); IGD segera', 'Kematian terkait efek samping'],
      ['CTCAE-ANO', 'Anorexia (Penurunan Nafsu Makan)', 'Metabolisme & Nutrisi', 'Ringan: Nafsu makan berkurang tanpa perubahan berat badan', 'Sedang: Asupan makan menurun cukup nyata tanpa penurunan berat badan > 5%', 'Berat: Penurunan berat badan bermakna atau malnutrisi; butuh dukungan nutrisi/infus', 'Darurat: Kondisi mengancam jiwa; butuh intervensi darurat segera', 'Kematian terkait efek samping'],
      ['CTCAE-ALO', 'Alopecia (Kerontokan Rambut)', 'Kulit & Jaringan', 'Ringan: Rambut rontok < 50% dari kondisi normal; tidak terlihat mencolok dari jauh', 'Sedang: Rambut rontok ≥ 50% dari kondisi normal; terlihat jelas dan berdampak psikologis', 'Berat: Tidak tersedia pada CTCAE v5.0 (maksimal Grade 2)', 'Darurat: Tidak tersedia pada CTCAE v5.0 (maksimal Grade 2)', 'Tidak tersedia pada CTCAE v5.0'],
      ['CTCAE-PAI', 'Pain (Nyeri Terkait Terapi/Tumor)', 'Kondisi Umum', 'Ringan: Nyeri ringan yang masih dapat ditoleransi tanpa obat kuat', 'Sedang: Nyeri sedang yang membatasi aktivitas harian dan membutuhkan pereda nyeri', 'Berat: Nyeri hebat yang sangat membatasi aktivitas perawatan diri dan mengganggu tidur', 'Darurat: Nyeri tidak tertahankan disertai kondisi darurat; butuh penanganan IGD', 'Kematian terkait efek samping'],
      ['CTCAE-PPE', 'Hand-Foot Syndrome (Kemerahan/Nyeri Telapak)', 'Kulit & Jaringan', 'Ringan: Perubahan kulit ringan (kemerahan/bengkak/kebas) tanpa rasa nyeri', 'Sedang: Kulit mengelupas, lepuh, bengkak, atau nyeri yang mengganggu aktivitas tangan/kaki', 'Berat: Luka kulit telapak berat dan nyeri hebat hingga tidak bisa berjalan atau memegang benda', 'Darurat: Infeksi kulit berat meluas mengancam jiwa', 'Kematian terkait efek samping']
    ];
  } else if (sheetName === 'Users') {
    rows = [
      ['USR-' + ym + '-001', 'admin', hashPassword_('Admin123!'), 'Ahmad Suryadi (Admin Poli)', 'Admin', '', 'Aktif', nowStr, '6281200000001', '[]', '', 'Admin & Pendaftaran Poli Onkologi · Senin–Sabtu 07.30–14.00 WIB', '', '', 'S1 Administrasi Rumah Sakit', 'Koordinator administrasi dan pelayanan terpadu Poli Onkologi SIKARAMU.', ''],
      ['USR-' + ym + '-002', 'dr.ahmad', hashPassword_('Dokter123!'), 'dr. Ahmad Fauzi, Sp.PD-KHOM', 'Dokter', '', 'Aktif', nowStr, '6281200000002', '[]', '', 'Spesialis Penyakit Dalam Konsultan Hemato-Onkologi Medik · Senin–Kamis 08.00–13.00 WIB', '', 'SIP.440/102/KHOM/2025', 'Subspesialis Hemato-Onkologi Medik UGM', 'Konsultan hematologi & onkologi medik dengan fokus pendampingan kemoterapi aman untuk pasien lansia.', ''],
      ['USR-' + ym + '-003', 'ns.dewi', hashPassword_('Perawat123!'), 'Ns. Dewi Lestari, S.Kep', 'Perawat', '', 'Aktif', nowStr, '6281200000003', '[]', '', 'Perawat Terapi Kemoterapi & Edukasi Pasien · Senin–Sabtu 07.30–14.30 WIB', '', 'STRP.3401/KEP/2025', 'S1 Keperawatan & Ners Onkologi', 'Perawat onkologi terlatih dalam skrining pra-kemoterapi, pemantauan tanda vital, dan edukasi pasien.', ''],
      ['USR-' + ym + '-004', 'apt.rina', hashPassword_('Apoteker123!'), 'apt. Rina Kartika, S.Farm', 'Apoteker', '', 'Aktif', nowStr, '6281200000004', '[]', '', 'Apoteker Farmasi Onkologi & Penjaminan Klaim BPJS · Senin–Sabtu 08.00–15.00 WIB', '', 'SIPA.446/208/APT/2025', 'Profesi Apoteker & Farmasi Klinis', 'Apoteker penanggung jawab telaah resep sitostatika, rekonsiliasi polifarmasi, dan pendampingan farmakoterapi pasien.', ''],
      ['USR-' + ym + '-005', 'RM-2026-0001', hashPassword_('Pasien123!'), 'Siti Aminah', 'Pasien', 'PSN-' + ym + '-001', 'Aktif', nowStr, '6281234567890', '[]', '', '', '', '', '', '', '']
    ];
  } else if (sheetName === 'DataPasien') {
    rows = [
      ['PSN-' + ym + '-001', 'RM-2026-0001', '3471015205750001', 'Siti Aminah', '1975-05-12', 'Perempuan', '6281234567890', 'Jl. KH. Ahmad Dahlan No. 12, Yogyakarta', 'Kanker Payudara (Ca Mammae)', 'Stadium IIB', 'Tidak Ada', nowStr],
      ['PSN-' + ym + '-002', 'RM-2026-0002', '3471021808680002', 'Budi Santoso', '1968-08-18', 'Laki-laki', '6281298765432', 'Jl. Wates Km 4, Bantul, DIY', 'Kanker Kolorektal', 'Stadium IIIA', 'Sulfa', nowStr]
    ];
  } else if (sheetName === 'KunjunganPoli') {
    rows = [
      ['KNJ-' + ymd + '-001', 'A-001', todayStr, 'PSN-' + ym + '-001', 'Siti Aminah', 'dr. Ahmad Fauzi, Sp.PD-KHOM', 'Kemoterapi', 'Menunggu Obat', 'Kontrol siklus ke-3 dan keluhan mual ringan', 'Ahmad Suryadi (Admin Poli)', nowStr],
      ['KNJ-' + ymd + '-002', 'A-002', todayStr, 'PSN-' + ym + '-002', 'Budi Santoso', 'dr. Ahmad Fauzi, Sp.PD-KHOM', 'Kontrol Rutin', 'Menunggu Skrining', 'Evaluasi pasca kemoterapi dan kebas ujung jari', 'Ahmad Suryadi (Admin Poli)', nowStr]
    ];
  } else if (sheetName === 'SkriningPerawat') {
    rows = [
      ['SKR-' + ymd + '-001', 'KNJ-' + ymd + '-001', 'PSN-' + ym + '-001', '120/80', '82', '36.7', '18', '56', '158', '1.56', 'Kondisi umum baik, mual ringan sejak kemarin sore', 'Ns. Dewi Lestari, S.Kep', nowStr, 'Siklus 3 Kemoterapi']
    ];
  } else if (sheetName === 'CatatanDokter') {
    rows = [
      ['MED-' + ymd + '-001', 'KNJ-' + ymd + '-001', 'PSN-' + ym + '-001', 'Ca Mammae Sinistra', 'Stadium IIB', 'Kemoterapi Siklus 3 (AC Regimen)', 'Lanjutkan siklus ke-3, berikan antiemetik oral, kontrol lab darah lengkap H-1 jadwal berikutnya', 'dr. Ahmad Fauzi, Sp.PD-KHOM', nowStr]
    ];
  } else if (sheetName === 'EfekSampingCTCAE') {
    var dCycle1 = addDaysWIB_(todayStr, -42) + ' 09:30:00';
    var dCycle2 = addDaysWIB_(todayStr, -21) + ' 10:15:00';
    rows = [
      ['AE-' + ym + '-001', 'PSN-' + ym + '-001', 'KNJ-' + ymd + '-000', dCycle1, 'Fatigue (Kelelahan)', '1', 'Ringan: Lelah ringan dan hilang setelah beristirahat', 'Agak lemas 2 hari setelah infus siklus 1', 'Ditindaklanjuti Dokter', 'Perawat: Ns. Dewi Lestari, S.Kep', 'Edukasi hidrasi & istirahat cukup', 'Siklus 1'],
      ['AE-' + ym + '-002', 'PSN-' + ym + '-001', 'KNJ-' + ymd + '-000', dCycle2, 'Oral Mucositis (Sariawan/Radang Mulut)', '3', 'Berat: Nyeri hebat di mulut hingga sangat sulit makan atau minum; butuh nutrisi tambahan/infus', 'Sariawan luas pasca siklus 2, sulit makan padat', 'Ditindaklanjuti Dokter', 'Pasien: Siti Aminah', 'Diberikan obat kumur mukositis & penyesuaian suportif', 'Siklus 2'],
      ['AE-' + ym + '-003', 'PSN-' + ym + '-001', 'KNJ-' + ymd + '-001', nowStr, 'Nausea (Mual)', '2', 'Sedang: Asupan makan/minum lewat mulut berkurang tanpa penurunan berat badan bermakna', 'Mual sejak kemarin sore, makan hanya setengah porsi', 'Ditindaklanjuti Dokter', 'Pasien: Siti Aminah', 'Diresepkan Ondansetron 8mg 2x1', 'Siklus 3']
    ];
  } else if (sheetName === 'ResepObat') {
    rows = [
      [
        'RSP-' + ym + '-001',
        'KNJ-' + ymd + '-001',
        'PSN-' + ym + '-001',
        'Siti Aminah',
        'dr. Ahmad Fauzi, Sp.PD-KHOM',
        JSON.stringify([
          { kodeObat: 'OBT-003', nama: 'Doksorubisin inj 50 mg (i.v.)', dosis: 'Sesuai protokol siklus 3', jumlah: '1 vial', catatan: 'Klaim BPJS sesuai Fornas (pantau dosis kumulatif)', klaimBPJS: 'Bisa Diklaim BPJS' },
          { kodeObat: '', nama: 'Ondansetron 8 mg', dosis: '2 x 1 tablet', jumlah: '10 tablet', catatan: 'Diminum 30 menit sebelum makan bila mual', klaimBPJS: 'Obat Pendukung' }
        ]),
        'Racik',
        'Sedang disiapkan di ruang farmasi onkologi',
        'apt. Rina Kartika, S.Farm',
        nowStr,
        nowStr
      ]
    ];
  } else if (sheetName === 'JadwalKontrol') {
    rows = [
      ['JDW-' + ym + '-001', 'PSN-' + ym + '-001', 'Siti Aminah', nextControlDate, '09:00', 'Kemoterapi', 'dr. Ahmad Fauzi, Sp.PD-KHOM', 'Terjadwal', 'Belum Dikirim', 'Bawa hasil pemeriksaan darah lengkap (Hb, Leukosit, Trombosit) H-1']
    ];
  } else if (sheetName === 'PengaturanFitur') {
    rows = [
      ['visits', 'Antrean & Pelayanan Poli', 'Pendaftaran kunjungan, antrean harian, skrining perawat, dan catatan dokter', 'YA', 'YA', 'YA', 'TIDAK', 'Sistem', nowStr],
      ['ctcae', 'Efek Samping CTCAE v5.0', 'Lapor keluhan efek samping mandiri, pantauan Hijau/Oranye/Merah, grafik per siklus kemo, dan verifikasi klinis', 'YA', 'YA', 'YA', 'YA', 'Sistem', nowStr],
      ['prescriptions', 'E-Resep & Farmasi BPJS', 'Pembuatan E-Resep Dokter, katalog obat kemoterapi BPJS, dan status racik obat', 'YA', 'YA', 'TIDAK', 'YA', 'Sistem', nowStr],
      ['schedules', 'Jadwal Kontrol & Pengingat WA', 'Jadwal kunjungan ulang / kemoterapi dan tombol pengingat WhatsApp', 'YA', 'TIDAK', 'YA', 'TIDAK', 'Sistem', nowStr],
      ['edukasi', 'Edukasi Digital & Video YouTube', 'Panduan penanganan cepat efek samping terhubung video edukasi YouTube', 'YA', 'TIDAK', 'YA', 'TIDAK', 'Sistem', nowStr],
      ['chat', 'Telekonsultasi Chat & WhatsApp', 'Chat langsung pasien ke Perawat, Dokter, atau Apoteker plus link WhatsApp', 'YA', 'YA', 'YA', 'YA', 'Sistem', nowStr],
      ['patients', 'Master Data Pasien', 'Daftar rekam medis, alergi obat, dan riwayat klinis pasien', 'TIDAK', 'YA', 'YA', 'YA', 'Sistem', nowStr],
      ['reports', 'Laporan PDF & Excel', 'Rekapitulasi kunjungan dan efek samping CTCAE untuk export PDF/Excel (Admin)', 'TIDAK', 'TIDAK', 'TIDAK', 'TIDAK', 'Sistem', nowStr]
    ];
  } else if (sheetName === 'EdukasiDigital') {
    rows = [
      ['EDU-' + ym + '-001', 'Nausea (Mual)', 'Strategi Manajemen Mual & Muntah Pasca Kemoterapi', '1. Makan porsi kecil tapi sering (5-6x sehari).\n2. Pilih makanan bersuhu ruangan/dingin dan hindari bau menyengat serta makanan berlemak/pedas.\n3. Minum air putih atau jahe hangat sedikit demi sedikit.\n4. Minum obat anti-mual sesuai resep dokter sebelum makan.', 'Segera ke IGD jika muntah terus-menerus > 6 kali sehari, tidak bisa masuk cairan sama sekali selama 24 jam, atau pusing berat.', 'https://www.youtube.com/watch?v=r2XBTe1u2t8', 'Aktif', 'Sistem', nowStr],
      ['EDU-' + ym + '-002', 'Fatigue (Kelelahan)', 'Manajemen Kelelahan (Cancer-Related Fatigue) & Istirahat Aktif', '1. Prioritaskan aktivitas terpenting saat energi paling baik.\n2. Lakukan jalan santai ringan 10-15 menit bila kondisi memungkinkan.\n3. Tidur siang singkat (20-30 menit) agar tidak mengganggu tidur malam.\n4. Cukupi asupan cairan dan protein.', 'Segera ke IGD jika lemas ekstrem disertai sesak napas, nyeri dada, pusing seperti akan pingsan, atau pucat mendadak.', 'https://www.youtube.com/watch?v=HHGe5OWKWPM', 'Aktif', 'Sistem', nowStr],
      ['EDU-' + ym + '-003', 'Hand-Foot Syndrome (Kemerahan/Nyeri Telapak)', 'Perawatan Kulit, Kuku & Sindrom Tangan-Kaki (Hand-Foot Syndrome)', '1. Oleskan pelembap bebas pewangi secara rutin di telapak tangan dan kaki.\n2. Hindari air terlalu panas, gesekan keras, dan sepatu sempit.\n3. Gunakan sarung tangan lembut saat mencuci atau bekerja.\n4. Kompres dingin ringan bila telapak terasa panas.', 'Segera hubungi poli/IGD jika telapak tangan/kaki melepuh luas, berdarah, bernanah, atau nyeri hebat hingga tidak bisa berjalan.', 'https://www.youtube.com/watch?v=m9hQNxuegWQ', 'Aktif', 'Sistem', nowStr],
      ['EDU-' + ym + '-004', 'Oral Mucositis (Sariawan/Radang Mulut)', 'Pencegahan Sariawan & Perawatan Rongga Mulut (Mukositis)', '1. Kumur lembut dengan larutan garam-soda kue (1/2 sdt garam + 1/2 sdt soda kue dalam 1 gelas air matang) setelah makan.\n2. Sikat gigi memakai sikat berbulu sangat lembut.\n3. Pilih makanan lunak, dingin/hangat kuku; hindari asam, pedas, dan obat kumur beralkohol.', 'Segera ke IGD jika nyeri mulut sangat hebat hingga tidak bisa menelan air/minum atau disertai demam ≥ 38°C.', 'https://www.youtube.com/shorts/O0c_fzFyhBE', 'Aktif', 'Sistem', nowStr],
      ['EDU-' + ym + '-005', 'Pain (Nyeri Terkait Terapi/Tumor)', 'Manajemen Nyeri & Teknik Relaksasi Pernapasan', '1. Tarik napas dalam perlahan lewat hidung (4 detik), tahan sebentar, embuskan lewat mulut (6 detik).\n2. Catat lokasi, skala nyeri (1-10), dan pemicunya.\n3. Minum obat pereda nyeri tepat waktu sesuai anjuran dokter.', 'Segera ke IGD jika nyeri muncul mendadak dan sangat hebat, disertai sesak, kelemahan anggota gerak, atau demam tinggi.', 'https://www.youtube.com/watch?v=QdolyLt5Fdw', 'Aktif', 'Sistem', nowStr],
      ['EDU-' + ym + '-006', 'Alopecia (Kerontokan Rambut)', 'Kiat Mengatasi Rambut Rontok (Alopesia) & Perawatan Kulit Kepala', '1. Gunakan sampo bayi yang lembut dan sisir bergigi jarang.\n2. Potong rambut lebih pendek sebelum/saat rontok agar lebih nyaman.\n3. Lindungi kulit kepala dari panas matahari langsung dengan kerudung/topi katun lembut.', 'Umumnya bukan kegawatdaruratan; konsultasikan bila disertai luka/infeksi bernanah pada kulit kepala.', 'https://www.youtube.com/watch?v=YiIhvbfCHhQ', 'Aktif', 'Sistem', nowStr],
      ['EDU-' + ym + '-007', 'Diarrhea (Diare)', 'Pengaturan Nutrisi & Hidrasi untuk Diare / Konstipasi', '1. Untuk diare: minum oralit/cairan bening tiap selesai BAB, pilih diet BRAT (pisang, nasi lembut, apel kukus, roti tawar), hindari susu dan kopi sementara.\n2. Untuk sembelit: tambah air putih hangat dan serat bertahap bila diizinkan dokter.', 'Segera ke IGD jika BAB cair ≥ 7 kali/hari, tinja berdarah/hitam, muntah hebat, atau demam ≥ 38°C.', 'https://www.youtube.com/watch?v=ehM5QXAX4oc', 'Aktif', 'Sistem', nowStr],
      ['EDU-' + ym + '-008', 'Kondisi Umum / Tidur', 'Higienitas Tidur (Sleep Hygiene) untuk Mengatasi Insomnia', '1. Tidur dan bangun di jam yang konsisten setiap hari.\n2. Hindari layar HP/TV dan kafein 1-2 jam sebelum tidur.\n3. Redupkan lampu kamar dan lakukan doa/dzikir serta napas rileks sebelum berbaring.', 'Konsultasikan ke dokter atau perawat bila sulit tidur berlangsung > 1 minggu hingga mengganggu pemulihan.', 'https://www.youtube.com/watch?v=cccuxsqRsNg', 'Aktif', 'Sistem', nowStr]
    ];
  } else if (sheetName === 'PesanKonsultasi') {
    rows = [
      ['CHT-' + ymd + '-001', 'PSN-' + ym + '-001', 'Siti Aminah', 'Perawat', 'USR-' + ym + '-005', 'Siti Aminah', 'Pasien', 'Assalamu alaikum Ns. Dewi, setelah pulang kemoterapi kemarin saya merasa agak mual ringan tapi masih bisa makan.', 'Nausea (Mual) — Grade 1', nowStr, 'Dibaca']
    ];
  } else if (sheetName === 'MasterObatBPJS') {
    rows = [
      ['OBT-001', 'Bleomisin', 'serb inj 15 mg/ml', 'Bisa Diklaim BPJS', 'Untuk squamous cell carcinoma pada kepala-leher, esofagus, serviks, ovarium, penis, testis, kulit, paru, glioma, limfoma, germ cell tumor dibuktikan PA; lini pertama Hodgkin/NHL (PA dikecualikan untuk nefroblastoma, pleurodesis, tumor otak). Inj 15 mg maks 12x pemberian.', 'SCC kepala-leher, serviks, esofagus, penis, testis, kulit, paru, glioma, limfoma, pleurodesis; lini pertama LNH. Hasil PA dikecualikan untuk ca hati anak, nefroblastoma, pleurodesis, tumor otak. Maks 12 kali.', 'Aktif', 'Sistem', nowStr],
      ['OBT-002', 'Cyclophosphamide (Siklofosfamid)', '200 SK (200 mg/vial), 500 SK (500 mg/vial), 1000 SK (1000 mg/vial)', 'Bisa Diklaim BPJS', 'Sesuai restriksi dosis kombinasi/tunggal Fornas.', 'Dewasa: 750 mg/m2 bila diberikan kombinasi dengan obat lain tiap 3-4 minggu. Anak: 3-6 mg/kgBB/hari atau 10-15 mg/kgBB interval 2-5 hari, atau terapi tunggal 40-50 mg/kgBB setiap 3-4 minggu.', 'Aktif', 'Sistem', nowStr],
      ['OBT-003', 'Doksorubisin inj', 'inj 10 mg (i.v.), inj 50 mg (i.v.)', 'Bisa Diklaim BPJS', 'Wajib pemeriksaan echocardiogram sebelum siklus pertama dan setiap kali setelah mencapai dosis kumulatif 200 mg/m2 (kecuali perubahan klinis/komorbid kardiologis). Dosis kumulatif maks seumur hidup: 500 mg/m2.', 'Sesuai Fornas. Dosis kumulatif maksimum (seumur hidup): 500 mg/m2.', 'Aktif', 'Sistem', nowStr],
      ['OBT-004', 'Dosetaksel inj', 'inj 20 mg (20 SK 1 ml), inj 40 mg, inj 80 mg (80 SK 4 ml)', 'Bisa Diklaim BPJS', 'Untuk kanker kepala-leher, paru, payudara, ovarium, prostat, adenokarsinoma gaster. Kombinasi: 75 mg/m2 setiap 3 minggu. Kemoterapi tunggal: 100 mg/m2 setiap 3 minggu.', 'Dosetaksel 20 SK & 80 SK: Untuk kanker kepala-leher, paru, payudara, ovarium, prostat, adenokarsinoma gaster. R maks kombinasi 75 mg/m2 LPT tiap 3 minggu; tunggal 100 mg/m2 LPT tiap 3 minggu.', 'Aktif', 'Sistem', nowStr],
      ['OBT-005', 'Etoposid', 'inj 20 mg/mL (100 SK amp 5 ml)', 'Bisa Diklaim BPJS', 'Untuk kanker testis, Small Cell Lung Cancer, limfoma maligna. 100 mg/m2/hari selama 3-5 hari.', 'Untuk kanker testis, SCLC, limfoma maligna. Maks 100 mg/m2/hari selama 3-5 hari.', 'Aktif', 'Sistem', nowStr],
      ['OBT-006', 'Filgrastrim', '300 SK inj 0,5 ml', 'Bisa Diklaim BPJS', 'Hanya untuk leukopenia berat pra/pasca kemoterapi atau protokol FLAG & RICE.', 'Hanya untuk leukopenia berat pra/pasca kemoterapi (leukosit < 4000/mm3 dan neutrofil < 1500/mm3); pemakaian protokol FLAG dan RICE. Maks 1 vial/hari selama 5 hari.', 'Aktif', 'Sistem', nowStr],
      ['OBT-007', 'Fludarabin', 'tab sal 10 mg (10 SK), serb inj 50 mg (50 SK)', 'Bisa Diklaim BPJS', 'Hanya untuk B-CLL; alternatif pengganti klorambusil untuk terapi CLL. Dosis 30 mg/m2/hari selama 5 hari.', 'Hanya untuk B-CLL; alternatif klorambusil pada CLL. Dosis 30 mg/m2/hari selama 5 hari.', 'Aktif', 'Sistem', nowStr],
      ['OBT-008', 'Fluorourasil (5-FU)', 'inj 50 mg/mL (500 SK vial 10 mL)', 'Bisa Diklaim BPJS', 'Untuk kanker kepala-leher, saluran cerna, payudara, leher rahim. Nasofaring: 1.000 mg/m2/hari selama seminggu. Kolorektal: 2.800 mg/m2/46 jam tiap 2 minggu.', 'Untuk kanker kepala-leher, saluran cerna, payudara, leher rahim. R maks nasofaring 1.000 mg/m2/hari seminggu; kolorektal 2.800 mg/m2/46 jam tiap 2 minggu.', 'Aktif', 'Sistem', nowStr],
      ['OBT-009', 'Gemsitabin inj', 'inj 200 mg (200 SK 5 ml), inj 1.000 mg (1000 SK 25 ml)', 'Bisa Diklaim BPJS', 'NSCLC (stadium IIIA, IIIB, IV); adenokarsinoma pankreas (II/III non-resectable atau IV); muscle invasive bladder cancer; kombinasi paklitaksel untuk Ca mammae lanjut pasca antrasiklin; Ca ovarium kambuh pasca platinum. Maks 1.000 mg/m2/minggu.', 'NSCLC IIIA/IIIB/IV; adeno ca pankreas II/III/IV; muscle invasive bladder ca; kombinasi paklitaksel untuk Ca mammae stadium lanjut. Maks 1000 mg/m2/minggu.', 'Aktif', 'Sistem', nowStr],
      ['OBT-010', 'Ifosfamid', 'inj 500 mg (500 SK), inj 1.000 mg (1000 SK), inj 2.000 mg (2000 SK)', 'Bisa Diklaim BPJS', 'Diberikan bersama Mesna. Dosis 5.000 mg/m2/hari setiap 3 minggu bersama Mesna.', 'Diberikan bersama Mesna. Maks 5000 mg/m2/hari tiap 3 minggu bersama Mesna.', 'Aktif', 'Sistem', nowStr],
      ['OBT-011', 'Irinotekan', 'inj/inf 20 mg/mL (40 SK 2 ml, 100 SK 5 ml)', 'Bisa Diklaim BPJS', 'Hanya untuk kanker kolorektal (harus bersama 5-FU dan kalsium folinat/leukovorin) atau SCLC kombinasi sisplatin. 125 mg/m2 tiap minggu diulang tiap 3 minggu atau 180 mg/m2 tiap 2 minggu.', 'Hanya untuk ca kolorektal bersama 5-FU & kalsium folinat; atau SCLC kombinasi sisplatin. Maks 125 mg/m2 tiap minggu diulang tiap 3 minggu atau 180 mg/m2 tiap 2 minggu.', 'Aktif', 'Sistem', nowStr],
      ['OBT-012', 'Kalsium Folinat (Leukovorin, Ca)', 'tab 15 mg (15 SK), inj 10 mg/mL (10 SK)', 'Bisa Diklaim BPJS', 'Pencegahan efek toksik metotreksat dan memperkuat efek 5-fluorourasil. Sesuai dosis metotreksat atau 400 mg/m2 setiap 2 minggu bersama 5-FU.', 'Untuk pencegahan efek toksik metotreksat dan memperkuat efek 5-fluorourasil.', 'Aktif', 'Sistem', nowStr],
      ['OBT-013', 'Karboplatin', 'inj 10 mg/mL (150 SK 15 mL, 450 SK 45 mL)', 'Bisa Diklaim BPJS', 'AUC (Area Under the Curve) 5-6 setiap 3 minggu.', 'AUC (Area Under the Curve) 5-6 setiap 3 minggu.', 'Aktif', 'Sistem', nowStr],
      ['OBT-014', 'Mesna', 'inj 100 mg/mL (400 SK amp 4 ml)', 'Bisa Diklaim BPJS', 'Hanya untuk terapi dengan ifosfamid (maks 60% dosis ifosfamid/hari maks 5 hari tiap 3 minggu) atau siklofosfamid dosis tinggi (>1 g/m2, maks 100% dosis siklofosfamid/hari).', 'Hanya diberikan untuk terapi yang memakai ifosfamid atau siklofosfamid dosis tinggi. Sesuai dosis ifosfamid/siklofosfamid dosis tinggi.', 'Aktif', 'Sistem', nowStr],
      ['OBT-015', 'Paklitaksel', 'inj 6 mg/mL (30 SK 5 ml, 100 SK 16,67 ml, 300 SK 50 mL)', 'Bisa Diklaim BPJS', 'Untuk kanker ovarium dikombinasikan dengan sisplatin atau karboplatin setiap 3 minggu. Dosis paklitaksel: 175 mg/m2/kali.', 'Untuk kanker ovarium dalam kombinasi dengan sisplatin atau karboplatin tiap 3 minggu. Dosis 175 mg/m2/kali.', 'Aktif', 'Sistem', nowStr],
      ['OBT-016', 'Rituksimab', 'inj 10 mg/mL (100 SK 10 ml, 500 SK 50 ml)', 'Bisa Diklaim BPJS', 'Untuk Diffuse Large B-Cell Lymphoma (DLBCL) dengan CD20 positif atau CLL dengan CD20 positif. 375 mg/m2 setiap 3 minggu, maks 6 siklus.', 'DLBCL dengan pemeriksaan CD20+, CD45+, CD3+ atau terapi CLL dengan CD20+. Maks 375 mg/m2 setiap 3 minggu.', 'Aktif', 'Sistem', nowStr],
      ['OBT-017', 'Sisplatin', '10 SK serb inj 10 mg/vial, 50 SK serb inj 50 mg/vial', 'Bisa Diklaim BPJS', 'Sesuai restriksi dosis kemoterapi Fornas.', 'Maks 100 mg/m2/hari ulang tiap 3 minggu.', 'Aktif', 'Sistem', nowStr],
      ['OBT-018', 'Trastuzumab', 'serb inj 440 mg (440 SK vial 20 ml)', 'Bisa Diklaim BPJS', 'Terapi adjuvan Ca mammae stadium dini dengan HER2 IHK +++ atau ++ (konfirmasi FISH/CISH +) maks 18 siklus; Ca mammae metastatik HER2 +++ maks 8 siklus atau hingga progresi penyakit.', 'Sesuai Restriksi Fornas: Ca mammae metastatik maks 8x siklus, atau terapi adjuvan Ca mammae stadium dini maks 18x siklus.', 'Aktif', 'Sistem', nowStr],
      ['OBT-019', 'Vinkristin', 'inj 1 mg/mL (1 SK 1 mL, 2 SK 2 mL)', 'Bisa Diklaim BPJS', '1,5 mg/m2 maks weekly dose 2 mg. Kecuali untuk ALL maks 3 tahun.', '1,5 mg/m2 maks weekly dose 2 mg. Kecuali untuk ALL maks 3 tahun.', 'Aktif', 'Sistem', nowStr],
      ['OBT-020', 'Zoledronic Acid (Asam Zoledronat)', 'inf 4 mg/100 mL (4 SK inj 100 mL)', 'Bisa Diklaim BPJS', 'Hiperkalsemia akibat keganasan dan metastatik tulang. Maks 1 vial/bulan.', 'Hiperkalsemia akibat keganasan dan metastase tulang. Maks 1 vial/bulan.', 'Aktif', 'Sistem', nowStr]
    ];
  } else if (sheetName === 'PengaturanKontakWA') {
    rows = [
      ['WA-JADWAL', 'Tanya Jadwal & Pendaftaran Poli', 'Hubungi Admin untuk cek jadwal kontrol, pindah hari, atau daftar antrean', '6281200000001', 'Assalamu\'alaikum Admin Poli Kanker RS Muhammadiyah, saya {NAMA} (No. RM: {NORM}) ingin menanyakan jadwal kontrol / antrean rawat jalan saya.', 'Aktif', 'Sistem', nowStr],
      ['WA-PERAWAT', 'Konsultasi Keluhan ke Perawat', 'Ceritakan keluhan mual, lemas, sariawan, atau efek samping setelah kemoterapi', '6281200000003', 'Assalamu\'alaikum Perawat Poli Kanker RS Muhammadiyah, saya {NAMA} (No. RM: {NORM}) ingin berkonsultasi mengenai keluhan efek samping setelah terapi.', 'Aktif', 'Sistem', nowStr],
      ['WA-DOKTER', 'Konsultasi Medis Tim Dokter', 'Tanya hasil laboratorium atau rencana tindakan kemoterapi bersama tim dokter', '6281200000002', 'Assalamu\'alaikum Tim Dokter Onkologi RS Muhammadiyah, saya pasien {NAMA} (No. RM: {NORM}) ingin menanyakan hasil lab / arahan medis terapi saya.', 'Aktif', 'Sistem', nowStr],
      ['WA-FARMASI', 'Tanya Obat & Resep ke Farmasi', 'Cek status obat racikan kemoterapi atau cara minum obat di rumah', '6281200000004', 'Assalamu\'alaikum Farmasi/Apoteker RS Muhammadiyah, saya {NAMA} (No. RM: {NORM}) ingin menanyakan status resep dan aturan minum obat saya.', 'Aktif', 'Sistem', nowStr],
      ['WA-IGD', 'Darurat / Efek Samping Berat (IGD)', 'Khusus kondisi berat: demam tinggi ≥ 38,5°C, muntah terus-menerus, atau sesak', '6281200000001', 'DARURAT PASIEN KANKER RS Muhammadiyah: Saya {NAMA} (No. RM: {NORM}) mengalami keluhan berat setelah kemoterapi dan membutuhkan arahan segera ke IGD/Poli.', 'Aktif', 'Sistem', nowStr]
    ];
  } else if (sheetName === 'ProfilRumahSakit') {
    rows = [
      [
        'RS-MUH-01',
        'RS PKU Muhammadiyah — Unit Onkologi Terpadu',
        'Poli Penyakit Dalam Konsultan Hemato-Onkologi & Ruang Kemoterapi Rawat Jalan',
        'Layanan kemoterapi rawat jalan yang humanis, aman, terstandar klinis onkologi, dan ramah pasien lanjut usia beserta keluarga pendamping.',
        'SIKARAMU (Sistem Informasi Kanker Rawat Jalan Muhammadiyah) membantu pemantauan efek samping kemoterapi CTCAE v5.0 antar siklus, pencatatan tanda vital pra-kemo, verifikasi obat BPJS/Fornas, serta konsultasi cepat dengan Dokter, Perawat, dan Apoteker.',
        'Jl. KH. Ahmad Dahlan No. 20, Yogyakarta',
        'Senin–Sabtu · Pendaftaran 07.00–12.00 WIB · Poli & Kemoterapi 08.00–15.00 WIB',
        JSON.stringify([
          'Pemantauan Grafik Efek Samping CTCAE v5.0 per Siklus Kemoterapi',
          'Pendampingan Tim Terpadu Dokter, Perawat & Apoteker Onkologi',
          'Verifikasi Regimen & Obat Kemoterapi Terjamin BPJS / Fornas',
          'Lapor Keluhan & Konsultasi WhatsApp Ramah Lansia 1-Klik'
        ]),
        'Sistem',
        nowStr,
        '',
        '(0274) 512653 / IGD 24 Jam',
        'Unit Onkologi & Layanan SIKARAMU',
        'Pendampingan kemoterapi rawat jalan yang aman, ramah lansia, dan terhubung langsung dengan Dokter, Perawat, serta Apoteker.'
      ]
    ];
  } else if (sheetName === 'ArtikelKanker') {
    rows = [
      [
        'ART-' + ym + '-001',
        'Panduan Kemoterapi',
        'Persiapan Sebelum Menjalani Kemoterapi Rawat Jalan',
        'Informasi persiapan cek darah, istirahat cukup, dan hal yang dibawa saat datang ke Poli Onkologi.',
        '1. Pastikan pemeriksaan darah lengkap (Hb, Leukosit, Trombosit) sudah dilakukan sesuai arahan dokter H-1.\n2. Sarapan makanan bergizi dan minum air putih yang cukup sebelum berangkat ke poli.\n3. Bawa kartu identitas, kartu BPJS, dan daftar obat rutin yang diminum di rumah.\n4. Dampingi pasien lansia bersama satu keluarga agar nyaman selama infus berlangsung.',
        '',
        '081200000001',
        todayStr,
        'Aktif',
        'Sistem',
        nowStr
      ],
      [
        'ART-' + ym + '-002',
        'Deteksi & Nutrisi',
        'Menjaga Asupan Makan & Cairan Saat Mual Pasca Terapi',
        'Tips makan porsi kecil tapi sering agar tenaga tetap terjaga setelah pemberian obat kemo.',
        '1. Makanlah 5–6 kali sehari dalam porsi kecil agar lambung tidak penuh mendadak.\n2. Pilih makanan bersuhu sejuk atau hangat kuku dengan bau tidak menyengat.\n3. Hindari makanan berlemak, gorengan, atau terlalu pedas selama 3–5 hari setelah kemoterapi.\n4. Minum air putih, air jahe hangat, atau kuah bening sedikit demi sedikit.',
        '',
        '081200000003',
        todayStr,
        'Aktif',
        'Sistem',
        nowStr
      ],
      [
        'ART-' + ym + '-003',
        'Tanda Bahaya',
        'Kapan Harus Segera ke IGD Saat Menjalani Kemoterapi?',
        'Kenali tanda bahaya demam tinggi ≥ 38°C atau muntah hebat yang butuh pertolongan segera.',
        'Segera hubungi Poli Kanker atau langsung menuju IGD RS Muhammadiyah bila muncul tanda berikut:\n• Demam suhu ≥ 38°C atau menggigil hebat.\n• Muntah atau diare berat tidak berhenti lebih dari 24 jam.\n• Sesak napas, nyeri dada, atau perdarahan tidak berhenti.\n• Sariawan hebat hingga tidak bisa menelan air sama sekali.',
        '',
        '081200000001',
        todayStr,
        'Aktif',
        'Sistem',
        nowStr
      ],
      [
        'ART-' + ym + '-004',
        'Farmasi & Obat',
        'Panduan Aman Menyimpan & Minum Obat Kemoterapi Oral di Rumah',
        'Aturan penyimpanan obat, kebersihan tangan, dan hal yang diperhatikan selama terapi obat rumah.',
        '1. Minum obat tepat waktu sesuai jadwal yang tertulis di etiket dari Apoteker.\n2. Simpan obat di tempat kering, sejuk, terhindar dari sinar matahari langsung dan jangkauan anak.\n3. Jangan membelah atau menggerus tablet kemoterapi tanpa izin Dokter atau Apoteker.\n4. Hubungi tim Farmasi jika terlewat dosis atau ragu aturan pakai.',
        '',
        '081200000004',
        todayStr,
        'Aktif',
        'Sistem',
        nowStr
      ]
    ];
  } else if (sheetName === 'ObatAktifPasien') {
    rows = [
      ['OBP-' + ym + '-001', 'PSN-' + ym + '-001', 'Doksorubisin inj 50 mg/m²', 'BPJS', 'IV Hari 1 per 21 hari · IV Infus', 'Sitostatika Kemoterapi Regimen AC', 'SITOSTATIKA', nowStr],
      ['OBP-' + ym + '-002', 'PSN-' + ym + '-001', 'Siklofosfamid 500 mg/m²', 'BPJS', 'IV Hari 1 per 21 hari · IV Infus', 'Sitostatika Kemoterapi Regimen AC', 'SITOSTATIKA', nowStr],
      ['OBP-' + ym + '-003', 'PSN-' + ym + '-001', 'Ondansetron 8 mg', 'BPJS', '2 x 1 tablet (30 mnt ac) · Oral', 'Antiemetik Profilaksis CINV Akut/Delayed', 'ANTIEMETIK', nowStr],
      ['OBP-' + ym + '-004', 'PSN-' + ym + '-001', 'Deksametason 4 mg', 'BPJS', '2 x 1 tablet (H+1 s/d H+3) · Oral', 'Pencegahan CINV Delayed', 'ANTIEMETIK', nowStr],
      ['OBP-' + ym + '-005', 'PSN-' + ym + '-001', 'Amlodipin 10 mg', 'BPJS', '1 x 1 tablet pagi · Oral', 'Antihipertensi Komorbid', 'KOMORBID', nowStr],
      ['OBP-' + ym + '-006', 'PSN-' + ym + '-001', 'Omeprazole 20 mg', 'BPJS', '1 x 1 kapsul pagi ac · Oral', 'Gastroprotektor / Gastritis', 'ANTIEMETIK', nowStr],
      ['OBP-' + ym + '-007', 'PSN-' + ym + '-001', 'Parasetamol 500 mg', 'Mandiri', '3 x 1 tablet prn nyeri/demam · Oral', 'Analgesik Antipiretik', 'SUPORTIF', nowStr],
      ['OBP-' + ym + '-008', 'PSN-' + ym + '-002', 'Fluorourasil (5-FU) 400 mg/m²', 'BPJS', 'Sesuai jadwal siklus · IV Infus', 'Kemoterapi Kanker Kolorektal', 'SITOSTATIKA', nowStr]
    ];
  } else if (sheetName === 'CatatanDRP') {
    rows = [
      ['DRP-' + ym + '-001', 'PSN-' + ym + '-001', todayStr, 'Dosis Tidak Sesuai (Underdose Antiemetik)', 'Deksametason Oral 4 mg', 'Pasien menghentikan Deksametason pada H+1 karena khawatir efek samping bengkak sehingga muncul mual delayed.', 'Edukasi pentingnya melanjutkan Deksametason 4 mg 2x1 tablet pada H+1 s/d H+3 sesuai jadwal untuk mencegah mual lambat.', 'Aktif', 'apt. Rina Kartika, S.Farm'],
      ['DRP-' + ym + '-002', 'PSN-' + ym + '-001', todayStr, 'Interaksi Obat Potensial', 'Omeprazole & Antasida / Suplemen Oral', 'Pasien berisiko meminum suplemen atau antasida berdekatan dengan obat oral rutin sehingga menurunkan absorpsi.', 'Berikan jeda waktu konsumsi minimal 2 jam antara antasida dengan obat rutin atau suplemen zat besi.', 'Dalam Pemantauan', 'apt. Rina Kartika, S.Farm']
    ];
  } else if (sheetName === 'EvaluasiFinansial') {
    rows = [
      ['FIN-' + ym + '-001', 'PSN-' + ym + '-001', todayStr, '76', 'Tinggi', JSON.stringify(['Biaya Transportasi Antar-Kota', 'Penebusan Obat Suportif Non-Formularium', 'Penurunan Pendapatan Usaha Keluarga']), 'Pasien dan keluarga menyampaikan biaya transportasi antar-kabupaten ke RS rujukan cukup memberatkan ekonomi keluarga serta sempat menunda tebus obat kumur/suportif.', 'Belum Dirujuk', '', '', 'apt. Rina Kartika, S.Farm'],
      ['FIN-' + ym + '-002', 'PSN-' + ym + '-002', todayStr, '28', 'Rendah', JSON.stringify(['Seluruh Obat Utama Terjamin BPJS']), 'Pembiayaan kemoterapi utama tertanggung JKN-BPJS dengan kendali biaya keluarga stabil.', 'Belum Dirujuk', '', '', 'apt. Rina Kartika, S.Farm']
    ];
  } else if (sheetName === 'LogIntervensiFarmasi') {
    rows = [
      ['INT-' + ym + '-001', nowStr, 'PSN-' + ym + '-001', 'Siti Aminah', 'Tele-konseling Farmakoterapi', 'Klinis (Toksisitas)', 'Konseling penanganan mual akut-delayed pasca siklus 3 Regimen AC serta evaluasi dosis antiemetik oral.', 'Pasien memahami aturan jeda minum obat dan kepatuhan jadwal antiemetik H+1 s/d H+3.', addDaysWIB_(todayStr, 2), 'Dalam Evaluasi', 'apt. Rina Kartika, S.Farm'],
      ['INT-' + ym + '-002', nowStr, 'PSN-' + ym + '-002', 'Budi Santoso', 'Pengingat Personal & Rekonsiliasi', 'Farmakologis (DRP)', 'Rekonsiliasi obat rutin dan pengiriman pengingat jadwal minum obat komorbid berjarak dari kemoterapi.', 'Kepatuhan minum obat meningkat dan potensi interaksi obat dapat dicegah.', todayStr, 'Selesai', 'apt. Rina Kartika, S.Farm']
    ];
  }

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
  }
}

function addDaysWIB_(dateStr, days) {
  var parts = String(dateStr).split('-');
  var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]) + days);
  return Utilities.formatDate(d, 'Asia/Jakarta', 'yyyy-MM-dd');
}
