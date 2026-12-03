/**
 * SIKARAMU — Sistem Informasi Kanker Rawat Jalan Muhammadiyah
 * code.gs: Web App Entry Point, Pemetaan Indeks Kolom (COL), dan Backend API Controller
 */

var COL_PASIEN = {
  ID: 0,
  NO_RM: 1,
  NIK: 2,
  NAMA: 3,
  TGL_LAHIR: 4,
  JK: 5,
  NO_WA: 6,
  ALAMAT: 7,
  JENIS_KANKER: 8,
  STADIUM_AWAL: 9,
  ALERGI_OBAT: 10,
  DIBUAT_PADA: 11
};

var COL_KUNJUNGAN = {
  ID: 0,
  NO_ANTREAN: 1,
  TANGGAL: 2,
  ID_PASIEN: 3,
  NAMA_PASIEN: 4,
  DOKTER_TUJUAN: 5,
  JENIS_LAYANAN: 6,
  STATUS_ALUR: 7,
  KELUHAN_UTAMA: 8,
  DIBUAT_OLEH: 9,
  WAKTU_DAFTAR: 10
};

var COL_SKRINING = {
  ID: 0,
  ID_KUNJUNGAN: 1,
  ID_PASIEN: 2,
  TEKANAN_DARAH: 3,
  NADI: 4,
  SUHU: 5,
  RR: 6,
  BB_KG: 7,
  TB_CM: 8,
  BSA_M2: 9,
  CATATAN: 10,
  NAMA_PERAWAT: 11,
  WAKTU: 12,
  KONTEKS_JADWAL: 13
};

var COL_KONTAK_WA = {
  KODE: 0,
  NAMA_KEBUTUHAN: 1,
  DESKRIPSI: 2,
  NOMOR_WA: 3,
  TEMPLATE_PESAN: 4,
  STATUS_AKTIF: 5,
  DIUBAH_OLEH: 6,
  WAKTU_UPDATE: 7
};

var COL_CATATAN = {
  ID: 0,
  ID_KUNJUNGAN: 1,
  ID_PASIEN: 2,
  DIAGNOSIS: 3,
  STADIUM: 4,
  SIKLUS_TERAPI: 5,
  INSTRUKSI_MEDIS: 6,
  NAMA_DOKTER: 7,
  WAKTU: 8
};

var COL_CTCAE = {
  ID: 0,
  ID_PASIEN: 1,
  ID_KUNJUNGAN: 2,
  TANGGAL_LAPOR: 3,
  KATEGORI_GEJALA: 4,
  GRADE: 5,
  DESKRIPSI_KLINIS: 6,
  KELUHAN_PASIEN: 7,
  STATUS_VERIFIKASI: 8,
  PELAPOR: 9,
  TINDAK_LANJUT: 10,
  SIKLUS_KEMO: 11
};

var COL_PROFIL_RS = {
  KODE: 0,
  NAMA_RS: 1,
  UNIT_LAYANAN: 2,
  DESKRIPSI_RS: 3,
  DESKRIPSI_APLIKASI: 4,
  ALAMAT_RS: 5,
  JAM_OPERASIONAL: 6,
  KEUNGGULAN_JSON: 7,
  DIUBAH_OLEH: 8,
  WAKTU_UPDATE: 9,
  BANNER_URL: 10,
  HOTLINE_IGD: 11,
  HERO_JUDUL: 12,
  HERO_SUBJUDUL: 13
};

var COL_ARTIKEL = {
  ID: 0,
  KATEGORI: 1,
  JUDUL: 2,
  RINGKASAN: 3,
  ISI: 4,
  GAMBAR_URL: 5,
  NO_KONTAK: 6,
  TANGGAL: 7,
  STATUS: 8,
  DIBUAT_OLEH: 9,
  WAKTU_UPDATE: 10
};

var COL_RESEP = {
  ID: 0,
  ID_KUNJUNGAN: 1,
  ID_PASIEN: 2,
  NAMA_PASIEN: 3,
  NAMA_DOKTER: 4,
  DAFTAR_OBAT_JSON: 5,
  STATUS_RESEP: 6,
  CATATAN_APOTEKER: 7,
  NAMA_APOTEKER: 8,
  WAKTU_RESEP: 9,
  WAKTU_UPDATE: 10
};

var COL_JADWAL = {
  ID: 0,
  ID_PASIEN: 1,
  NAMA_PASIEN: 2,
  TANGGAL: 3,
  JAM: 4,
  JENIS_AGENDA: 5,
  DOKTER_PJ: 6,
  STATUS_JADWAL: 7,
  STATUS_WA: 8,
  CATATAN: 9
};

var COL_OBAT_AKTIF = {
  ID: 0,
  ID_PASIEN: 1,
  NAMA_OBAT_DOSIS: 2,
  STATUS_BPJS: 3,
  FREKUENSI_RUTE: 4,
  INDIKASI_KLINIS: 5,
  KATEGORI: 6,
  WAKTU_UPDATE: 7
};

var COL_DRP = {
  ID: 0,
  ID_PASIEN: 1,
  TANGGAL_TEMUAN: 2,
  JENIS_DRP: 3,
  OBAT_TERKAIT: 4,
  TEMUAN_KLINIS: 5,
  REKOMENDASI: 6,
  STATUS_DRP: 7,
  NAMA_APOTEKER: 8
};

var COL_FINANSIAL = {
  ID: 0,
  ID_PASIEN: 1,
  TANGGAL: 2,
  SKOR_COST: 3,
  TINGKAT_BEBAN: 4,
  PARAMETER_JSON: 5,
  CATATAN_KUALITATIF: 6,
  STATUS_RUJUKAN: 7,
  JALUR_RUJUKAN: 8,
  CATATAN_RUJUKAN: 9,
  DIUBAH_OLEH: 10
};

var COL_INTERVENSI_LOG = {
  ID: 0,
  WAKTU_TANGGAL: 1,
  ID_PASIEN: 2,
  NAMA_PASIEN: 3,
  JENIS_INTERVENSI: 4,
  DOMAIN_PEMICU: 5,
  RINGKASAN: 6,
  LUARAN_KLINIS: 7,
  TANGGAL_REEVALUASI: 8,
  STATUS: 9,
  PELAKSANA: 10
};

var COL_MASTER_CTCAE = {
  KODE: 0,
  NAMA_ISTILAH: 1,
  SISTEM_ORGAN: 2,
  GRADE_1: 3,
  GRADE_2: 4,
  GRADE_3: 5,
  GRADE_4: 6,
  GRADE_5: 7
};

var COL_EDUKASI = {
  ID: 0,
  KATEGORI_CTCAE: 1,
  JUDUL: 2,
  PENANGANAN: 3,
  TANDA_BAHAYA: 4,
  YOUTUBE_URL: 5,
  STATUS: 6,
  DIBUAT_OLEH: 7,
  WAKTU_UPDATE: 8
};

var COL_PESAN = {
  ID: 0,
  ID_PASIEN: 1,
  NAMA_PASIEN: 2,
  TARGET_PERAN: 3,
  PENGIRIM_ID: 4,
  PENGIRIM_NAMA: 5,
  PENGIRIM_PERAN: 6,
  ISI_PESAN: 7,
  LAMPIRAN_GEJALA: 8,
  WAKTU_KIRIM: 9,
  STATUS_BACA: 10
};

var COL_OBAT_BPJS = {
  KODE: 0,
  NAMA: 1,
  SEDIAAN: 2,
  STATUS_KLAIM: 3,
  RESTRIKSI_FORNAS: 4,
  RESTRIKSI_APOTEK: 5,
  STATUS_AKTIF: 6,
  DIUBAH_OLEH: 7,
  WAKTU_UPDATE: 8
};

function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('SIKARAMU — Sistem Informasi Kanker Rawat Jalan Muhammadiyah')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function doPost(e) {
  var out = function(obj) {
    return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
  };
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var body = JSON.parse(raw);
    var action = String(body.action || '').trim();
    var args = Array.isArray(body.args) ? body.args : [];
    var blocked = ['doGet', 'doPost', 'include', 'setupDatabase'];
    var g = typeof globalThis !== 'undefined' ? globalThis : this;
    if (!action || action.slice(-1) === '_' || blocked.indexOf(action) !== -1 || typeof g[action] !== 'function') {
      return out({ ok: false, error: 'Endpoint tidak diizinkan: ' + action });
    }
    var result = g[action].apply(g, args);
    return out(result);
  } catch (err) {
    return out({ ok: false, error: err && err.message ? err.message : String(err) });
  }
}

/* ============================================================================
 * HELPER DASAR: SPREADSHEET, FORMAT WAKTU, SANITASI, PENOMORAN MAX+1, PAGINATION
 * ============================================================================ */

function getSpreadsheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('Spreadsheet tidak ditemukan.');
  }
  return ss;
}

function getSheetRowsDisplay_(sheet) {
  if (!sheet) return [];
  var lastRow = sheet.getLastRow();
  var lastCol = sheet.getLastColumn();
  if (lastRow <= 1 || lastCol === 0) return [];
  return sheet.getRange(2, 1, lastRow - 1, lastCol).getDisplayValues();
}

function formatNowWIB_() {
  return Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
}

function formatTodayWIB_() {
  return Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');
}

function sanitizeCell_(val) {
  var s = String(val === null || val === undefined ? '' : val).trim();
  if (s && /^[=+\-@]/.test(s)) {
    s = "'" + s;
  }
  return s;
}

function normalizeWhatsApp_(phone) {
  var digits = String(phone || '').replace(/[^0-9]/g, '');
  if (!digits) return '';
  if (digits.indexOf('0') === 0) {
    digits = '62' + digits.substring(1);
  } else if (digits.indexOf('8') === 0) {
    digits = '62' + digits;
  }
  return digits;
}

function generateNextSequentialId_(rows, colIdx, prefix, padLen) {
  var maxNum = 0;
  for (var i = 0; i < rows.length; i++) {
    var val = String(rows[i][colIdx] || '');
    if (val.indexOf(prefix) === 0) {
      var tail = val.substring(prefix.length);
      var parsed = parseInt(tail, 10);
      if (!isNaN(parsed) && parsed > maxNum) {
        maxNum = parsed;
      }
    }
  }
  var next = String(maxNum + 1);
  while (next.length < padLen) {
    next = '0' + next;
  }
  return prefix + next;
}

function paginateArray_(items, page, limit) {
  var total = items.length;
  var totalPages = Math.max(1, Math.ceil(total / limit));
  var safePage = Math.min(page, totalPages);
  var start = (safePage - 1) * limit;
  var sliced = items.slice(start, start + limit);
  return {
    ok: true,
    items: sliced,
    pagination: {
      total: total,
      page: safePage,
      limit: limit,
      totalPages: totalPages
    }
  };
}

function getMasterCTCAEList_(ss) {
  var rows = getSheetRowsDisplay_(ss.getSheetByName('MasterCTCAE'));
  var list = [];
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    list.push({
      kode: r[COL_MASTER_CTCAE.KODE],
      namaIstilah: r[COL_MASTER_CTCAE.NAMA_ISTILAH],
      sistemOrgan: r[COL_MASTER_CTCAE.SISTEM_ORGAN],
      grades: {
        1: r[COL_MASTER_CTCAE.GRADE_1],
        2: r[COL_MASTER_CTCAE.GRADE_2],
        3: r[COL_MASTER_CTCAE.GRADE_3],
        4: r[COL_MASTER_CTCAE.GRADE_4],
        5: r[COL_MASTER_CTCAE.GRADE_5]
      }
    });
  }
  return list;
}

function getActiveBPJSDrugsList_(ss) {
  var rows = getSheetRowsDisplay_(ss.getSheetByName('MasterObatBPJS'));
  var list = [];
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    if (r[COL_OBAT_BPJS.STATUS_AKTIF] === 'Aktif') {
      list.push({
        kodeObat: r[COL_OBAT_BPJS.KODE],
        namaObat: r[COL_OBAT_BPJS.NAMA],
        sediaan: r[COL_OBAT_BPJS.SEDIAAN],
        statusKlaim: r[COL_OBAT_BPJS.STATUS_KLAIM],
        restriksiFornas: r[COL_OBAT_BPJS.RESTRIKSI_FORNAS],
        restriksiApotek: r[COL_OBAT_BPJS.RESTRIKSI_APOTEK]
      });
    }
  }
  return list;
}

function getDoctorsList_(ss) {
  var rows = getSheetRowsDisplay_(ss.getSheetByName('Users'));
  var docs = [];
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][COL_USERS.PERAN] === 'Dokter' && rows[i][COL_USERS.STATUS_AKTIF] === 'Aktif') {
      docs.push(rows[i][COL_USERS.NAMA]);
    }
  }
  return docs;
}

function getStaffWaContacts_(ss) {
  var rows = getSheetRowsDisplay_(ss.getSheetByName('Users'));
  var contacts = [];
  for (var i = 0; i < rows.length; i++) {
    var role = rows[i][COL_USERS.PERAN];
    if (role !== 'Pasien' && rows[i][COL_USERS.STATUS_AKTIF] === 'Aktif' && rows[i][COL_USERS.NO_WA]) {
      contacts.push({
        idUser: rows[i][COL_USERS.ID],
        namaLengkap: rows[i][COL_USERS.NAMA],
        peran: role,
        noWhatsApp: normalizeWhatsApp_(rows[i][COL_USERS.NO_WA])
      });
    }
  }
  return contacts;
}

function getOfficialWaContactsList_(ss, includeInactive) {
  var rows = getSheetRowsDisplay_(ss.getSheetByName('PengaturanKontakWA'));
  var list = [];
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    if (!includeInactive && r[COL_KONTAK_WA.STATUS_AKTIF] !== 'Aktif') continue;
    list.push({
      kodeKontak: r[COL_KONTAK_WA.KODE],
      namaKebutuhan: r[COL_KONTAK_WA.NAMA_KEBUTUHAN],
      deskripsi: r[COL_KONTAK_WA.DESKRIPSI],
      nomorWA: normalizeWhatsApp_(r[COL_KONTAK_WA.NOMOR_WA]),
      templatePesan: r[COL_KONTAK_WA.TEMPLATE_PESAN],
      statusAktif: r[COL_KONTAK_WA.STATUS_AKTIF],
      diubahOleh: r[COL_KONTAK_WA.DIUBAH_OLEH],
      waktuUpdate: r[COL_KONTAK_WA.WAKTU_UPDATE]
    });
  }
  return list;
}

function getPatientsLookupMap_(ss) {
  var rows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
  var map = {};
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    map[r[COL_PASIEN.ID]] = {
      idPasien: r[COL_PASIEN.ID],
      noRM: r[COL_PASIEN.NO_RM],
      namaPasien: r[COL_PASIEN.NAMA],
      noWA: r[COL_PASIEN.NO_WA],
      jenisKanker: r[COL_PASIEN.JENIS_KANKER],
      stadiumAwal: r[COL_PASIEN.STADIUM_AWAL],
      alergiObat: r[COL_PASIEN.ALERGI_OBAT]
    };
  }
  return map;
}

function getCTCAESeverityColor_(grade, statusVerif) {
  var gr = parseInt(grade, 10) || 1;
  if (gr >= 3 && statusVerif !== 'Ditindaklanjuti Dokter') return 'merah';
  if (gr >= 2) return 'oranye';
  return 'hijau';
}

function computePatientSeverityMap_(ss, ctcaeRowsOpt, patMapOpt) {
  var ctcaeRows = ctcaeRowsOpt || getSheetRowsDisplay_(ss.getSheetByName('EfekSampingCTCAE'));
  var patMap = patMapOpt || getPatientsLookupMap_(ss);
  var sevMap = {};

  var patIds = Object.keys(patMap);
  for (var p = 0; p < patIds.length; p++) {
    var pid = patIds[p];
    sevMap[pid] = {
      level: 'hijau',
      label: 'Ringan (Hijau)',
      grade: 0,
      gejala: 'Stabil / belum ada keluhan aktif',
      tanggal: '-',
      statusVerifikasi: 'Stabil',
      priorityRank: 3
    };
  }

  for (var i = 0; i < ctcaeRows.length; i++) {
    var r = ctcaeRows[i];
    var idP = r[COL_CTCAE.ID_PASIEN];
    if (!sevMap[idP]) continue;
    var gr = parseInt(r[COL_CTCAE.GRADE], 10) || 1;
    var stV = r[COL_CTCAE.STATUS_VERIFIKASI];
    var color = getCTCAESeverityColor_(gr, stV);
    var rank = color === 'merah' ? 1 : (color === 'oranye' ? 2 : 3);
    var cur = sevMap[idP];

    if (rank < cur.priorityRank || (rank === cur.priorityRank && gr >= cur.grade)) {
      sevMap[idP] = {
        level: color,
        label: color === 'merah' ? 'Perlu Tindakan Segera (Merah)' : (color === 'oranye' ? 'Berat / Perlu Evaluasi (Oranye)' : 'Ringan (Hijau)'),
        grade: gr,
        gejala: r[COL_CTCAE.KATEGORI_GEJALA],
        tanggal: r[COL_CTCAE.TANGGAL_LAPOR],
        statusVerifikasi: stV,
        priorityRank: rank
      };
    }
  }
  return sevMap;
}

/* ============================================================================
 * BOOTSTRAP DASHBOARD SESUAI PERAN + DATA GRAFIK RIIL + FEATURE FLAGS
 * ============================================================================ */

function dispatchAutoNotification_(ss, targetSpec, subject, bodyText) {
  try {
    var userSheet = ss.getSheetByName('Users');
    if (!userSheet) return;
    var uRows = getSheetRowsDisplay_(userSheet);
    var emails = [];
    var waNums = [];
    for (var i = 0; i < uRows.length; i++) {
      var r = uRows[i];
      if (r[COL_USERS.STATUS_AKTIF] !== 'Aktif') continue;
      var match = false;
      if (targetSpec.idPasien && r[COL_USERS.PERAN] === 'Pasien' && r[COL_USERS.ID_PASIEN_TERKAIT] === targetSpec.idPasien) {
        match = true;
      } else if (targetSpec.peran && r[COL_USERS.PERAN] === targetSpec.peran) {
        match = true;
      }
      if (!match) continue;
      var em = String(r[COL_USERS.EMAIL] || '').trim();
      if (em && em.indexOf('@') !== -1 && emails.indexOf(em) === -1) emails.push(em);
      var wa = String(r[COL_USERS.NO_WA] || '').trim();
      if (wa && waNums.indexOf(wa) === -1) waNums.push(wa);
    }

    for (var e = 0; e < emails.length; e++) {
      try {
        MailApp.sendEmail(emails[e], '[SIKARAMU] ' + subject, bodyText + '\n\n--\nSIKARAMU — Poli Onkologi RS Muhammadiyah');
      } catch (mailErr) {}
    }

    var props = PropertiesService.getScriptProperties();
    var waUrl = String(props.getProperty('WA_API_URL') || '').trim();
    var waToken = String(props.getProperty('WA_API_TOKEN') || '').trim();
    if (waUrl && waToken && waNums.length > 0) {
      for (var w = 0; w < waNums.length; w++) {
        try {
          UrlFetchApp.fetch(waUrl, {
            method: 'post',
            headers: { Authorization: waToken },
            payload: { target: waNums[w], message: '*' + subject + '*\n' + bodyText },
            muteHttpExceptions: true
          });
        } catch (waErr) {}
      }
    }
  } catch (err) {}
}

function buildNotificationsForSession_(ss, session, today) {
  var list = [];
  try {
    var msgRows = getSheetRowsDisplay_(ss.getSheetByName('PesanKonsultasi'));
    var rxRows = getSheetRowsDisplay_(ss.getSheetByName('ResepObat'));
    var jdRows = getSheetRowsDisplay_(ss.getSheetByName('JadwalKontrol'));
    var aeRows = getSheetRowsDisplay_(ss.getSheetByName('EfekSampingCTCAE'));
    var logRows = getSheetRowsDisplay_(ss.getSheetByName('LogIntervensiFarmasi'));

    if (session.peran === 'Pasien') {
      var pid = session.idPasienTerkait;
      for (var m = msgRows.length - 1; m >= 0 && list.length < 4; m--) {
        if (msgRows[m][COL_PESAN.ID_PASIEN] === pid && msgRows[m][COL_PESAN.PENGIRIM_PERAN] !== 'Pasien') {
          list.push({
            id: 'MSG-' + msgRows[m][COL_PESAN.ID],
            title: 'Balasan Chat dari ' + msgRows[m][COL_PESAN.PENGIRIM_PERAN],
            message: msgRows[m][COL_PESAN.PENGIRIM_NAMA] + ': ' + String(msgRows[m][COL_PESAN.ISI] || '').substring(0, 90),
            time: msgRows[m][COL_PESAN.WAKTU],
            targetTab: 'chat',
            level: 'info'
          });
        }
      }
      for (var r = rxRows.length - 1; r >= 0; r--) {
        if (rxRows[r][COL_RESEP.ID_PASIEN] === pid) {
          var stRx = rxRows[r][COL_RESEP.STATUS_RESEP];
          if (stRx === 'Racik' || stRx === 'Siap Diambil') {
            list.push({
              id: 'RX-' + rxRows[r][COL_RESEP.ID] + '-' + stRx,
              title: stRx === 'Siap Diambil' ? 'Obat Anda Siap Diambil!' : 'Obat Anda Sedang Diracik',
              message: 'Resep ' + rxRows[r][COL_RESEP.ID] + ' — ' + (rxRows[r][COL_RESEP.CATATAN_APOTEKER] || 'Silakan cek menu Obat Saya.'),
              time: rxRows[r][COL_RESEP.WAKTU_UPDATE] || rxRows[r][COL_RESEP.WAKTU_RESEP],
              targetTab: 'prescriptions',
              level: stRx === 'Siap Diambil' ? 'info' : 'warning'
            });
          }
          break;
        }
      }
      for (var j = jdRows.length - 1; j >= 0; j--) {
        if (jdRows[j][COL_JADWAL.ID_PASIEN] === pid && jdRows[j][COL_JADWAL.TANGGAL] >= today && jdRows[j][COL_JADWAL.STATUS_JADWAL] === 'Terjadwal') {
          list.push({
            id: 'JDW-' + jdRows[j][COL_JADWAL.ID],
            title: 'Jadwal ' + jdRows[j][COL_JADWAL.JENIS_AGENDA],
            message: jdRows[j][COL_JADWAL.TANGGAL] + ' jam ' + jdRows[j][COL_JADWAL.JAM] + ' WIB (' + jdRows[j][COL_JADWAL.DOKTER_PJ] + ')',
            time: jdRows[j][COL_JADWAL.TANGGAL],
            targetTab: 'schedules',
            level: 'info'
          });
          break;
        }
      }
      for (var l = logRows.length - 1; l >= 0; l--) {
        if (logRows[l][COL_INTERVENSI_LOG.ID_PASIEN] === pid) {
          list.push({
            id: 'LOG-' + logRows[l][COL_INTERVENSI_LOG.ID],
            title: 'Himbauan Farmasi: ' + logRows[l][COL_INTERVENSI_LOG.JENIS_INTERVENSI],
            message: String(logRows[l][COL_INTERVENSI_LOG.RINGKASAN] || '').substring(0, 100),
            time: logRows[l][COL_INTERVENSI_LOG.WAKTU_TANGGAL],
            targetTab: 'chat',
            level: 'info'
          });
          break;
        }
      }
    } else {
      for (var ms = msgRows.length - 1; ms >= 0 && list.length < 4; ms--) {
        if (msgRows[ms][COL_PESAN.PENGIRIM_PERAN] === 'Pasien' && (session.peran === 'Admin' || msgRows[ms][COL_PESAN.TARGET_PERAN] === session.peran)) {
          list.push({
            id: 'SMSG-' + msgRows[ms][COL_PESAN.ID],
            title: 'Pesan Pasien: ' + msgRows[ms][COL_PESAN.NAMA_PASIEN],
            message: String(msgRows[ms][COL_PESAN.ISI] || '').substring(0, 95),
            time: msgRows[ms][COL_PESAN.WAKTU],
            targetTab: 'chat',
            level: 'info'
          });
        }
      }
      for (var a = aeRows.length - 1; a >= 0 && list.length < 7; a--) {
        var gr = parseInt(aeRows[a][COL_CTCAE.GRADE], 10) || 1;
        if (aeRows[a][COL_CTCAE.STATUS_VERIFIKASI] === 'Belum Diverifikasi' || gr >= 3) {
          list.push({
            id: 'SAE-' + aeRows[a][COL_CTCAE.ID] + '-' + aeRows[a][COL_CTCAE.STATUS_VERIFIKASI],
            title: (gr >= 3 ? 'CTCAE Berat (Grade ' + gr + '): ' : 'Laporan CTCAE Baru: ') + aeRows[a][COL_CTCAE.KATEGORI_GEJALA],
            message: String(aeRows[a][COL_CTCAE.KELUHAN_PASIEN] || '').substring(0, 95),
            time: aeRows[a][COL_CTCAE.TANGGAL_LAPOR],
            targetTab: 'ctcae',
            level: gr >= 3 ? 'danger' : 'warning'
          });
        }
      }
      if (session.peran === 'Apoteker' || session.peran === 'Admin') {
        for (var rx = rxRows.length - 1; rx >= 0 && list.length < 9; rx--) {
          if (rxRows[rx][COL_RESEP.STATUS_RESEP] === 'Antre') {
            list.push({
              id: 'SRX-' + rxRows[rx][COL_RESEP.ID],
              title: 'E-Resep Antre Baru: ' + rxRows[rx][COL_RESEP.NAMA_PASIEN],
              message: 'Dari ' + rxRows[rx][COL_RESEP.NAMA_DOKTER] + ' · Menunggu penyiapan farmasi.',
              time: rxRows[rx][COL_RESEP.WAKTU_RESEP],
              targetTab: 'prescriptions',
              level: 'warning'
            });
          }
        }
      }
    }
  } catch (err) {}
  return list.slice(0, 10);
}

function getDashboardBootstrap(token) {
  try {
    var session = validateSession_(token);
    var ss = getSpreadsheet_();
    var today = formatTodayWIB_();
    var allowedFeatures = getAllowedFeaturesForSession_(ss, session);
    var masterCTCAE = getMasterCTCAEList_(ss);
    var doctors = getDoctorsList_(ss);
    var bpjsDrugs = getActiveBPJSDrugsList_(ss);
    var staffWaContacts = getStaffWaContacts_(ss);

    var kunjunganRows = getSheetRowsDisplay_(ss.getSheetByName('KunjunganPoli'));
    var ctcaeRows = getSheetRowsDisplay_(ss.getSheetByName('EfekSampingCTCAE'));
    var resepRows = getSheetRowsDisplay_(ss.getSheetByName('ResepObat'));
    var jadwalRows = getSheetRowsDisplay_(ss.getSheetByName('JadwalKontrol'));
    var pasienRows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
    var userRows = getSheetRowsDisplay_(ss.getSheetByName('Users'));

    var metrics = {};
    var chartSeries = [];
    var upcomingSchedules = [];
    var featuredDoctor = null;
    var severitySummary = { merah: 0, oranye: 0, hijau: 0 };
    var patientSeverityList = [];
    var pendingPrescriptionsList = [];

    if (session.peran === 'Pasien') {
      var myId = session.idPasienTerkait;
      var myPatient = getPatientsLookupMap_(ss)[myId] || null;
      var activeVisit = null;
      for (var i = kunjunganRows.length - 1; i >= 0; i--) {
        if (kunjunganRows[i][COL_KUNJUNGAN.ID_PASIEN] === myId) {
          activeVisit = {
            idKunjungan: kunjunganRows[i][COL_KUNJUNGAN.ID],
            noAntrean: kunjunganRows[i][COL_KUNJUNGAN.NO_ANTREAN],
            tanggal: kunjunganRows[i][COL_KUNJUNGAN.TANGGAL],
            dokter: kunjunganRows[i][COL_KUNJUNGAN.DOKTER_TUJUAN],
            layanan: kunjunganRows[i][COL_KUNJUNGAN.JENIS_LAYANAN],
            statusAlur: kunjunganRows[i][COL_KUNJUNGAN.STATUS_ALUR]
          };
          break;
        }
      }
      var activePrescription = null;
      for (var r = resepRows.length - 1; r >= 0; r--) {
        if (resepRows[r][COL_RESEP.ID_PASIEN] === myId) {
          activePrescription = {
            idResep: resepRows[r][COL_RESEP.ID],
            statusResep: resepRows[r][COL_RESEP.STATUS_RESEP],
            catatanApoteker: resepRows[r][COL_RESEP.CATATAN_APOTEKER],
            waktuUpdate: resepRows[r][COL_RESEP.WAKTU_UPDATE]
          };
          break;
        }
      }

      var mySchedules = [];
      for (var j = 0; j < jadwalRows.length; j++) {
        if (jadwalRows[j][COL_JADWAL.ID_PASIEN] === myId && jadwalRows[j][COL_JADWAL.STATUS_JADWAL] === 'Terjadwal') {
          mySchedules.push({
            idJadwal: jadwalRows[j][COL_JADWAL.ID],
            namaPasien: jadwalRows[j][COL_JADWAL.NAMA_PASIEN],
            tanggal: jadwalRows[j][COL_JADWAL.TANGGAL],
            jam: jadwalRows[j][COL_JADWAL.JAM],
            agenda: jadwalRows[j][COL_JADWAL.JENIS_AGENDA],
            dokter: jadwalRows[j][COL_JADWAL.DOKTER_PJ],
            catatan: jadwalRows[j][COL_JADWAL.CATATAN]
          });
        }
      }
      mySchedules.sort(function(a, b) { return a.tanggal < b.tanggal ? -1 : 1; });
      upcomingSchedules = mySchedules.slice(0, 4);
      var nextSchedule = upcomingSchedules.length > 0 ? upcomingSchedules[0] : null;

      // Grafik riil pasien: distribusi Grade CTCAE v5.0 (Grade 1..4) milik pasien
      var gCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
      var myCtcaeCount = 0;
      for (var c = 0; c < ctcaeRows.length; c++) {
        if (ctcaeRows[c][COL_CTCAE.ID_PASIEN] === myId) {
          myCtcaeCount++;
          var grVal = parseInt(ctcaeRows[c][COL_CTCAE.GRADE], 10);
          if (gCounts[grVal] !== undefined) gCounts[grVal]++;
        }
      }
      chartSeries = [
        { label: 'Grade 1', value: gCounts[1] },
        { label: 'Grade 2', value: gCounts[2] },
        { label: 'Grade 3', value: gCounts[3] },
        { label: 'Grade 4', value: gCounts[4] }
      ];

      featuredDoctor = {
        nama: activeVisit ? activeVisit.dokter : (doctors[0] || 'Tim Onkologi Muhammadiyah'),
        subjudul: 'Dokter Penanggung Jawab Onkologi',
        info1: activeVisit ? ('Antrean: ' + activeVisit.noAntrean) : 'Poli Kanker Rawat Jalan',
        info2: nextSchedule ? ('Kontrol: ' + nextSchedule.tanggal) : 'Jadwal fleksibel'
      };

      metrics = {
        totalLaporanCTCAE: myCtcaeCount,
        statusAntreanTerakhir: activeVisit ? activeVisit.statusAlur : 'Belum Ada Kunjungan',
        statusObatTerakhir: activePrescription ? activePrescription.statusResep : 'Tidak Ada Resep',
        jadwalBerikutnya: nextSchedule ? nextSchedule.tanggal : 'Belum Dijadwalkan',
        patientProfile: myPatient,
        activeVisit: activeVisit,
        activePrescription: activePrescription,
        nextSchedule: nextSchedule
      };
    } else {
      var visitsToday = 0;
      var waitingNurse = 0;
      var waitingDoctor = 0;
      var dateCounts = {};
      for (var k = 0; k < kunjunganRows.length; k++) {
        var kr = kunjunganRows[k];
        var tglK = kr[COL_KUNJUNGAN.TANGGAL];
        if (kr[COL_KUNJUNGAN.STATUS_ALUR] !== 'Batal') {
          dateCounts[tglK] = (dateCounts[tglK] || 0) + 1;
        }
        if (tglK === today && kr[COL_KUNJUNGAN.STATUS_ALUR] !== 'Batal') {
          visitsToday++;
        }
        if (kr[COL_KUNJUNGAN.STATUS_ALUR] === 'Menunggu Skrining') waitingNurse++;
        if (kr[COL_KUNJUNGAN.STATUS_ALUR] === 'Menunggu Dokter') waitingDoctor++;
      }

      // 5 tanggal terakhir untuk Bar Chart riil
      var dateKeys = Object.keys(dateCounts).sort();
      var recentDates = dateKeys.slice(-5);
      for (var dIdx = 0; dIdx < recentDates.length; dIdx++) {
        var dk = recentDates[dIdx];
        chartSeries.push({ label: dk.substring(5), value: dateCounts[dk] });
      }
      if (chartSeries.length === 0) {
        chartSeries.push({ label: today.substring(5), value: 0 });
      }

      var pendingPrescriptions = 0;
      var rxStatusCounts = { Antre: 0, Racik: 0, 'Siap Diambil': 0, Diserahkan: 0 };
      for (var p = 0; p < resepRows.length; p++) {
        var st = resepRows[p][COL_RESEP.STATUS_RESEP];
        if (rxStatusCounts[st] !== undefined) rxStatusCounts[st]++;
        if (st === 'Antre' || st === 'Racik' || st === 'Siap Diambil') {
          pendingPrescriptions++;
          pendingPrescriptionsList.push({
            idResep: resepRows[p][COL_RESEP.ID],
            namaPasien: resepRows[p][COL_RESEP.NAMA_PASIEN],
            namaDokter: resepRows[p][COL_RESEP.NAMA_DOKTER],
            statusResep: st,
            waktuResep: resepRows[p][COL_RESEP.WAKTU_RESEP]
          });
        }
      }
      pendingPrescriptionsList.reverse();
      pendingPrescriptionsList = pendingPrescriptionsList.slice(0, 5);

      var urgentCTCAE = 0;
      var unverifiedCTCAE = 0;
      for (var u = 0; u < ctcaeRows.length; u++) {
        var gr = parseInt(ctcaeRows[u][COL_CTCAE.GRADE], 10);
        if (gr >= 3 && ctcaeRows[u][COL_CTCAE.STATUS_VERIFIKASI] !== 'Ditindaklanjuti Dokter') {
          urgentCTCAE++;
        }
        if (ctcaeRows[u][COL_CTCAE.STATUS_VERIFIKASI] === 'Belum Diverifikasi') {
          unverifiedCTCAE++;
        }
      }

      var patMapAll = getPatientsLookupMap_(ss);
      var sevMapAll = computePatientSeverityMap_(ss, ctcaeRows, patMapAll);
      var sevIds = Object.keys(sevMapAll);
      for (var sv = 0; sv < sevIds.length; sv++) {
        var pidS = sevIds[sv];
        var sObj = sevMapAll[pidS];
        var pInfo = patMapAll[pidS];
        severitySummary[sObj.level] = (severitySummary[sObj.level] || 0) + 1;
        patientSeverityList.push({
          idPasien: pidS,
          noRM: pInfo.noRM,
          namaPasien: pInfo.namaPasien,
          jenisKanker: pInfo.jenisKanker,
          level: sObj.level,
          label: sObj.label,
          grade: sObj.grade,
          gejala: sObj.gejala,
          tanggal: sObj.tanggal,
          statusVerifikasi: sObj.statusVerifikasi,
          priorityRank: sObj.priorityRank
        });
      }
      patientSeverityList.sort(function(a, b) {
        if (a.priorityRank !== b.priorityRank) return a.priorityRank - b.priorityRank;
        return b.grade - a.grade;
      });

      if (session.peran === 'Dokter') {
        chartSeries = [
          { label: 'Ringan (Hijau)', value: severitySummary.hijau, color: '#16A34A' },
          { label: 'Berat (Oranye)', value: severitySummary.oranye, color: '#EA580C' },
          { label: 'Segera (Merah)', value: severitySummary.merah, color: '#DC2626' }
        ];
      } else if (session.peran === 'Apoteker') {
        chartSeries = [
          { label: 'Antre', value: rxStatusCounts.Antre, color: '#D97706' },
          { label: 'Racik', value: rxStatusCounts.Racik, color: '#2FA4A4' },
          { label: 'Siap', value: rxStatusCounts['Siap Diambil'], color: '#0284C7' },
          { label: 'Selesai', value: rxStatusCounts.Diserahkan, color: '#16A34A' }
        ];
      }

      var pendingApprovals = 0;
      for (var usr = 0; usr < userRows.length; usr++) {
        if (userRows[usr][COL_USERS.STATUS_AKTIF] === 'Menunggu Persetujuan' || userRows[usr][COL_USERS.PERMINTAAN_RESET_JSON]) {
          pendingApprovals++;
        }
      }

      var staffSchedules = [];
      for (var sj = 0; sj < jadwalRows.length; sj++) {
        if (jadwalRows[sj][COL_JADWAL.STATUS_JADWAL] === 'Terjadwal') {
          staffSchedules.push({
            idJadwal: jadwalRows[sj][COL_JADWAL.ID],
            namaPasien: jadwalRows[sj][COL_JADWAL.NAMA_PASIEN],
            tanggal: jadwalRows[sj][COL_JADWAL.TANGGAL],
            jam: jadwalRows[sj][COL_JADWAL.JAM],
            agenda: jadwalRows[sj][COL_JADWAL.JENIS_AGENDA],
            dokter: jadwalRows[sj][COL_JADWAL.DOKTER_PJ]
          });
        }
      }
      staffSchedules.sort(function(a, b) { return a.tanggal < b.tanggal ? -1 : 1; });
      upcomingSchedules = staffSchedules.slice(0, 4);

      featuredDoctor = {
        nama: session.peran === 'Dokter' ? session.namaLengkap : (doctors[0] || session.namaLengkap),
        subjudul: session.peran === 'Apoteker' ? 'Unit Farmasi Onkologi SIKARAMU' : (session.peran === 'Perawat' ? 'Unit Keperawatan Poli Kanker' : 'Poli Kanker Rawat Jalan Muhammadiyah'),
        info1: session.peran === 'Apoteker' ? (rxStatusCounts.Antre + ' resep antre · ' + rxStatusCounts.Racik + ' racik') : (visitsToday + ' kunjungan hari ini'),
        info2: session.peran === 'Dokter' ? (waitingDoctor + ' menunggu dokter') : (session.peran === 'Perawat' ? (waitingNurse + ' menunggu skrining') : (pendingPrescriptions + ' E-Resep aktif'))
      };

      metrics = {
        totalPasien: pasienRows.length,
        kunjunganHariIni: visitsToday,
        menungguSkrining: waitingNurse,
        menungguDokter: waitingDoctor,
        resepAktif: pendingPrescriptions,
        rxStatusCounts: rxStatusCounts,
        alertCTCAEUrgent: urgentCTCAE,
        unverifiedCTCAE: unverifiedCTCAE,
        pendingApprovals: pendingApprovals
      };
    }

    return {
      ok: true,
      today: today,
      user: session,
      allowedFeatures: allowedFeatures,
      metrics: metrics,
      chartSeries: chartSeries,
      upcomingSchedules: upcomingSchedules,
      featuredDoctor: featuredDoctor,
      severitySummary: severitySummary,
      patientSeverityList: patientSeverityList.slice(0, 12),
      pendingPrescriptionsList: pendingPrescriptionsList,
      masterCTCAE: masterCTCAE,
      doctors: doctors,
      bpjsDrugs: bpjsDrugs,
      staffWaContacts: staffWaContacts,
      officialWaContacts: getOfficialWaContactsList_(ss, false),
      hospitalProfile: session.peran === 'Admin' ? getHospitalProfileObj_(ss) : null,
      notifications: buildNotificationsForSession_(ss, session, today)
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

/* ============================================================================
 * MANAJEMEN FITUR PER PERAN (ADMIN)
 * ============================================================================ */

function getFeatureMatrix(token) {
  try {
    validateSession_(token, ['Admin']);
    var rows = getSheetRowsDisplay_(getSpreadsheet_().getSheetByName('PengaturanFitur'));
    var list = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      list.push({
        kodeFitur: r[COL_FITUR.KODE],
        namaFitur: r[COL_FITUR.NAMA],
        deskripsi: r[COL_FITUR.DESKRIPSI],
        aktifPasien: String(r[COL_FITUR.AKTIF_PASIEN]).toUpperCase() === 'YA',
        aktifDokter: String(r[COL_FITUR.AKTIF_DOKTER]).toUpperCase() === 'YA',
        aktifPerawat: String(r[COL_FITUR.AKTIF_PERAWAT]).toUpperCase() === 'YA',
        aktifApoteker: String(r[COL_FITUR.AKTIF_APOTEKER]).toUpperCase() === 'YA',
        diubahOleh: r[COL_FITUR.DIUBAH_OLEH],
        waktuUpdate: r[COL_FITUR.WAKTU_UPDATE]
      });
    }
    return { ok: true, items: list };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function updateRoleFeatureSetting(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var kodeFitur = String(d.kodeFitur || '').trim();
    var targetRole = String(d.targetRole || '').trim();
    var enabled = Boolean(d.enabled);

    var roleColMap = {
      Pasien: COL_FITUR.AKTIF_PASIEN,
      Dokter: COL_FITUR.AKTIF_DOKTER,
      Perawat: COL_FITUR.AKTIF_PERAWAT,
      Apoteker: COL_FITUR.AKTIF_APOTEKER
    };
    if (!kodeFitur || roleColMap[targetRole] === undefined) {
      return { ok: false, error: 'Parameter fitur atau peran tidak valid.' };
    }

    var sheet = getSpreadsheet_().getSheetByName('PengaturanFitur');
    var rows = getSheetRowsDisplay_(sheet);
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_FITUR.KODE] === kodeFitur) {
        var rowNum = i + 2;
        sheet.getRange(rowNum, roleColMap[targetRole] + 1).setValue(enabled ? 'YA' : 'TIDAK');
        sheet.getRange(rowNum, COL_FITUR.DIUBAH_OLEH + 1).setValue(session.namaLengkap);
        sheet.getRange(rowNum, COL_FITUR.WAKTU_UPDATE + 1).setValue(formatNowWIB_());
        SpreadsheetApp.flush();
        return { ok: true, message: 'Fitur "' + rows[i][COL_FITUR.NAMA] + '" untuk peran ' + targetRole + ' diubah ke ' + (enabled ? 'AKTIF' : 'NONAKTIF') + '.' };
      }
    }
    return { ok: false, error: 'Fitur tidak ditemukan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function resetDefaultFeatureMatrix(token) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Admin']);
    lock.waitLock(15000);

    var nowStr = formatNowWIB_();
    var defaults = [
      ['visits', 'Antrean & Pelayanan Poli', 'Pendaftaran kunjungan, antrean harian, skrining perawat, dan catatan dokter', 'YA', 'YA', 'YA', 'TIDAK', session.namaLengkap, nowStr],
      ['ctcae', 'Efek Samping CTCAE v5.0', 'Lapor keluhan efek samping mandiri, pantauan Hijau/Oranye/Merah, grafik per siklus kemo, dan verifikasi klinis', 'YA', 'YA', 'YA', 'YA', session.namaLengkap, nowStr],
      ['prescriptions', 'E-Resep & Farmasi BPJS', 'Pembuatan E-Resep Dokter, katalog obat kemoterapi BPJS, dan status racik obat', 'YA', 'YA', 'TIDAK', 'YA', session.namaLengkap, nowStr],
      ['schedules', 'Jadwal Kontrol & Pengingat WA', 'Jadwal kunjungan ulang / kemoterapi dan tombol pengingat WhatsApp', 'YA', 'TIDAK', 'YA', 'TIDAK', session.namaLengkap, nowStr],
      ['edukasi', 'Edukasi Digital & Video YouTube', 'Panduan penanganan cepat efek samping terhubung video edukasi YouTube', 'YA', 'TIDAK', 'YA', 'TIDAK', session.namaLengkap, nowStr],
      ['chat', 'Telekonsultasi Chat & WhatsApp', 'Chat langsung pasien ke Perawat, Dokter, atau Apoteker plus link WhatsApp', 'YA', 'YA', 'YA', 'YA', session.namaLengkap, nowStr],
      ['patients', 'Master Data Pasien', 'Daftar rekam medis, alergi obat, dan riwayat klinis pasien', 'TIDAK', 'YA', 'YA', 'YA', session.namaLengkap, nowStr],
      ['reports', 'Laporan PDF & Excel', 'Rekapitulasi kunjungan dan efek samping CTCAE untuk export PDF/Excel (Admin)', 'TIDAK', 'TIDAK', 'TIDAK', 'TIDAK', session.namaLengkap, nowStr]
    ];

    var sheet = getSpreadsheet_().getSheetByName('PengaturanFitur');
    var lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      sheet.getRange(2, 1, lastRow - 1, 9).clearContent();
    }
    sheet.getRange(2, 1, defaults.length, 9).setValues(defaults);
    SpreadsheetApp.flush();
    return { ok: true, message: 'Matriks fitur berhasil diselaraskan sesuai kapasitas standar Dokter, Perawat, dan Apoteker.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MODUL EDUKASI DIGITAL + VIDEO YOUTUBE (KELOLA ADMIN & AKSES PASIEN)
 * ============================================================================ */

function listEducations(token, params) {
  try {
    var session = validateSession_(token);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'edukasi');

    var p = params || {};
    var search = String(p.search || '').trim().toLowerCase();
    var kategori = String(p.kategori || '').trim();
    var page = Math.max(1, parseInt(p.page || 1, 10));
    var limit = Math.min(50, Math.max(4, parseInt(p.limit || 8, 10)));

    var rows = getSheetRowsDisplay_(ss.getSheetByName('EdukasiDigital'));
    var list = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (session.peran === 'Pasien' && r[COL_EDUKASI.STATUS] !== 'Aktif') continue;
      if (kategori && r[COL_EDUKASI.KATEGORI_CTCAE] !== kategori) continue;
      if (search) {
        var hay = (r[COL_EDUKASI.JUDUL] + ' ' + r[COL_EDUKASI.KATEGORI_CTCAE] + ' ' + r[COL_EDUKASI.PENANGANAN]).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }
      list.push({
        idEdukasi: r[COL_EDUKASI.ID],
        kategoriCTCAE: r[COL_EDUKASI.KATEGORI_CTCAE],
        judulMateri: r[COL_EDUKASI.JUDUL],
        penangananCepat: r[COL_EDUKASI.PENANGANAN],
        tandaBahayaIGD: r[COL_EDUKASI.TANDA_BAHAYA],
        youtubeURL: r[COL_EDUKASI.YOUTUBE_URL],
        statusTampil: r[COL_EDUKASI.STATUS],
        dibuatOleh: r[COL_EDUKASI.DIBUAT_OLEH],
        waktuUpdate: r[COL_EDUKASI.WAKTU_UPDATE]
      });
    }
    return paginateArray_(list, page, limit);
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function saveEducation(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Admin', 'Dokter', 'Perawat']);
    lock.waitLock(15000);

    var d = payload || {};
    var kategori = sanitizeCell_(d.kategoriCTCAE);
    var judul = sanitizeCell_(d.judulMateri);
    var penanganan = sanitizeCell_(d.penangananCepat);
    var tandaBahaya = sanitizeCell_(d.tandaBahayaIGD);
    var youtubeURL = String(d.youtubeURL || '').trim();
    var status = String(d.statusTampil || 'Aktif');

    if (!judul || !penanganan || !youtubeURL) {
      return { ok: false, error: 'Judul materi, panduan penanganan cepat, dan tautan YouTube wajib diisi.' };
    }

    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('EdukasiDigital');
    var rows = getSheetRowsDisplay_(sheet);
    var nowStr = formatNowWIB_();

    if (d.idEdukasi) {
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][COL_EDUKASI.ID] === d.idEdukasi) {
          sheet.getRange(i + 2, COL_EDUKASI.KATEGORI_CTCAE + 1, 1, 8).setValues([[
            kategori, judul, penanganan, tandaBahaya, youtubeURL, status, session.namaLengkap, nowStr
          ]]);
          SpreadsheetApp.flush();
          return { ok: true, message: 'Materi & tautan video edukasi berhasil diperbarui.' };
        }
      }
      return { ok: false, error: 'Materi edukasi tidak ditemukan.' };
    }

    var ym = formatTodayWIB_().substring(0, 7).replace('-', '');
    var newId = generateNextSequentialId_(rows, COL_EDUKASI.ID, 'EDU-' + ym + '-', 3);
    sheet.appendRow([newId, kategori, judul, penanganan, tandaBahaya, youtubeURL, status, session.namaLengkap, nowStr]);
    SpreadsheetApp.flush();
    return { ok: true, idEdukasi: newId, message: 'Materi edukasi baru berhasil ditambahkan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MODUL TELEKOMUNIKASI CHAT LANGSUNG + WHATSAPP + PANTAUAN ADMIN
 * ============================================================================ */

function listConsultationThreads(token, params) {
  try {
    var session = validateSession_(token);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'chat');

    var p = params || {};
    var targetPeranFilter = String(p.targetPeran || '').trim();
    var search = String(p.search || '').trim().toLowerCase();

    var rows = getSheetRowsDisplay_(ss.getSheetByName('PesanKonsultasi'));
    var patMap = getPatientsLookupMap_(ss);

    var threadMap = {};
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var idPas = r[COL_PESAN.ID_PASIEN];
      var tPeran = r[COL_PESAN.TARGET_PERAN];

      if (session.peran === 'Pasien' && idPas !== session.idPasienTerkait) continue;
      if ((session.peran === 'Dokter' || session.peran === 'Perawat' || session.peran === 'Apoteker') && tPeran !== session.peran) continue;
      if (session.peran === 'Admin' && targetPeranFilter && tPeran !== targetPeranFilter) continue;

      var key = idPas + '__' + tPeran;
      var pat = patMap[idPas] || {};
      threadMap[key] = {
        threadKey: key,
        idPasien: idPas,
        namaPasien: r[COL_PESAN.NAMA_PASIEN] || pat.namaPasien || '-',
        noRM: pat.noRM || '-',
        noWAPasien: pat.noWA || '',
        targetPeran: tPeran,
        lastMessage: r[COL_PESAN.ISI_PESAN],
        lastSender: r[COL_PESAN.PENGIRIM_NAMA],
        lastTime: r[COL_PESAN.WAKTU_KIRIM]
      };
    }

    var threads = [];
    var keys = Object.keys(threadMap);
    for (var k = 0; k < keys.length; k++) {
      var t = threadMap[keys[k]];
      if (search) {
        var hay = (t.namaPasien + ' ' + t.noRM + ' ' + t.targetPeran + ' ' + t.lastMessage).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }
      threads.push(t);
    }
    threads.sort(function(a, b) { return a.lastTime > b.lastTime ? -1 : 1; });

    return { ok: true, threads: threads };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function listConsultationMessages(token, params) {
  try {
    var session = validateSession_(token);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'chat');

    var p = params || {};
    var idPasien = session.peran === 'Pasien' ? session.idPasienTerkait : String(p.idPasien || '').trim();
    var targetPeran = String(p.targetPeran || 'Perawat').trim();

    if (session.peran === 'Dokter' || session.peran === 'Perawat' || session.peran === 'Apoteker') {
      targetPeran = session.peran;
    }

    var rows = getSheetRowsDisplay_(ss.getSheetByName('PesanKonsultasi'));
    var msgs = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (r[COL_PESAN.ID_PASIEN] === idPasien && r[COL_PESAN.TARGET_PERAN] === targetPeran) {
        msgs.push({
          idPesan: r[COL_PESAN.ID],
          pengirimId: r[COL_PESAN.PENGIRIM_ID],
          pengirimNama: r[COL_PESAN.PENGIRIM_NAMA],
          pengirimPeran: r[COL_PESAN.PENGIRIM_PERAN],
          isiPesan: r[COL_PESAN.ISI_PESAN],
          lampiranGejala: r[COL_PESAN.LAMPIRAN_GEJALA],
          waktuKirim: r[COL_PESAN.WAKTU_KIRIM]
        });
      }
    }
    return { ok: true, idPasien: idPasien, targetPeran: targetPeran, messages: msgs };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function sendConsultationMessage(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'chat');
    lock.waitLock(15000);

    var d = payload || {};
    var idPasien = session.peran === 'Pasien' ? session.idPasienTerkait : sanitizeCell_(d.idPasien);
    var targetPeran = sanitizeCell_(d.targetPeran || 'Perawat');
    var isiPesan = sanitizeCell_(d.isiPesan);
    var lampiranGejala = sanitizeCell_(d.lampiranGejala || '');

    if (session.peran === 'Dokter' || session.peran === 'Perawat' || session.peran === 'Apoteker') {
      targetPeran = session.peran;
    }

    if (!idPasien || !isiPesan) {
      return { ok: false, error: 'Pasien tujuan dan isi pesan konsultasi wajib diisi.' };
    }

    var pat = getPatientsLookupMap_(ss)[idPasien];
    var namaPasien = pat ? pat.namaPasien : session.namaLengkap;
    var sheet = ss.getSheetByName('PesanKonsultasi');
    var rows = getSheetRowsDisplay_(sheet);
    var ymd = formatTodayWIB_().replace(/-/g, '');
    var newId = generateNextSequentialId_(rows, COL_PESAN.ID, 'CHT-' + ymd + '-', 3);

    sheet.appendRow([
      newId,
      idPasien,
      namaPasien,
      targetPeran,
      session.idUser,
      session.namaLengkap,
      session.peran,
      isiPesan,
      lampiranGejala,
      formatNowWIB_(),
      'Terkirim'
    ]);
    SpreadsheetApp.flush();

    if (session.peran === 'Pasien') {
      dispatchAutoNotification_(ss, { peran: targetPeran }, 'Pesan Baru dari Pasien ' + namaPasien, isiPesan);
    } else {
      dispatchAutoNotification_(ss, { idPasien: idPasien }, 'Balasan Konsultasi dari ' + session.peran, session.namaLengkap + ': ' + isiPesan);
    }

    return { ok: true, idPesan: newId };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MODUL KATALOG OBAT KEMOTERAPI & KLAIM BPJS (FORNAS / APOTEK ONLINE)
 * ============================================================================ */

function listBPJSDrugs(token, params) {
  try {
    var session = validateSession_(token, ['Admin', 'Dokter', 'Apoteker', 'Perawat']);
    var ss = getSpreadsheet_();
    if (session.peran !== 'Admin') {
      assertFeatureAllowed_(ss, session, 'prescriptions');
    }

    var p = params || {};
    var search = String(p.search || '').trim().toLowerCase();
    var klaimFilter = String(p.statusKlaim || '').trim();
    var page = Math.max(1, parseInt(p.page || 1, 10));
    var limit = Math.min(50, Math.max(5, parseInt(p.limit || 10, 10)));

    var rows = getSheetRowsDisplay_(ss.getSheetByName('MasterObatBPJS'));
    var list = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (klaimFilter && r[COL_OBAT_BPJS.STATUS_KLAIM] !== klaimFilter) continue;
      if (search) {
        var hay = (r[COL_OBAT_BPJS.KODE] + ' ' + r[COL_OBAT_BPJS.NAMA] + ' ' + r[COL_OBAT_BPJS.SEDIAAN] + ' ' + r[COL_OBAT_BPJS.RESTRIKSI_FORNAS]).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }
      list.push({
        kodeObat: r[COL_OBAT_BPJS.KODE],
        namaObat: r[COL_OBAT_BPJS.NAMA],
        sediaan: r[COL_OBAT_BPJS.SEDIAAN],
        statusKlaim: r[COL_OBAT_BPJS.STATUS_KLAIM],
        restriksiFornas: r[COL_OBAT_BPJS.RESTRIKSI_FORNAS],
        restriksiApotek: r[COL_OBAT_BPJS.RESTRIKSI_APOTEK],
        statusAktif: r[COL_OBAT_BPJS.STATUS_AKTIF],
        diubahOleh: r[COL_OBAT_BPJS.DIUBAH_OLEH],
        waktuUpdate: r[COL_OBAT_BPJS.WAKTU_UPDATE]
      });
    }
    return paginateArray_(list, page, limit);
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function saveBPJSDrug(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Admin', 'Apoteker']);
    lock.waitLock(15000);

    var d = payload || {};
    var nama = sanitizeCell_(d.namaObat);
    var sediaan = sanitizeCell_(d.sediaan);
    var statusKlaim = sanitizeCell_(d.statusKlaim || 'Bisa Diklaim BPJS');
    var restriksiFornas = sanitizeCell_(d.restriksiFornas);
    var restriksiApotek = sanitizeCell_(d.restriksiApotek);
    var statusAktif = String(d.statusAktif || 'Aktif');

    if (!nama || !sediaan) {
      return { ok: false, error: 'Nama obat generik dan sediaan wajib diisi.' };
    }

    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('MasterObatBPJS');
    var rows = getSheetRowsDisplay_(sheet);
    var nowStr = formatNowWIB_();

    if (d.kodeObat) {
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][COL_OBAT_BPJS.KODE] === d.kodeObat) {
          sheet.getRange(i + 2, COL_OBAT_BPJS.NAMA + 1, 1, 8).setValues([[
            nama, sediaan, statusKlaim, restriksiFornas, restriksiApotek, statusAktif, session.namaLengkap, nowStr
          ]]);
          SpreadsheetApp.flush();
          return { ok: true, message: 'Ketentuan obat BPJS (' + nama + ') berhasil diperbarui.' };
        }
      }
      return { ok: false, error: 'Obat tidak ditemukan.' };
    }

    var newKode = generateNextSequentialId_(rows, COL_OBAT_BPJS.KODE, 'OBT-', 3);
    sheet.appendRow([newKode, nama, sediaan, statusKlaim, restriksiFornas, restriksiApotek, statusAktif, session.namaLengkap, nowStr]);
    SpreadsheetApp.flush();
    return { ok: true, kodeObat: newKode, message: 'Obat baru (' + newKode + ') ditambahkan ke katalog RS/BPJS.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MODUL DATA PASIEN (ADMIN & STAF)
 * ============================================================================ */

function listPatients(token, params) {
  try {
    var session = validateSession_(token, ['Admin', 'Dokter', 'Perawat', 'Apoteker']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'patients');

    var p = params || {};
    var search = String(p.search || '').trim().toLowerCase();
    var page = Math.max(1, parseInt(p.page || 1, 10));
    var limit = Math.min(50, Math.max(5, parseInt(p.limit || 10, 10)));

    var rows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
    var patMap = getPatientsLookupMap_(ss);
    var sevMap = computePatientSeverityMap_(ss, null, patMap);
    var list = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (search) {
        var hay = (r[COL_PASIEN.NO_RM] + ' ' + r[COL_PASIEN.NIK] + ' ' + r[COL_PASIEN.NAMA] + ' ' + r[COL_PASIEN.JENIS_KANKER]).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }
      var sev = sevMap[r[COL_PASIEN.ID]] || { level: 'hijau', label: 'Ringan (Hijau)', grade: 0, gejala: '-' };
      list.push({
        idPasien: r[COL_PASIEN.ID],
        noRM: r[COL_PASIEN.NO_RM],
        nik: r[COL_PASIEN.NIK],
        namaPasien: r[COL_PASIEN.NAMA],
        tanggalLahir: r[COL_PASIEN.TGL_LAHIR],
        jenisKelamin: r[COL_PASIEN.JK],
        noWhatsApp: r[COL_PASIEN.NO_WA],
        alamat: r[COL_PASIEN.ALAMAT],
        jenisKankerUtama: r[COL_PASIEN.JENIS_KANKER],
        stadiumAwal: r[COL_PASIEN.STADIUM_AWAL],
        alergiObat: r[COL_PASIEN.ALERGI_OBAT],
        dibuatPada: r[COL_PASIEN.DIBUAT_PADA],
        severityLevel: sev.level,
        severityLabel: sev.label,
        severityGrade: sev.grade,
        severityGejala: sev.gejala
      });
    }
    list.reverse();
    return paginateArray_(list, page, limit);
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function savePatient(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    validateSession_(token, ['Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('DataPasien');
    var rows = getSheetRowsDisplay_(sheet);

    var nama = sanitizeCell_(d.namaPasien);
    var nik = sanitizeCell_(d.nik);
    var tglLahir = sanitizeCell_(d.tanggalLahir);
    var jk = sanitizeCell_(d.jenisKelamin || 'Perempuan');
    var noWA = normalizeWhatsApp_(d.noWhatsApp);
    var alamat = sanitizeCell_(d.alamat);
    var jenisKanker = sanitizeCell_(d.jenisKankerUtama);
    var stadium = sanitizeCell_(d.stadiumAwal);
    var alergi = sanitizeCell_(d.alergiObat || 'Tidak Ada');

    if (!nama || !tglLahir || !jenisKanker) {
      return { ok: false, error: 'Nama pasien, tanggal lahir, dan jenis kanker utama wajib diisi.' };
    }

    if (d.idPasien) {
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][COL_PASIEN.ID] === d.idPasien) {
          var rowNum = i + 2;
          sheet.getRange(rowNum, COL_PASIEN.NIK + 1, 1, 9).setValues([[
            nik, nama, tglLahir, jk, noWA, alamat, jenisKanker, stadium, alergi
          ]]);
          SpreadsheetApp.flush();
          return { ok: true, idPasien: d.idPasien, message: 'Data pasien berhasil diperbarui.' };
        }
      }
      return { ok: false, error: 'Pasien tidak ditemukan.' };
    }

    var today = formatTodayWIB_();
    var ym = today.substring(0, 7).replace('-', '');
    var year = today.substring(0, 4);
    var newId = generateNextSequentialId_(rows, COL_PASIEN.ID, 'PSN-' + ym + '-', 3);
    var noRM = sanitizeCell_(d.noRM) || generateNextSequentialId_(rows, COL_PASIEN.NO_RM, 'RM-' + year + '-', 4);
    var nowStr = formatNowWIB_();

    sheet.appendRow([newId, noRM, nik, nama, tglLahir, jk, noWA, alamat, jenisKanker, stadium, alergi, nowStr]);

    if (d.buatAkunPasien && d.passwordAkun && String(d.passwordAkun).length >= 6) {
      var userSheet = ss.getSheetByName('Users');
      var userRows = getSheetRowsDisplay_(userSheet);
      var newUserId = generateNextSequentialId_(userRows, COL_USERS.ID, 'USR-' + ym + '-', 3);
      userSheet.appendRow([newUserId, noRM, hashPassword_(String(d.passwordAkun)), nama, 'Pasien', newId, 'Aktif', nowStr, noWA, '[]', '']);
    }

    SpreadsheetApp.flush();
    return { ok: true, idPasien: newId, noRM: noRM, message: 'Pasien baru berhasil didaftarkan (' + noRM + ').' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MODUL KUNJUNGAN & ANTREAN POLI
 * ============================================================================ */

function listVisits(token, params) {
  try {
    var session = validateSession_(token);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'visits');

    var p = params || {};
    var search = String(p.search || '').trim().toLowerCase();
    var status = String(p.status || '').trim();
    var date = String(p.date || '').trim();
    var page = Math.max(1, parseInt(p.page || 1, 10));
    var limit = Math.min(50, Math.max(5, parseInt(p.limit || 10, 10)));

    var rows = getSheetRowsDisplay_(ss.getSheetByName('KunjunganPoli'));
    var patientMap = getPatientsLookupMap_(ss);

    var ctcaeRows = getSheetRowsDisplay_(ss.getSheetByName('EfekSampingCTCAE'));
    var sevMap = computePatientSeverityMap_(ss, ctcaeRows, patientMap);
    var urgentPatients = {};
    for (var c = 0; c < ctcaeRows.length; c++) {
      var gr = parseInt(ctcaeRows[c][COL_CTCAE.GRADE], 10);
      if (gr >= 3 && ctcaeRows[c][COL_CTCAE.STATUS_VERIFIKASI] !== 'Ditindaklanjuti Dokter') {
        urgentPatients[ctcaeRows[c][COL_CTCAE.ID_PASIEN]] = gr;
      }
    }

    var skriningRows = getSheetRowsDisplay_(ss.getSheetByName('SkriningPerawat'));
    var skriningMap = {};
    for (var s = 0; s < skriningRows.length; s++) {
      skriningMap[skriningRows[s][COL_SKRINING.ID_KUNJUNGAN]] = {
        tekananDarah: skriningRows[s][COL_SKRINING.TEKANAN_DARAH],
        nadi: skriningRows[s][COL_SKRINING.NADI],
        suhu: skriningRows[s][COL_SKRINING.SUHU],
        rr: skriningRows[s][COL_SKRINING.RR],
        bb: skriningRows[s][COL_SKRINING.BB_KG],
        tb: skriningRows[s][COL_SKRINING.TB_CM],
        bsa: skriningRows[s][COL_SKRINING.BSA_M2],
        catatan: skriningRows[s][COL_SKRINING.CATATAN],
        perawat: skriningRows[s][COL_SKRINING.NAMA_PERAWAT]
      };
    }

    var filtered = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (session.peran === 'Pasien' && r[COL_KUNJUNGAN.ID_PASIEN] !== session.idPasienTerkait) continue;
      if (date && r[COL_KUNJUNGAN.TANGGAL] !== date) continue;
      if (status && r[COL_KUNJUNGAN.STATUS_ALUR] !== status) continue;

      var pat = patientMap[r[COL_KUNJUNGAN.ID_PASIEN]] || {};
      if (search) {
        var hay = (r[COL_KUNJUNGAN.ID] + ' ' + r[COL_KUNJUNGAN.NO_ANTREAN] + ' ' + r[COL_KUNJUNGAN.NAMA_PASIEN] + ' ' + (pat.noRM || '')).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }

      var sevV = sevMap[r[COL_KUNJUNGAN.ID_PASIEN]] || { level: 'hijau', label: 'Ringan (Hijau)', grade: 0 };
      filtered.push({
        idKunjungan: r[COL_KUNJUNGAN.ID],
        noAntrean: r[COL_KUNJUNGAN.NO_ANTREAN],
        tanggal: r[COL_KUNJUNGAN.TANGGAL],
        idPasien: r[COL_KUNJUNGAN.ID_PASIEN],
        noRM: pat.noRM || '-',
        namaPasien: r[COL_KUNJUNGAN.NAMA_PASIEN],
        jenisKanker: pat.jenisKanker || '-',
        alergiObat: pat.alergiObat || '-',
        dokterTujuan: r[COL_KUNJUNGAN.DOKTER_TUJUAN],
        jenisLayanan: r[COL_KUNJUNGAN.JENIS_LAYANAN],
        statusAlur: r[COL_KUNJUNGAN.STATUS_ALUR],
        keluhanUtama: r[COL_KUNJUNGAN.KELUHAN_UTAMA],
        waktuDaftar: r[COL_KUNJUNGAN.WAKTU_DAFTAR],
        urgentCTCAEGrade: urgentPatients[r[COL_KUNJUNGAN.ID_PASIEN]] || 0,
        severityLevel: sevV.level,
        severityLabel: sevV.label,
        skrining: skriningMap[r[COL_KUNJUNGAN.ID]] || null
      });
    }

    filtered.reverse();
    return paginateArray_(filtered, page, limit);
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function createVisit(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var idPasien = sanitizeCell_(d.idPasien);
    var dokterTujuan = sanitizeCell_(d.dokterTujuan);
    var jenisLayanan = sanitizeCell_(d.jenisLayanan || 'Kontrol Rutin');
    var keluhanUtama = sanitizeCell_(d.keluhanUtama);
    var tanggal = sanitizeCell_(d.tanggal || formatTodayWIB_());

    if (!idPasien || !dokterTujuan) {
      return { ok: false, error: 'Pasien dan Dokter tujuan wajib dipilih.' };
    }

    var ss = getSpreadsheet_();
    var pat = getPatientsLookupMap_(ss)[idPasien];
    if (!pat) return { ok: false, error: 'Data pasien tidak ditemukan.' };

    var sheet = ss.getSheetByName('KunjunganPoli');
    var rows = getSheetRowsDisplay_(sheet);
    var ymd = tanggal.replace(/-/g, '');
    var newId = generateNextSequentialId_(rows, COL_KUNJUNGAN.ID, 'KNJ-' + ymd + '-', 3);

    var dailyRows = [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_KUNJUNGAN.TANGGAL] === tanggal) dailyRows.push(rows[i]);
    }
    var noAntrean = generateNextSequentialId_(dailyRows, COL_KUNJUNGAN.NO_ANTREAN, 'A-', 3);

    sheet.appendRow([newId, noAntrean, tanggal, idPasien, pat.namaPasien, dokterTujuan, jenisLayanan, 'Menunggu Skrining', keluhanUtama || '-', session.namaLengkap, formatNowWIB_()]);
    SpreadsheetApp.flush();

    return { ok: true, idKunjungan: newId, noAntrean: noAntrean, message: 'Kunjungan didaftarkan dengan No. Antrean ' + noAntrean + '.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MODUL SKRINING PERAWAT & CATATAN MEDIS DOKTER (DENGAN OBAT BPJS)
 * ============================================================================ */

function saveNurseScreening(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Perawat', 'Dokter', 'Admin']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'visits');
    lock.waitLock(15000);

    var d = payload || {};
    var idKunjungan = sanitizeCell_(d.idKunjungan);
    var td = sanitizeCell_(d.tekananDarah);
    var nadi = Number(d.nadi || 0);
    var suhu = Number(d.suhu || 0);
    var rr = Number(d.rr || 0);
    var bb = Number(d.bbKg || 0);
    var tb = Number(d.tbCm || 0);
    var catatan = sanitizeCell_(d.catatanPerawat);

    if (!idKunjungan || !td || bb <= 0 || tb <= 0) {
      return { ok: false, error: 'Tekanan darah, berat badan (kg), dan tinggi badan (cm) wajib diisi valid.' };
    }

    var bsa = Math.sqrt((tb * bb) / 3600).toFixed(2);
    var kunjSheet = ss.getSheetByName('KunjunganPoli');
    var kunjRows = getSheetRowsDisplay_(kunjSheet);
    var visitRowIdx = -1;
    var idPasien = '';

    for (var i = 0; i < kunjRows.length; i++) {
      if (kunjRows[i][COL_KUNJUNGAN.ID] === idKunjungan) {
        visitRowIdx = i;
        idPasien = kunjRows[i][COL_KUNJUNGAN.ID_PASIEN];
        break;
      }
    }
    if (visitRowIdx === -1) return { ok: false, error: 'Kunjungan tidak ditemukan.' };

    var skrSheet = ss.getSheetByName('SkriningPerawat');
    var skrRows = getSheetRowsDisplay_(skrSheet);
    var ymd = formatTodayWIB_().replace(/-/g, '');
    var newId = generateNextSequentialId_(skrRows, COL_SKRINING.ID, 'SKR-' + ymd + '-', 3);

    skrSheet.appendRow([newId, idKunjungan, idPasien, td, nadi, suhu, rr, bb, tb, bsa, catatan || '-', session.namaLengkap, formatNowWIB_(), 'Antrean Poli']);
    kunjSheet.getRange(visitRowIdx + 2, COL_KUNJUNGAN.STATUS_ALUR + 1).setValue('Menunggu Dokter');

    if (d.ctcaeGejala && d.ctcaeGrade) {
      appendCTCAERow_(ss, {
        idPasien: idPasien,
        idKunjungan: idKunjungan,
        kategoriGejala: d.ctcaeGejala,
        grade: d.ctcaeGrade,
        keluhanPasien: d.ctcaeKeluhan || catatan,
        statusVerifikasi: 'Terverifikasi Perawat',
        pelapor: 'Perawat: ' + session.namaLengkap,
        tindakLanjut: d.ctcaeTindakLanjut || 'Dilaporkan ke dokter pemeriksa'
      });
    }

    SpreadsheetApp.flush();
    return { ok: true, idSkrining: newId, bsa: bsa, message: 'Skrining berhasil disimpan (BSA: ' + bsa + ' m²).' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Input riwayat data vital pasien untuk setiap jadwal kemoterapi (oleh Perawat / Dokter).
 */
function saveChemoVital(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Perawat', 'Dokter', 'Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var idPasien = sanitizeCell_(d.idPasien);
    var idJadwal = sanitizeCell_(d.idJadwal || '');
    var konteks = sanitizeCell_(d.konteksJadwal || (idJadwal ? ('Jadwal ' + idJadwal) : 'Pemantauan Kemoterapi'));
    var td = sanitizeCell_(d.tekananDarah);
    var nadi = Number(d.nadi || 0);
    var suhu = Number(d.suhu || 0);
    var rr = Number(d.rr || 0);
    var bb = Number(d.bbKg || 0);
    var tb = Number(d.tbCm || 0);
    var catatan = sanitizeCell_(d.catatanPerawat);

    if (!idPasien || !td || bb <= 0 || suhu <= 0) {
      return { ok: false, error: 'Pasien, tensi darah, suhu tubuh, dan berat badan (kg) wajib diisi dengan benar.' };
    }

    var ss = getSpreadsheet_();
    var pat = getPatientsLookupMap_(ss)[idPasien];
    if (!pat) return { ok: false, error: 'Data pasien tidak ditemukan.' };

    var bsa = tb > 0 ? Math.sqrt((tb * bb) / 3600).toFixed(2) : '-';
    var skrSheet = ss.getSheetByName('SkriningPerawat');
    var skrRows = getSheetRowsDisplay_(skrSheet);
    var ymd = formatTodayWIB_().replace(/-/g, '');
    var newId = generateNextSequentialId_(skrRows, COL_SKRINING.ID, 'SKR-' + ymd + '-', 3);

    skrSheet.appendRow([
      newId,
      idJadwal || 'KEMO-VITAL',
      idPasien,
      td,
      nadi,
      suhu,
      rr,
      bb,
      tb,
      bsa,
      catatan || '-',
      session.namaLengkap,
      formatNowWIB_(),
      konteks
    ]);

    if (idJadwal && d.tandaiHadir) {
      var jdwSheet = ss.getSheetByName('JadwalKontrol');
      var jdwRows = getSheetRowsDisplay_(jdwSheet);
      for (var j = 0; j < jdwRows.length; j++) {
        if (jdwRows[j][COL_JADWAL.ID] === idJadwal) {
          jdwSheet.getRange(j + 2, COL_JADWAL.STATUS_JADWAL + 1).setValue('Hadir');
          break;
        }
      }
    }

    SpreadsheetApp.flush();
    return { ok: true, idSkrining: newId, bsa: bsa, message: 'Riwayat data vital (' + pat.namaPasien + ') berhasil disimpan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function listOfficialWaContacts(token) {
  try {
    validateSession_(token, ['Admin']);
    return { ok: true, items: getOfficialWaContactsList_(getSpreadsheet_(), true) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function saveOfficialWaContact(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var kode = sanitizeCell_(d.kodeKontak);
    var nama = sanitizeCell_(d.namaKebutuhan);
    var deskripsi = sanitizeCell_(d.deskripsi);
    var nomorWA = normalizeWhatsApp_(d.nomorWA);
    var template = sanitizeCell_(d.templatePesan);
    var status = String(d.statusAktif || 'Aktif');

    if (!nama || !nomorWA || !template) {
      return { ok: false, error: 'Nama kebutuhan, nomor WhatsApp resmi RS, dan format pesan otomatis wajib diisi.' };
    }

    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('PengaturanKontakWA');
    var rows = getSheetRowsDisplay_(sheet);
    var nowStr = formatNowWIB_();

    if (kode) {
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][COL_KONTAK_WA.KODE] === kode) {
          sheet.getRange(i + 2, COL_KONTAK_WA.NAMA_KEBUTUHAN + 1, 1, 7).setValues([[
            nama, deskripsi, nomorWA, template, status, session.namaLengkap, nowStr
          ]]);
          SpreadsheetApp.flush();
          return { ok: true, message: 'Kontak WhatsApp resmi RS (' + nama + ') berhasil diperbarui.' };
        }
      }
    }

    var newKode = kode || generateNextSequentialId_(rows, COL_KONTAK_WA.KODE, 'WA-CUSTOM-', 2);
    sheet.appendRow([newKode, nama, deskripsi || '-', nomorWA, template, status, session.namaLengkap, nowStr]);
    SpreadsheetApp.flush();
    return { ok: true, kodeKontak: newKode, message: 'Kontak WhatsApp resmi RS baru berhasil ditambahkan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function saveDoctorRecord(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Dokter']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'visits');
    lock.waitLock(15000);

    var d = payload || {};
    var idKunjungan = sanitizeCell_(d.idKunjungan);
    var diagnosis = sanitizeCell_(d.diagnosis);
    var stadium = sanitizeCell_(d.stadium);
    var siklus = sanitizeCell_(d.siklusTerapi);
    var instruksi = sanitizeCell_(d.instruksiMedis);

    if (!idKunjungan || !diagnosis || !instruksi) {
      return { ok: false, error: 'Diagnosis dan instruksi medis dokter wajib diisi.' };
    }

    var kunjSheet = ss.getSheetByName('KunjunganPoli');
    var kunjRows = getSheetRowsDisplay_(kunjSheet);
    var visitRowIdx = -1;
    var idPasien = '';
    var namaPasien = '';

    for (var i = 0; i < kunjRows.length; i++) {
      if (kunjRows[i][COL_KUNJUNGAN.ID] === idKunjungan) {
        visitRowIdx = i;
        idPasien = kunjRows[i][COL_KUNJUNGAN.ID_PASIEN];
        namaPasien = kunjRows[i][COL_KUNJUNGAN.NAMA_PASIEN];
        break;
      }
    }
    if (visitRowIdx === -1) return { ok: false, error: 'Data kunjungan tidak ditemukan.' };

    var nowStr = formatNowWIB_();
    var today = formatTodayWIB_();
    var ym = today.substring(0, 7).replace('-', '');
    var ymd = today.replace(/-/g, '');

    var catSheet = ss.getSheetByName('CatatanDokter');
    var catRows = getSheetRowsDisplay_(catSheet);
    var newMedId = generateNextSequentialId_(catRows, COL_CATATAN.ID, 'MED-' + ymd + '-', 3);
    catSheet.appendRow([newMedId, idKunjungan, idPasien, diagnosis, stadium || '-', siklus || '-', instruksi, session.namaLengkap, nowStr]);

    var items = Array.isArray(d.obatList) ? d.obatList : [];
    var validItems = [];
    for (var m = 0; m < items.length; m++) {
      var item = items[m] || {};
      if (String(item.nama || '').trim()) {
        validItems.push({
          kodeObat: sanitizeCell_(item.kodeObat || ''),
          nama: sanitizeCell_(item.nama),
          dosis: sanitizeCell_(item.dosis || '-'),
          jumlah: sanitizeCell_(item.jumlah || '-'),
          catatan: sanitizeCell_(item.catatan || '-'),
          klaimBPJS: sanitizeCell_(item.klaimBPJS || 'Non-BPJS / Pendukung')
        });
      }
    }

    var nextStatus = 'Selesai';
    var createdResepId = '';
    if (validItems.length > 0) {
      var rspSheet = ss.getSheetByName('ResepObat');
      var rspRows = getSheetRowsDisplay_(rspSheet);
      createdResepId = generateNextSequentialId_(rspRows, COL_RESEP.ID, 'RSP-' + ym + '-', 3);
      rspSheet.appendRow([
        createdResepId, idKunjungan, idPasien, namaPasien, session.namaLengkap,
        JSON.stringify(validItems), 'Antre', 'Menunggu verifikasi farmasi & cek klaim BPJS', '-', nowStr, nowStr
      ]);
      nextStatus = 'Menunggu Obat';
    }

    if (d.tanggalKontrolBerikutnya) {
      var jdwSheet = ss.getSheetByName('JadwalKontrol');
      var jdwRows = getSheetRowsDisplay_(jdwSheet);
      var newJdwId = generateNextSequentialId_(jdwRows, COL_JADWAL.ID, 'JDW-' + ym + '-', 3);
      jdwSheet.appendRow([
        newJdwId, idPasien, namaPasien, sanitizeCell_(d.tanggalKontrolBerikutnya),
        sanitizeCell_(d.jamKontrolBerikutnya || '09:00'), sanitizeCell_(d.agendaKontrolBerikutnya || 'Kontrol Poli'),
        session.namaLengkap, 'Terjadwal', 'Belum Dikirim', sanitizeCell_(d.catatanKontrol || 'Bawa hasil lab sesuai instruksi dokter')
      ]);
    }

    kunjSheet.getRange(visitRowIdx + 2, COL_KUNJUNGAN.STATUS_ALUR + 1).setValue(nextStatus);
    SpreadsheetApp.flush();

    return {
      ok: true,
      idCatatan: newMedId,
      idResep: createdResepId,
      message: createdResepId
        ? 'Catatan medis & E-Resep (' + createdResepId + ') berhasil dikirim ke Apoteker.'
        : 'Catatan medis dokter berhasil disimpan.'
    };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function getPatientClinicalDetail(token, idPasien) {
  try {
    var session = validateSession_(token);
    var targetId = session.peran === 'Pasien' ? session.idPasienTerkait : String(idPasien || '').trim();
    if (!targetId) return { ok: false, error: 'ID Pasien tidak valid.' };

    var ss = getSpreadsheet_();
    var pat = getPatientsLookupMap_(ss)[targetId];
    if (!pat) return { ok: false, error: 'Data pasien tidak ditemukan.' };

    var skrRows = getSheetRowsDisplay_(ss.getSheetByName('SkriningPerawat'));
    var screenings = [];
    for (var i = skrRows.length - 1; i >= 0; i--) {
      if (skrRows[i][COL_SKRINING.ID_PASIEN] === targetId) {
        screenings.push({
          idSkrining: skrRows[i][COL_SKRINING.ID],
          idKunjungan: skrRows[i][COL_SKRINING.ID_KUNJUNGAN],
          tekananDarah: skrRows[i][COL_SKRINING.TEKANAN_DARAH],
          nadi: skrRows[i][COL_SKRINING.NADI],
          suhu: skrRows[i][COL_SKRINING.SUHU],
          rr: skrRows[i][COL_SKRINING.RR],
          bb: skrRows[i][COL_SKRINING.BB_KG],
          tb: skrRows[i][COL_SKRINING.TB_CM],
          bsa: skrRows[i][COL_SKRINING.BSA_M2],
          catatan: skrRows[i][COL_SKRINING.CATATAN],
          perawat: skrRows[i][COL_SKRINING.NAMA_PERAWAT],
          waktu: skrRows[i][COL_SKRINING.WAKTU],
          konteksJadwal: skrRows[i][COL_SKRINING.KONTEKS_JADWAL] || skrRows[i][COL_SKRINING.ID_KUNJUNGAN]
        });
      }
    }

    var catRows = getSheetRowsDisplay_(ss.getSheetByName('CatatanDokter'));
    var notes = [];
    for (var j = catRows.length - 1; j >= 0; j--) {
      if (catRows[j][COL_CATATAN.ID_PASIEN] === targetId) {
        notes.push({
          idCatatan: catRows[j][COL_CATATAN.ID],
          diagnosis: catRows[j][COL_CATATAN.DIAGNOSIS],
          stadium: catRows[j][COL_CATATAN.STADIUM],
          siklusTerapi: catRows[j][COL_CATATAN.SIKLUS_TERAPI],
          instruksiMedis: catRows[j][COL_CATATAN.INSTRUKSI_MEDIS],
          dokter: catRows[j][COL_CATATAN.NAMA_DOKTER],
          waktu: catRows[j][COL_CATATAN.WAKTU]
        });
      }
    }

    var aeRows = getSheetRowsDisplay_(ss.getSheetByName('EfekSampingCTCAE'));
    var ctcaeHistory = [];
    for (var k = aeRows.length - 1; k >= 0; k--) {
      if (aeRows[k][COL_CTCAE.ID_PASIEN] === targetId) {
        ctcaeHistory.push({
          idEfekSamping: aeRows[k][COL_CTCAE.ID],
          tanggalLapor: aeRows[k][COL_CTCAE.TANGGAL_LAPOR],
          kategoriGejala: aeRows[k][COL_CTCAE.KATEGORI_GEJALA],
          grade: parseInt(aeRows[k][COL_CTCAE.GRADE], 10),
          deskripsiKlinis: aeRows[k][COL_CTCAE.DESKRIPSI_KLINIS],
          keluhanPasien: aeRows[k][COL_CTCAE.KELUHAN_PASIEN],
          statusVerifikasi: aeRows[k][COL_CTCAE.STATUS_VERIFIKASI],
          pelapor: aeRows[k][COL_CTCAE.PELAPOR],
          tindakLanjut: aeRows[k][COL_CTCAE.TINDAK_LANJUT],
          siklusKemo: aeRows[k][COL_CTCAE.SIKLUS_KEMO] || 'Siklus 1'
        });
      }
    }

    return {
      ok: true,
      patient: pat,
      screenings: screenings.slice(0, 25),
      doctorNotes: notes.slice(0, 10),
      ctcaeHistory: ctcaeHistory.slice(0, 20)
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

/* ============================================================================
 * MODUL PEMANTAUAN EFEK SAMPING CTCAE v5.0 & GRAFIK SIKLUS KEMOTERAPI
 * ============================================================================ */

function normalizeCycleLabel_(rawLabel) {
  var s = String(rawLabel || '').trim();
  if (!s || s === '-') return '';
  var m = s.match(/siklus\s*(?:ke[-\s]*)?(\d+)/i);
  if (m && m[1]) {
    return 'Siklus ' + parseInt(m[1], 10);
  }
  return s;
}

function getCycleSortOrder_(cycleLabel, fallbackDate) {
  var m = String(cycleLabel || '').match(/(\d+)/);
  if (m && m[1]) {
    return parseInt(m[1], 10);
  }
  var ts = String(fallbackDate || '').replace(/[^0-9]/g, '').substring(0, 8);
  return 1000 + (parseInt(ts, 10) || 0);
}

function inferPatientCycle_(ss, idPasien, idKunjungan) {
  var catRows = getSheetRowsDisplay_(ss.getSheetByName('CatatanDokter'));
  if (idKunjungan && idKunjungan !== 'MANDIRI') {
    for (var i = catRows.length - 1; i >= 0; i--) {
      if (catRows[i][COL_CATATAN.ID_KUNJUNGAN] === idKunjungan && catRows[i][COL_CATATAN.SIKLUS_TERAPI]) {
        var norm1 = normalizeCycleLabel_(catRows[i][COL_CATATAN.SIKLUS_TERAPI]);
        if (norm1) return norm1;
      }
    }
  }
  var skrRows = getSheetRowsDisplay_(ss.getSheetByName('SkriningPerawat'));
  if (idKunjungan && idKunjungan !== 'MANDIRI') {
    for (var s = skrRows.length - 1; s >= 0; s--) {
      if (skrRows[s][COL_SKRINING.ID_KUNJUNGAN] === idKunjungan && skrRows[s][COL_SKRINING.KONTEKS_JADWAL]) {
        var norm2 = normalizeCycleLabel_(skrRows[s][COL_SKRINING.KONTEKS_JADWAL]);
        if (norm2) return norm2;
      }
    }
  }
  for (var j = catRows.length - 1; j >= 0; j--) {
    if (catRows[j][COL_CATATAN.ID_PASIEN] === idPasien && catRows[j][COL_CATATAN.SIKLUS_TERAPI]) {
      var norm3 = normalizeCycleLabel_(catRows[j][COL_CATATAN.SIKLUS_TERAPI]);
      if (norm3) return norm3;
    }
  }
  for (var k = skrRows.length - 1; k >= 0; k--) {
    if (skrRows[k][COL_SKRINING.ID_PASIEN] === idPasien && skrRows[k][COL_SKRINING.KONTEKS_JADWAL]) {
      var norm4 = normalizeCycleLabel_(skrRows[k][COL_SKRINING.KONTEKS_JADWAL]);
      if (norm4) return norm4;
    }
  }
  return 'Siklus 1';
}

function appendCTCAERow_(ss, opts) {
  var master = getMasterCTCAEList_(ss);
  var grade = parseInt(opts.grade, 10);
  var deskripsiKlinis = 'Grade ' + grade;

  for (var i = 0; i < master.length; i++) {
    if (master[i].namaIstilah === opts.kategoriGejala) {
      deskripsiKlinis = master[i].grades[grade] || deskripsiKlinis;
      break;
    }
  }

  var aeSheet = ss.getSheetByName('EfekSampingCTCAE');
  var aeRows = getSheetRowsDisplay_(aeSheet);
  var ym = formatTodayWIB_().substring(0, 7).replace('-', '');
  var newId = generateNextSequentialId_(aeRows, COL_CTCAE.ID, 'AE-' + ym + '-', 3);
  var siklusVal = normalizeCycleLabel_(opts.siklusKemo) || inferPatientCycle_(ss, opts.idPasien, opts.idKunjungan || 'MANDIRI');

  aeSheet.appendRow([
    newId, opts.idPasien, opts.idKunjungan || 'MANDIRI', formatNowWIB_(),
    sanitizeCell_(opts.kategoriGejala), String(grade), sanitizeCell_(deskripsiKlinis),
    sanitizeCell_(opts.keluhanPasien || '-'), opts.statusVerifikasi || 'Belum Diverifikasi',
    sanitizeCell_(opts.pelapor), sanitizeCell_(opts.tindakLanjut || '-'),
    sanitizeCell_(siklusVal)
  ]);
  return newId;
}

function getPatientCTCAECycleChart(token, requestedIdPasien) {
  try {
    var session = validateSession_(token, ['Dokter', 'Perawat', 'Apoteker', 'Admin']);
    var ss = getSpreadsheet_();
    if (session.peran !== 'Admin') {
      var feats = getAllowedFeaturesForSession_(ss, session);
      if (!feats.ctcae && !feats.prescriptions && !feats.patients) {
        throw new Error('AKSES_DITOLAK: Fitur pemantauan CTCAE sedang dinonaktifkan pada akun Anda.');
      }
    }

    var patMap = getPatientsLookupMap_(ss);
    var aeRows = getSheetRowsDisplay_(ss.getSheetByName('EfekSampingCTCAE'));
    var catRows = getSheetRowsDisplay_(ss.getSheetByName('CatatanDokter'));
    var skrRows = getSheetRowsDisplay_(ss.getSheetByName('SkriningPerawat'));

    // Peta kunjungan -> siklus fallback dari CatatanDokter & SkriningPerawat
    var visitCycleMap = {};
    for (var s = 0; s < skrRows.length; s++) {
      var sidK = skrRows[s][COL_SKRINING.ID_KUNJUNGAN];
      var sCtx = normalizeCycleLabel_(skrRows[s][COL_SKRINING.KONTEKS_JADWAL]);
      if (sidK && sCtx) visitCycleMap[sidK] = sCtx;
    }
    for (var c = 0; c < catRows.length; c++) {
      var cidK = catRows[c][COL_CATATAN.ID_KUNJUNGAN];
      var cCtx = normalizeCycleLabel_(catRows[c][COL_CATATAN.SIKLUS_TERAPI]);
      if (cidK && cCtx) visitCycleMap[cidK] = cCtx;
    }

    // Hitung jumlah event per pasien untuk dropdown pemilih pasien
    var countByPat = {};
    for (var a = 0; a < aeRows.length; a++) {
      var ap = aeRows[a][COL_CTCAE.ID_PASIEN];
      countByPat[ap] = (countByPat[ap] || 0) + 1;
    }

    var patIds = Object.keys(patMap);
    var patientOptions = [];
    for (var p = 0; p < patIds.length; p++) {
      var pid = patIds[p];
      var po = patMap[pid];
      patientOptions.push({
        idPasien: pid,
        noRM: po.noRM,
        namaPasien: po.namaPasien,
        jenisKanker: po.jenisKanker,
        eventCount: countByPat[pid] || 0
      });
    }
    patientOptions.sort(function(x, y) { return y.eventCount - x.eventCount; });

    var targetId = String(requestedIdPasien || '').trim();
    if (!targetId || !patMap[targetId]) {
      targetId = patientOptions.length > 0 ? patientOptions[0].idPasien : '';
    }

    if (!targetId) {
      return { ok: true, patient: null, patientOptions: [], cycles: [], summary: { totalEvents: 0, peakGrade: 0, trendLabel: 'Belum ada pasien', trendLevel: 'hijau' } };
    }

    var bucketMap = {};
    var totalEvents = 0;
    var peakGrade = 0;

    for (var i = 0; i < aeRows.length; i++) {
      var r = aeRows[i];
      if (r[COL_CTCAE.ID_PASIEN] !== targetId) continue;

      totalEvents++;
      var gr = parseInt(r[COL_CTCAE.GRADE], 10) || 1;
      if (gr > peakGrade) peakGrade = gr;

      var idKunj = r[COL_CTCAE.ID_KUNJUNGAN];
      var rawSiklus = r[COL_CTCAE.SIKLUS_KEMO] || visitCycleMap[idKunj] || '';
      var cycleLabel = normalizeCycleLabel_(rawSiklus);
      if (!cycleLabel) {
        cycleLabel = 'Laporan ' + String(r[COL_CTCAE.TANGGAL_LAPOR] || '').substring(0, 10);
      }

      if (!bucketMap[cycleLabel]) {
        bucketMap[cycleLabel] = {
          cycleLabel: cycleLabel,
          sortOrder: getCycleSortOrder_(cycleLabel, r[COL_CTCAE.TANGGAL_LAPOR]),
          firstDate: String(r[COL_CTCAE.TANGGAL_LAPOR] || '').substring(0, 10),
          maxGrade: 0,
          sumGrade: 0,
          count: 0,
          worstColor: 'hijau',
          events: []
        };
      }

      var b = bucketMap[cycleLabel];
      var stVer = r[COL_CTCAE.STATUS_VERIFIKASI];
      var color = getCTCAESeverityColor_(gr, stVer);
      if (gr > b.maxGrade) b.maxGrade = gr;
      b.sumGrade += gr;
      b.count++;

      if (color === 'merah' || (color === 'oranye' && b.worstColor === 'hijau')) {
        b.worstColor = color;
      }

      var dOnly = String(r[COL_CTCAE.TANGGAL_LAPOR] || '').substring(0, 10);
      if (dOnly && (!b.firstDate || dOnly < b.firstDate)) b.firstDate = dOnly;

      b.events.push({
        idEfekSamping: r[COL_CTCAE.ID],
        tanggalLapor: r[COL_CTCAE.TANGGAL_LAPOR],
        kategoriGejala: r[COL_CTCAE.KATEGORI_GEJALA],
        grade: gr,
        severityColor: color,
        keluhanPasien: r[COL_CTCAE.KELUHAN_PASIEN],
        statusVerifikasi: stVer,
        tindakLanjut: r[COL_CTCAE.TINDAK_LANJUT]
      });
    }

    var cycles = [];
    var keys = Object.keys(bucketMap);
    for (var k = 0; k < keys.length; k++) {
      var item = bucketMap[keys[k]];
      item.avgGrade = Number((item.sumGrade / item.count).toFixed(1));
      item.events.sort(function(e1, e2) { return e2.grade - e1.grade; });
      item.topSymptom = item.events.length > 0 ? item.events[0].kategoriGejala : '-';
      cycles.push(item);
    }

    cycles.sort(function(a, b) {
      if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
      return a.firstDate < b.firstDate ? -1 : 1;
    });

    var trendLabel = 'Data tunggal';
    var trendLevel = 'hijau';
    if (cycles.length >= 2) {
      var prevC = cycles[cycles.length - 2];
      var lastC = cycles[cycles.length - 1];
      if (lastC.maxGrade > prevC.maxGrade) {
        trendLabel = 'Toksisitas Meningkat (Grade ' + prevC.maxGrade + ' → ' + lastC.maxGrade + ')';
        trendLevel = lastC.maxGrade >= 3 ? 'merah' : 'oranye';
      } else if (lastC.maxGrade < prevC.maxGrade) {
        trendLabel = 'Membaik (Grade ' + prevC.maxGrade + ' → ' + lastC.maxGrade + ')';
        trendLevel = lastC.maxGrade >= 3 ? 'oranye' : 'hijau';
      } else {
        trendLabel = 'Stabil di Grade ' + lastC.maxGrade;
        trendLevel = lastC.worstColor;
      }
    } else if (cycles.length === 1) {
      trendLabel = 'Aktif pada ' + cycles[0].cycleLabel + ' (Maks Grade ' + cycles[0].maxGrade + ')';
      trendLevel = cycles[0].worstColor;
    }

    return {
      ok: true,
      patient: patMap[targetId],
      patientOptions: patientOptions,
      cycles: cycles,
      summary: {
        totalCycles: cycles.length,
        totalEvents: totalEvents,
        peakGrade: peakGrade,
        latestCycle: cycles.length > 0 ? cycles[cycles.length - 1].cycleLabel : '-',
        trendLabel: trendLabel,
        trendLevel: trendLevel
      }
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function listCTCAEEvents(token, params) {
  try {
    var session = validateSession_(token);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'ctcae');

    var p = params || {};
    var search = String(p.search || '').trim().toLowerCase();
    var gradeMin = parseInt(p.gradeMin || 0, 10);
    var severityColor = String(p.severityColor || '').trim().toLowerCase();
    var statusVerif = String(p.statusVerifikasi || '').trim();
    var page = Math.max(1, parseInt(p.page || 1, 10));
    var limit = Math.min(50, Math.max(5, parseInt(p.limit || 10, 10)));

    var rows = getSheetRowsDisplay_(ss.getSheetByName('EfekSampingCTCAE'));
    var patMap = getPatientsLookupMap_(ss);
    var filtered = [];

    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (session.peran === 'Pasien' && r[COL_CTCAE.ID_PASIEN] !== session.idPasienTerkait) continue;
      var gr = parseInt(r[COL_CTCAE.GRADE], 10) || 1;
      var rowColor = getCTCAESeverityColor_(gr, r[COL_CTCAE.STATUS_VERIFIKASI]);
      if (gradeMin > 0 && gr < gradeMin) continue;
      if (severityColor && rowColor !== severityColor) continue;
      if (statusVerif && r[COL_CTCAE.STATUS_VERIFIKASI] !== statusVerif) continue;

      var pat = patMap[r[COL_CTCAE.ID_PASIEN]] || {};
      if (search) {
        var hay = (r[COL_CTCAE.ID] + ' ' + (pat.namaPasien || '') + ' ' + (pat.noRM || '') + ' ' + r[COL_CTCAE.KATEGORI_GEJALA] + ' ' + r[COL_CTCAE.KELUHAN_PASIEN]).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }

      filtered.push({
        idEfekSamping: r[COL_CTCAE.ID],
        idPasien: r[COL_CTCAE.ID_PASIEN],
        namaPasien: pat.namaPasien || '-',
        noRM: pat.noRM || '-',
        noWA: pat.noWA || '',
        idKunjungan: r[COL_CTCAE.ID_KUNJUNGAN],
        tanggalLapor: r[COL_CTCAE.TANGGAL_LAPOR],
        kategoriGejala: r[COL_CTCAE.KATEGORI_GEJALA],
        grade: gr,
        severityColor: rowColor,
        deskripsiKlinis: r[COL_CTCAE.DESKRIPSI_KLINIS],
        keluhanPasien: r[COL_CTCAE.KELUHAN_PASIEN],
        statusVerifikasi: r[COL_CTCAE.STATUS_VERIFIKASI],
        pelapor: r[COL_CTCAE.PELAPOR],
        tindakLanjut: r[COL_CTCAE.TINDAK_LANJUT],
        siklusKemo: r[COL_CTCAE.SIKLUS_KEMO] || 'Siklus 1'
      });
    }

    filtered.reverse();
    return paginateArray_(filtered, page, limit);
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function submitCTCAEEvent(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Pasien', 'Perawat', 'Dokter', 'Admin']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'ctcae');
    lock.waitLock(15000);

    var d = payload || {};
    var idPasien = session.peran === 'Pasien' ? session.idPasienTerkait : sanitizeCell_(d.idPasien);
    var kategoriGejala = sanitizeCell_(d.kategoriGejala);
    var grade = parseInt(d.grade, 10);
    var keluhan = sanitizeCell_(d.keluhanPasien);

    if (!idPasien || !kategoriGejala || isNaN(grade)) {
      return { ok: false, error: 'Pasien, kategori gejala CTCAE, dan tingkat grade wajib diisi.' };
    }
    if (session.peran === 'Pasien' && (grade < 1 || grade > 4)) {
      return { ok: false, error: 'Pasien hanya dapat melaporkan keluhan Grade 1 hingga Grade 4.' };
    }
    if (grade < 1 || grade > 5) {
      return { ok: false, error: 'Grade CTCAE v5.0 harus berada pada rentang 1 sampai 5.' };
    }

    var statusVerif = session.peran === 'Pasien' ? 'Belum Diverifikasi' : (session.peran === 'Perawat' ? 'Terverifikasi Perawat' : 'Ditindaklanjuti Dokter');
    var newId = appendCTCAERow_(ss, {
      idPasien: idPasien,
      idKunjungan: d.idKunjungan || 'MANDIRI',
      kategoriGejala: kategoriGejala,
      grade: grade,
      keluhanPasien: keluhan,
      statusVerifikasi: statusVerif,
      pelapor: session.peran + ': ' + session.namaLengkap,
      tindakLanjut: d.tindakLanjut || '-',
      siklusKemo: d.siklusKemo || ''
    });
    SpreadsheetApp.flush();

    if (grade >= 3) {
      dispatchAutoNotification_(ss, { peran: 'Dokter' }, 'URGENT CTCAE Grade ' + grade + ' — ' + gejala, 'Pasien melaporkan keluhan berat: ' + keluhan);
      dispatchAutoNotification_(ss, { peran: 'Perawat' }, 'URGENT CTCAE Grade ' + grade + ' — ' + gejala, 'Pasien melaporkan keluhan berat: ' + keluhan);
    }

    return {
      ok: true,
      idEfekSamping: newId,
      isUrgent: grade >= 3,
      message: grade >= 3
        ? 'Laporan tersimpan sebagai URGENT (Grade ' + grade + '). Segera hubungi Poli/IGD RS Muhammadiyah bila gejala berat berlanjut.'
        : 'Laporan efek samping CTCAE v5.0 berhasil disimpan.'
    };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function verifyCTCAEEvent(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Perawat', 'Dokter']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'ctcae');
    lock.waitLock(15000);

    var d = payload || {};
    var idAE = sanitizeCell_(d.idEfekSamping);
    var newGrade = parseInt(d.grade, 10);
    var tindakLanjut = sanitizeCell_(d.tindakLanjut);

    if (!idAE || isNaN(newGrade) || newGrade < 1 || newGrade > 5) {
      return { ok: false, error: 'ID laporan dan Grade CTCAE v5.0 valid wajib diisi.' };
    }

    var sheet = ss.getSheetByName('EfekSampingCTCAE');
    var rows = getSheetRowsDisplay_(sheet);
    var master = getMasterCTCAEList_(ss);

    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_CTCAE.ID] === idAE) {
        var rowNum = i + 2;
        var gejala = rows[i][COL_CTCAE.KATEGORI_GEJALA];
        var deskripsi = rows[i][COL_CTCAE.DESKRIPSI_KLINIS];
        for (var m = 0; m < master.length; m++) {
          if (master[m].namaIstilah === gejala) {
            deskripsi = master[m].grades[newGrade] || deskripsi;
            break;
          }
        }
        var nextStatus = session.peran === 'Dokter' ? 'Ditindaklanjuti Dokter' : 'Terverifikasi Perawat';
        sheet.getRange(rowNum, COL_CTCAE.GRADE + 1).setValue(String(newGrade));
        sheet.getRange(rowNum, COL_CTCAE.DESKRIPSI_KLINIS + 1).setValue(deskripsi);
        sheet.getRange(rowNum, COL_CTCAE.STATUS_VERIFIKASI + 1).setValue(nextStatus);
        sheet.getRange(rowNum, COL_CTCAE.TINDAK_LANJUT + 1).setValue((tindakLanjut || '-') + ' [' + session.namaLengkap + ']');
        if (d.siklusKemo) {
          sheet.getRange(rowNum, COL_CTCAE.SIKLUS_KEMO + 1).setValue(sanitizeCell_(normalizeCycleLabel_(d.siklusKemo) || d.siklusKemo));
        }
        SpreadsheetApp.flush();
        return { ok: true, message: 'Verifikasi CTCAE (' + idAE + ') berhasil disimpan.' };
      }
    }
    return { ok: false, error: 'Data laporan efek samping tidak ditemukan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MODUL E-RESEP & APOTEKER (TERINTEGRASI RESTRIKSI BPJS)
 * ============================================================================ */

function listPrescriptions(token, params) {
  try {
    var session = validateSession_(token);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'prescriptions');

    var p = params || {};
    var search = String(p.search || '').trim().toLowerCase();
    var status = String(p.status || '').trim();
    var page = Math.max(1, parseInt(p.page || 1, 10));
    var limit = Math.min(50, Math.max(5, parseInt(p.limit || 10, 10)));

    var rows = getSheetRowsDisplay_(ss.getSheetByName('ResepObat'));
    var patMap = getPatientsLookupMap_(ss);
    var filtered = [];

    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (session.peran === 'Pasien' && r[COL_RESEP.ID_PASIEN] !== session.idPasienTerkait) continue;
      if (status && r[COL_RESEP.STATUS_RESEP] !== status) continue;

      var pat = patMap[r[COL_RESEP.ID_PASIEN]] || {};
      if (search) {
        var hay = (r[COL_RESEP.ID] + ' ' + r[COL_RESEP.NAMA_PASIEN] + ' ' + (pat.noRM || '') + ' ' + r[COL_RESEP.NAMA_DOKTER]).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }

      var obatList = parseJsonSafe_(r[COL_RESEP.DAFTAR_OBAT_JSON], []);
      filtered.push({
        idResep: r[COL_RESEP.ID],
        idKunjungan: r[COL_RESEP.ID_KUNJUNGAN],
        idPasien: r[COL_RESEP.ID_PASIEN],
        noRM: pat.noRM || '-',
        alergiObat: pat.alergiObat || 'Tidak Ada',
        namaPasien: r[COL_RESEP.NAMA_PASIEN],
        namaDokter: r[COL_RESEP.NAMA_DOKTER],
        obatList: obatList,
        statusResep: r[COL_RESEP.STATUS_RESEP],
        catatanApoteker: r[COL_RESEP.CATATAN_APOTEKER],
        namaApoteker: r[COL_RESEP.NAMA_APOTEKER],
        waktuResep: r[COL_RESEP.WAKTU_RESEP],
        waktuUpdate: r[COL_RESEP.WAKTU_UPDATE]
      });
    }

    filtered.reverse();
    return paginateArray_(filtered, page, limit);
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function updatePrescriptionStatus(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Apoteker']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'prescriptions');
    lock.waitLock(15000);

    var d = payload || {};
    var idResep = sanitizeCell_(d.idResep);
    var nextStatus = sanitizeCell_(d.statusResep);
    var catatan = sanitizeCell_(d.catatanApoteker);
    var validStatuses = ['Antre', 'Racik', 'Siap Diambil', 'Diserahkan'];

    if (!idResep || validStatuses.indexOf(nextStatus) === -1) {
      return { ok: false, error: 'Status resep tidak valid.' };
    }

    var sheet = ss.getSheetByName('ResepObat');
    var rows = getSheetRowsDisplay_(sheet);
    var nowStr = formatNowWIB_();

    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_RESEP.ID] === idResep) {
        var rowNum = i + 2;
        sheet.getRange(rowNum, COL_RESEP.STATUS_RESEP + 1).setValue(nextStatus);
        sheet.getRange(rowNum, COL_RESEP.CATATAN_APOTEKER + 1).setValue(catatan || rows[i][COL_RESEP.CATATAN_APOTEKER]);
        sheet.getRange(rowNum, COL_RESEP.NAMA_APOTEKER + 1).setValue(session.namaLengkap);
        sheet.getRange(rowNum, COL_RESEP.WAKTU_UPDATE + 1).setValue(nowStr);

        if (nextStatus === 'Diserahkan') {
          var idKunj = rows[i][COL_RESEP.ID_KUNJUNGAN];
          var kunjSheet = ss.getSheetByName('KunjunganPoli');
          var kunjRows = getSheetRowsDisplay_(kunjSheet);
          for (var k = 0; k < kunjRows.length; k++) {
            if (kunjRows[k][COL_KUNJUNGAN.ID] === idKunj) {
              kunjSheet.getRange(k + 2, COL_KUNJUNGAN.STATUS_ALUR + 1).setValue('Selesai');
              break;
            }
          }
        }

        SpreadsheetApp.flush();
        if (nextStatus === 'Racik' || nextStatus === 'Siap Diambil') {
          var pidRx = rows[i][COL_RESEP.ID_PASIEN];
          dispatchAutoNotification_(ss, { idPasien: pidRx }, 'Status Obat: ' + nextStatus, 'Resep ' + idResep + ' Anda berstatus "' + nextStatus + '". ' + (catatan || ''));
        }
        return { ok: true, message: 'Status E-Resep ' + idResep + ' diperbarui menjadi "' + nextStatus + '".' };
      }
    }
    return { ok: false, error: 'E-Resep tidak ditemukan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function quickPrescribeBPJSDrug(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Dokter', 'Admin']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'prescriptions');
    lock.waitLock(15000);

    var d = payload || {};
    var idPasien = sanitizeCell_(d.idPasien);
    var namaObat = sanitizeCell_(d.namaObat);
    var dosis = sanitizeCell_(d.dosis || 'Sesuai protokol LPT');
    var jumlah = sanitizeCell_(d.jumlah || '1 siklus');
    var catatan = sanitizeCell_(d.catatan || '');

    if (!idPasien || !namaObat) {
      return { ok: false, error: 'Pasien dan obat wajib dipilih.' };
    }

    var patRows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
    var patName = idPasien;
    for (var p = 0; p < patRows.length; p++) {
      if (patRows[p][COL_PASIEN.ID] === idPasien) { patName = patRows[p][COL_PASIEN.NAMA]; break; }
    }

    var rxSheet = ss.getSheetByName('ResepObat');
    var rxRows = getSheetRowsDisplay_(rxSheet);
    var todayStr = formatTodayWIB_();
    var ym = todayStr.substring(0, 7).replace('-', '');
    var nowStr = formatNowWIB_();
    var newId = generateNextSequentialId_(rxRows, COL_RESEP.ID, 'RSP-' + ym + '-', 3);

    var obatJson = JSON.stringify([{
      kodeObat: sanitizeCell_(d.kodeObat || ''),
      nama: namaObat,
      dosis: dosis,
      jumlah: jumlah,
      klaimBPJS: sanitizeCell_(d.statusKlaim || 'Bisa Diklaim BPJS'),
      catatan: catatan
    }]);

    rxSheet.appendRow([
      newId, '', idPasien, patName, session.namaLengkap, obatJson, 'Antre',
      catatan || 'Diresepkan oleh ' + session.namaLengkap, '', nowStr, ''
    ]);
    SpreadsheetApp.flush();

    dispatchAutoNotification_(ss, { peran: 'Apoteker' }, 'E-Resep Baru: ' + namaObat, 'Dokter ' + session.namaLengkap + ' meresepkan ' + namaObat + ' (' + dosis + ') untuk pasien ' + patName + '.');
    dispatchAutoNotification_(ss, { peran: 'Perawat' }, 'Info Obat Kemo Pasien: ' + patName, 'Pasien ' + patName + ' diresepkan obat kemoterapi ' + namaObat + ' (' + dosis + ') oleh ' + session.namaLengkap + '.');

    return { ok: true, idResep: newId, message: 'E-Resep ' + namaObat + ' dikirim ke Apoteker & diinfokan ke Perawat.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MODUL JADWAL KONTROL, PENGINGAT WHATSAPP & LAPORAN PDF/EXCEL
 * ============================================================================ */

function listSchedules(token, params) {
  try {
    var session = validateSession_(token);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'schedules');

    var p = params || {};
    var search = String(p.search || '').trim().toLowerCase();
    var status = String(p.status || '').trim();
    var page = Math.max(1, parseInt(p.page || 1, 10));
    var limit = Math.min(50, Math.max(5, parseInt(p.limit || 10, 10)));

    var rows = getSheetRowsDisplay_(ss.getSheetByName('JadwalKontrol'));
    var patMap = getPatientsLookupMap_(ss);
    var filtered = [];

    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (session.peran === 'Pasien' && r[COL_JADWAL.ID_PASIEN] !== session.idPasienTerkait) continue;
      if (status && r[COL_JADWAL.STATUS_JADWAL] !== status) continue;

      var pat = patMap[r[COL_JADWAL.ID_PASIEN]] || {};
      if (search) {
        var hay = (r[COL_JADWAL.ID] + ' ' + r[COL_JADWAL.NAMA_PASIEN] + ' ' + (pat.noRM || '') + ' ' + r[COL_JADWAL.JENIS_AGENDA]).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }

      filtered.push({
        idJadwal: r[COL_JADWAL.ID],
        idPasien: r[COL_JADWAL.ID_PASIEN],
        noRM: pat.noRM || '-',
        noWA: pat.noWA || '',
        namaPasien: r[COL_JADWAL.NAMA_PASIEN],
        tanggal: r[COL_JADWAL.TANGGAL],
        jam: r[COL_JADWAL.JAM],
        jenisAgenda: r[COL_JADWAL.JENIS_AGENDA],
        dokterPJ: r[COL_JADWAL.DOKTER_PJ],
        statusJadwal: r[COL_JADWAL.STATUS_JADWAL],
        statusWA: r[COL_JADWAL.STATUS_WA],
        catatan: r[COL_JADWAL.CATATAN]
      });
    }

    filtered.sort(function(a, b) { return a.tanggal < b.tanggal ? -1 : (a.tanggal > b.tanggal ? 1 : 0); });
    return paginateArray_(filtered, page, limit);
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function saveSchedule(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    validateSession_(token, ['Admin', 'Dokter']);
    lock.waitLock(15000);

    var d = payload || {};
    var idPasien = sanitizeCell_(d.idPasien);
    var tanggal = sanitizeCell_(d.tanggal);
    var jam = sanitizeCell_(d.jam || '09:00');
    var jenisAgenda = sanitizeCell_(d.jenisAgenda || 'Kontrol Poli');
    var dokterPJ = sanitizeCell_(d.dokterPJ);
    var catatan = sanitizeCell_(d.catatan);

    if (!idPasien || !tanggal || !dokterPJ) {
      return { ok: false, error: 'Pasien, tanggal jadwal, dan dokter penanggung jawab wajib diisi.' };
    }

    var ss = getSpreadsheet_();
    var pat = getPatientsLookupMap_(ss)[idPasien];
    if (!pat) return { ok: false, error: 'Pasien tidak ditemukan.' };

    var sheet = ss.getSheetByName('JadwalKontrol');
    var rows = getSheetRowsDisplay_(sheet);
    var ym = formatTodayWIB_().substring(0, 7).replace('-', '');
    var newId = generateNextSequentialId_(rows, COL_JADWAL.ID, 'JDW-' + ym + '-', 3);

    sheet.appendRow([newId, idPasien, pat.namaPasien, tanggal, jam, jenisAgenda, dokterPJ, 'Terjadwal', 'Belum Dikirim', catatan || '-']);
    SpreadsheetApp.flush();

    dispatchAutoNotification_(ss, { idPasien: idPasien }, 'Jadwal ' + jenisAgenda + ' Baru', 'Jadwal Anda pada ' + tanggal + ' jam ' + jam + ' WIB bersama ' + dokterPJ + '.');

    return { ok: true, idJadwal: newId, message: 'Jadwal kontrol ' + pat.namaPasien + ' berhasil dibuat.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function markWaReminderSent(token, idJadwal) {
  var lock = LockService.getScriptLock();
  try {
    validateSession_(token, ['Admin', 'Perawat', 'Dokter']);
    lock.waitLock(15000);

    var sheet = getSpreadsheet_().getSheetByName('JadwalKontrol');
    var rows = getSheetRowsDisplay_(sheet);
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_JADWAL.ID] === idJadwal) {
        sheet.getRange(i + 2, COL_JADWAL.STATUS_WA + 1).setValue('Sudah Dikirim');
        SpreadsheetApp.flush();
        return { ok: true };
      }
    }
    return { ok: false, error: 'Jadwal tidak ditemukan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function getReportData(token, params) {
  try {
    var session = validateSession_(token, ['Admin', 'Dokter', 'Perawat', 'Apoteker']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'reports');

    var p = params || {};
    var dateFrom = String(p.dateFrom || '').trim();
    var dateTo = String(p.dateTo || '').trim();

    var patMap = getPatientsLookupMap_(ss);
    var kunjRows = getSheetRowsDisplay_(ss.getSheetByName('KunjunganPoli'));
    var aeRows = getSheetRowsDisplay_(ss.getSheetByName('EfekSampingCTCAE'));

    var visits = [];
    for (var i = 0; i < kunjRows.length; i++) {
      var r = kunjRows[i];
      var tgl = r[COL_KUNJUNGAN.TANGGAL];
      if (dateFrom && tgl < dateFrom) continue;
      if (dateTo && tgl > dateTo) continue;
      var pat = patMap[r[COL_KUNJUNGAN.ID_PASIEN]] || {};
      visits.push({
        idKunjungan: r[COL_KUNJUNGAN.ID],
        tanggal: tgl,
        noRM: pat.noRM || '-',
        namaPasien: r[COL_KUNJUNGAN.NAMA_PASIEN],
        jenisKanker: pat.jenisKanker || '-',
        dokter: r[COL_KUNJUNGAN.DOKTER_TUJUAN],
        layanan: r[COL_KUNJUNGAN.JENIS_LAYANAN],
        status: r[COL_KUNJUNGAN.STATUS_ALUR]
      });
    }

    var ctcaeSummary = [];
    for (var j = 0; j < aeRows.length; j++) {
      var ae = aeRows[j];
      var tglAE = String(ae[COL_CTCAE.TANGGAL_LAPOR] || '').substring(0, 10);
      if (dateFrom && tglAE < dateFrom) continue;
      if (dateTo && tglAE > dateTo) continue;
      var patAE = patMap[ae[COL_CTCAE.ID_PASIEN]] || {};
      ctcaeSummary.push({
        idEfekSamping: ae[COL_CTCAE.ID],
        tanggal: ae[COL_CTCAE.TANGGAL_LAPOR],
        noRM: patAE.noRM || '-',
        namaPasien: patAE.namaPasien || '-',
        gejala: ae[COL_CTCAE.KATEGORI_GEJALA],
        grade: ae[COL_CTCAE.GRADE],
        status: ae[COL_CTCAE.STATUS_VERIFIKASI],
        tindakLanjut: ae[COL_CTCAE.TINDAK_LANJUT]
      });
    }

    return {
      ok: true,
      generatedAt: formatNowWIB_(),
      dateFrom: dateFrom || 'Semua',
      dateTo: dateTo || 'Semua',
      visits: visits,
      ctcaeSummary: ctcaeSummary
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

/* ============================================================================
 * BERANDA PUBLIK SEBELUM LOGIN & PENGATURAN PROFIL RUMAH SAKIT (ADMIN)
 * ============================================================================ */

function normalizeImageUrl_(rawUrl) {
  var u = String(rawUrl || '').trim();
  if (!u) return '';
  var mFile = u.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  if (mFile && mFile[1]) {
    return 'https://lh3.googleusercontent.com/d/' + mFile[1];
  }
  var mOpen = u.match(/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([A-Za-z0-9_-]+)/);
  if (mOpen && mOpen[1]) {
    return 'https://lh3.googleusercontent.com/d/' + mOpen[1];
  }
  return u;
}

function getHospitalProfileObj_(ss) {
  var rows = getSheetRowsDisplay_(ss.getSheetByName('ProfilRumahSakit'));
  if (rows.length > 0) {
    var r = rows[0];
    var keunggulan = parseJsonSafe_(r[COL_PROFIL_RS.KEUNGGULAN_JSON], []);
    return {
      kodeProfil: r[COL_PROFIL_RS.KODE] || 'RS-MUH-01',
      namaRumahSakit: r[COL_PROFIL_RS.NAMA_RS] || 'RS PKU Muhammadiyah — Unit Onkologi Terpadu',
      unitLayanan: r[COL_PROFIL_RS.UNIT_LAYANAN] || 'Poli Kanker & Ruang Kemoterapi Rawat Jalan',
      deskripsiRS: r[COL_PROFIL_RS.DESKRIPSI_RS] || '',
      deskripsiAplikasi: r[COL_PROFIL_RS.DESKRIPSI_APLIKASI] || '',
      alamatRS: r[COL_PROFIL_RS.ALAMAT_RS] || '-',
      jamOperasional: r[COL_PROFIL_RS.JAM_OPERASIONAL] || '-',
      keunggulan: Array.isArray(keunggulan) ? keunggulan : [],
      diubahOleh: r[COL_PROFIL_RS.DIUBAH_OLEH] || 'Sistem',
      waktuUpdate: r[COL_PROFIL_RS.WAKTU_UPDATE] || '-',
      bannerUrl: normalizeImageUrl_(r[COL_PROFIL_RS.BANNER_URL] || ''),
      hotlineIgd: r[COL_PROFIL_RS.HOTLINE_IGD] || '(0274) 512653 / IGD 24 Jam',
      heroJudul: r[COL_PROFIL_RS.HERO_JUDUL] || 'Unit Onkologi & Layanan SIKARAMU',
      heroSubjudul: r[COL_PROFIL_RS.HERO_SUBJUDUL] || (r[COL_PROFIL_RS.DESKRIPSI_RS] || 'Pendampingan kemoterapi rawat jalan yang aman, ramah lansia, dan terhubung langsung dengan Dokter, Perawat, serta Apoteker.')
    };
  }
  return {
    kodeProfil: 'RS-MUH-01',
    namaRumahSakit: 'RS PKU Muhammadiyah — Unit Onkologi Terpadu',
    unitLayanan: 'Poli Penyakit Dalam Konsultan Hemato-Onkologi & Kemoterapi Rawat Jalan',
    deskripsiRS: 'Layanan kemoterapi rawat jalan yang humanis, aman, dan terstandar onkologi bagi pasien dan keluarga pendamping.',
    deskripsiAplikasi: 'SIKARAMU membantu pemantauan efek samping kemoterapi CTCAE v5.0 antar siklus, skrining vital pra-kemo, verifikasi obat BPJS/Fornas, serta konsultasi cepat.',
    alamatRS: 'Jl. KH. Ahmad Dahlan No. 20, Yogyakarta',
    jamOperasional: 'Senin–Sabtu · 07.30–15.00 WIB',
    keunggulan: [
      'Pemantauan Grafik Efek Samping CTCAE v5.0 per Siklus Kemoterapi',
      'Pendampingan Tim Terpadu Dokter, Perawat & Apoteker Onkologi',
      'Verifikasi Regimen & Obat Kemoterapi Terjamin BPJS / Fornas',
      'Lapor Keluhan & Konsultasi WhatsApp Ramah Lansia 1-Klik'
    ],
    diubahOleh: 'Sistem',
    waktuUpdate: '-',
    bannerUrl: '',
    hotlineIgd: '(0274) 512653 / IGD 24 Jam',
    heroJudul: 'Unit Onkologi & Layanan SIKARAMU',
    heroSubjudul: 'Pendampingan kemoterapi rawat jalan yang aman, ramah lansia, dan terhubung langsung dengan Dokter, Perawat, serta Apoteker.'
  };
}

function getArticlesList_(ss, onlyActive) {
  var rows = getSheetRowsDisplay_(ss.getSheetByName('ArtikelKanker'));
  var list = [];
  for (var i = rows.length - 1; i >= 0; i--) {
    var r = rows[i];
    if (onlyActive && r[COL_ARTIKEL.STATUS] !== 'Aktif') continue;
    list.push({
      idArtikel: r[COL_ARTIKEL.ID],
      kategori: r[COL_ARTIKEL.KATEGORI],
      judul: r[COL_ARTIKEL.JUDUL],
      ringkasan: r[COL_ARTIKEL.RINGKASAN],
      isiLengkap: r[COL_ARTIKEL.ISI],
      gambarUrl: normalizeImageUrl_(r[COL_ARTIKEL.GAMBAR_URL] || ''),
      rawGambarUrl: r[COL_ARTIKEL.GAMBAR_URL] || '',
      nomorKontak: r[COL_ARTIKEL.NO_KONTAK] || '',
      tanggalTerbit: r[COL_ARTIKEL.TANGGAL] || '',
      statusTampil: r[COL_ARTIKEL.STATUS] || 'Aktif',
      dibuatOleh: r[COL_ARTIKEL.DIBUAT_OLEH] || 'Admin',
      waktuUpdate: r[COL_ARTIKEL.WAKTU_UPDATE] || ''
    });
  }
  return list;
}

function getDefaultRoleBio_(peran) {
  if (peran === 'Dokter') return 'Dokter Penanggung Jawab Onkologi · Poli Rawat Jalan';
  if (peran === 'Perawat') return 'Perawat Kemoterapi, Skrining Vital & Edukasi Pasien';
  if (peran === 'Apoteker') return 'Apoteker Farmasi Onkologi & Verifikasi Obat BPJS';
  return 'Tim Layanan Poli Kanker';
}

function getPublicLandingData() {
  try {
    var ss = getSpreadsheet_();
    var hospital = getHospitalProfileObj_(ss);
    var userRows = getSheetRowsDisplay_(ss.getSheetByName('Users'));

    var dokterList = [];
    var perawatList = [];
    var apotekerList = [];

    for (var i = 0; i < userRows.length; i++) {
      var u = userRows[i];
      if (u[COL_USERS.STATUS_AKTIF] !== 'Aktif') continue;
      var role = u[COL_USERS.PERAN];
      if (role !== 'Dokter' && role !== 'Perawat' && role !== 'Apoteker') continue;

      var item = {
        namaLengkap: u[COL_USERS.NAMA],
        peran: role,
        spesialisasiJadwal: (u[COL_USERS.SPESIALISASI_JADWAL] && String(u[COL_USERS.SPESIALISASI_JADWAL]).trim())
          ? String(u[COL_USERS.SPESIALISASI_JADWAL]).trim()
          : getDefaultRoleBio_(role),
        fotoUrl: normalizeImageUrl_(u[COL_USERS.FOTO_URL] || ''),
        nomorStrSip: String(u[COL_USERS.NO_STR_SIP] || '').trim(),
        pendidikanGelar: String(u[COL_USERS.PENDIDIKAN_GELAR] || '').trim(),
        biodataSingkat: String(u[COL_USERS.BIODATA_SINGKAT] || '').trim()
      };

      if (role === 'Dokter') dokterList.push(item);
      else if (role === 'Perawat') perawatList.push(item);
      else if (role === 'Apoteker') apotekerList.push(item);
    }

    var waContacts = getOfficialWaContactsList_(ss, true);
    var eduRows = getSheetRowsDisplay_(ss.getSheetByName('EdukasiDigital'));
    var drugRows = getSheetRowsDisplay_(ss.getSheetByName('MasterObatBPJS'));

    var publicEdus = [];
    for (var e = 0; e < eduRows.length; e++) {
      var er = eduRows[e];
      if (String(er[6] || '') === 'Aktif') {
        publicEdus.push({
          idEdukasi: er[0],
          kategori: er[1],
          judul: er[2],
          penanganan: er[3],
          tandaBahaya: er[4],
          youtubeUrl: er[5]
        });
      }
    }

    var publicArticles = getArticlesList_(ss, true);

    return {
      ok: true,
      hospital: hospital,
      team: {
        dokter: dokterList,
        perawat: perawatList,
        apoteker: apotekerList
      },
      stats: {
        dokterCount: dokterList.length,
        perawatCount: perawatList.length,
        apotekerCount: apotekerList.length,
        eduCount: publicEdus.length,
        articleCount: publicArticles.length,
        bpjsDrugCount: drugRows.length
      },
      educations: publicEdus.slice(0, 4),
      articles: publicArticles.slice(0, 4),
      waContacts: waContacts
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function listArticles(token) {
  try {
    validateSession_(token, ['Admin', 'Dokter', 'Perawat', 'Apoteker']);
    var ss = getSpreadsheet_();
    return { ok: true, items: getArticlesList_(ss, false) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function ensureCmsSheetReady_(ss, sheetName, expectedHeaders) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.getRange(1, 1, 1, expectedHeaders.length).setValues([expectedHeaders]);
    sheet.getRange(1, 1, 1, expectedHeaders.length).setBackground('#2FA4A4').setFontColor('#FFFFFF').setFontWeight('bold');
    sheet.setFrozenRows(1);
    return sheet;
  }
  var lastCol = sheet.getLastColumn();
  if (lastCol < expectedHeaders.length) {
    var existing = lastCol > 0 ? sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0] : [];
    var toAdd = [];
    for (var i = 0; i < expectedHeaders.length; i++) {
      if (existing.indexOf(expectedHeaders[i]) === -1) toAdd.push(expectedHeaders[i]);
    }
    if (toAdd.length > 0) {
      sheet.getRange(1, lastCol + 1, 1, toAdd.length).setValues([toAdd]);
      sheet.getRange(1, 1, 1, lastCol + toAdd.length).setBackground('#2FA4A4').setFontColor('#FFFFFF').setFontWeight('bold');
    }
  }
  return sheet;
}

function saveArticle(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var idArt = String(d.idArtikel || '').trim();
    var kategori = sanitizeCell_(d.kategori || 'Artikel Kanker');
    var judul = sanitizeCell_(d.judul);
    var ringkasan = sanitizeCell_(d.ringkasan);
    var isiLengkap = sanitizeCell_(d.isiLengkap);
    var gambarUrl = String(d.gambarUrl || '').trim();
    var nomorKontak = sanitizeCell_(d.nomorKontak || '');
    var statusTampil = String(d.statusTampil || 'Aktif') === 'Nonaktif' ? 'Nonaktif' : 'Aktif';

    if (!judul || !isiLengkap) {
      return { ok: false, error: 'Judul artikel dan isi lengkap wajib diisi.' };
    }
    if (gambarUrl.length > 45000) {
      return { ok: false, error: 'Ukuran gambar terlalu besar untuk Google Sheets. Gunakan foto lebih kecil atau link Google Drive.' };
    }

    var ss = getSpreadsheet_();
    var sheet = ensureCmsSheetReady_(ss, 'ArtikelKanker', [
      'IDArtikel', 'Kategori', 'Judul', 'Ringkasan', 'IsiLengkap',
      'GambarURL', 'NomorKontak', 'TanggalTerbit', 'StatusTampil', 'DibuatOleh', 'WaktuUpdate'
    ]);

    var rows = getSheetRowsDisplay_(sheet);
    var nowStr = formatNowWIB_();
    var todayStr = formatTodayWIB_();
    var ym = todayStr.substring(0, 7).replace('-', '');

    if (idArt) {
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][COL_ARTIKEL.ID] === idArt) {
          sheet.getRange(i + 2, 1, 1, 11).setValues([[
            idArt, kategori, judul, ringkasan || '-', isiLengkap,
            sanitizeCell_(gambarUrl), nomorKontak, rows[i][COL_ARTIKEL.TANGGAL] || todayStr,
            statusTampil, session.namaLengkap, nowStr
          ]]);
          SpreadsheetApp.flush();
          return { ok: true, message: 'Artikel "' + judul + '" berhasil diperbarui.' };
        }
      }
      return { ok: false, error: 'ID Artikel tidak ditemukan.' };
    }

    var newId = generateNextSequentialId_(rows, COL_ARTIKEL.ID, 'ART-' + ym + '-', 3);
    sheet.appendRow([
      newId, kategori, judul, ringkasan || '-', isiLengkap,
      sanitizeCell_(gambarUrl), nomorKontak, todayStr, statusTampil, session.namaLengkap, nowStr
    ]);
    SpreadsheetApp.flush();
    return { ok: true, idArtikel: newId, message: 'Artikel baru berhasil diterbitkan ke Beranda.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function saveHospitalProfile(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var namaRS = sanitizeCell_(d.namaRumahSakit);
    var unitLayanan = sanitizeCell_(d.unitLayanan);
    var deskripsiRS = sanitizeCell_(d.deskripsiRS);
    var deskripsiApp = sanitizeCell_(d.deskripsiAplikasi);
    var alamatRS = sanitizeCell_(d.alamatRS);
    var jamOps = sanitizeCell_(d.jamOperasional);
    var bannerUrl = String(d.bannerUrl || '').trim();
    var hotlineIgd = sanitizeCell_(d.hotlineIgd || '(0274) 512653 / IGD 24 Jam');
    var heroJudul = sanitizeCell_(d.heroJudul || 'Unit Onkologi & Layanan SIKARAMU');
    var heroSubjudul = sanitizeCell_(d.heroSubjudul || deskripsiRS || '');

    if (!namaRS || !unitLayanan || !deskripsiApp) {
      return { ok: false, error: 'Nama Rumah Sakit, Unit Layanan, dan Deskripsi Aplikasi wajib diisi.' };
    }
    if (bannerUrl.length > 45000) {
      return { ok: false, error: 'Ukuran gambar banner terlalu besar untuk Google Sheets. Gunakan file foto lebih kecil atau link Google Drive.' };
    }

    var rawLines = String(d.keunggulanText || '').split('\n');
    var keunggulanArr = [];
    for (var i = 0; i < rawLines.length; i++) {
      var line = sanitizeCell_(rawLines[i]);
      if (line) keunggulanArr.push(line);
    }

    var ss = getSpreadsheet_();
    var sheet = ensureCmsSheetReady_(ss, 'ProfilRumahSakit', [
      'KodeProfil', 'NamaRumahSakit', 'UnitLayanan', 'DeskripsiRS', 'DeskripsiAplikasi',
      'AlamatRS', 'JamOperasional', 'KeunggulanJSON', 'DiubahOleh', 'WaktuUpdate',
      'BannerRSURL', 'HotlineIGD', 'HeroJudul', 'HeroSubjudul'
    ]);

    var nowStr = formatNowWIB_();
    var rowVals = [
      'RS-MUH-01',
      namaRS,
      unitLayanan,
      deskripsiRS || '-',
      deskripsiApp,
      alamatRS || '-',
      jamOps || '-',
      JSON.stringify(keunggulanArr),
      session.namaLengkap,
      nowStr,
      sanitizeCell_(bannerUrl),
      hotlineIgd,
      heroJudul,
      heroSubjudul
    ];

    if (sheet.getLastRow() > 1) {
      sheet.getRange(2, 1, 1, rowVals.length).setValues([rowVals]);
    } else {
      sheet.appendRow(rowVals);
    }
    SpreadsheetApp.flush();

    return { ok: true, message: 'Informasi Rumah Sakit & SIKARAMU pada halaman depan berhasil diperbarui.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * 4 MODUL LANJUTAN APOTEKER ONKOLOGI (FASE II RISPRO):
 * 1. PANEL INTERVENSI ADAPTIF
 * 2. REKONSILIASI POLIFARMASI & DRP
 * 3. EVALUASI BEBAN FINANSIAL (FINANCIAL TOXICITY)
 * 4. LOG AKTIVITAS & PELAPORAN INTERVENSI
 * ============================================================================ */

function ensurePharmacistSheets_(ss) {
  return {
    obatAktif: ensureCmsSheetReady_(ss, 'ObatAktifPasien', [
      'IDObatAktif', 'IDPasien', 'NamaObatDosis', 'StatusBPJS', 'FrekuensiRute',
      'IndikasiKlinis', 'Kategori', 'WaktuUpdate'
    ]),
    drp: ensureCmsSheetReady_(ss, 'CatatanDRP', [
      'IDDRP', 'IDPasien', 'TanggalTemuan', 'JenisDRP', 'ObatTerkait',
      'TemuanKlinis', 'RekomendasiApoteker', 'StatusDRP', 'NamaApoteker'
    ]),
    finansial: ensureCmsSheetReady_(ss, 'EvaluasiFinansial', [
      'IDEvaluasiFin', 'IDPasien', 'TanggalEvaluasi', 'SkorCOST', 'TingkatBeban',
      'ParameterKendalaJSON', 'CatatanKualitatif', 'StatusRujukan', 'JalurRujukan',
      'CatatanRujukan', 'DiubahOleh'
    ]),
    logs: ensureCmsSheetReady_(ss, 'LogIntervensiFarmasi', [
      'IDIntervensi', 'WaktuTanggal', 'IDPasien', 'NamaPasien', 'JenisIntervensi',
      'DomainPemicu', 'RingkasanIntervensi', 'LuaranKlinis', 'TanggalReEvaluasi',
      'StatusIntervensi', 'Pelaksana'
    ])
  };
}

function getPatientOptionsList_(ss) {
  var rows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
  var list = [];
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    list.push({
      idPasien: r[COL_PASIEN.ID],
      noRM: r[COL_PASIEN.NO_RM],
      namaPasien: r[COL_PASIEN.NAMA],
      noWhatsApp: r[COL_PASIEN.NO_WA] || '',
      jenisKanker: r[COL_PASIEN.JENIS_KANKER] || '',
      stadium: r[COL_PASIEN.STADIUM_AWAL] || '',
      alergiObat: r[COL_PASIEN.ALERGI_OBAT] || 'Tidak Ada'
    });
  }
  return list;
}

function appendInterventionLogRow_(ss, logsSheet, patId, patName, jenis, domain, ringkasan, luaran, tglReEval, status, pelaksana) {
  var rows = getSheetRowsDisplay_(logsSheet);
  var todayStr = formatTodayWIB_();
  var ym = todayStr.substring(0, 7).replace('-', '');
  var nowStr = formatNowWIB_();
  var newId = generateNextSequentialId_(rows, COL_INTERVENSI_LOG.ID, 'INT-' + ym + '-', 3);
  logsSheet.appendRow([
    newId,
    nowStr,
    sanitizeCell_(patId),
    sanitizeCell_(patName),
    sanitizeCell_(jenis),
    sanitizeCell_(domain),
    sanitizeCell_(ringkasan),
    sanitizeCell_(luaran || 'Dalam pemantauan tim farmasi'),
    sanitizeCell_(tglReEval || ''),
    sanitizeCell_(status || 'Dalam Evaluasi'),
    sanitizeCell_(pelaksana)
  ]);
  return newId;
}

function getPharmacistAdaptivePanel(token, filters) {
  try {
    var session = validateSession_(token, ['Apoteker', 'Admin']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'pharmacistCare');
    var sh = ensurePharmacistSheets_(ss);

    var f = filters || {};
    var search = String(f.search || '').trim().toLowerCase();
    var domainFilter = String(f.domain || '').trim(); // '' | 'Klinis' | 'Farmakologis' | 'Finansial'
    var statusFilter = String(f.status || '').trim(); // '' | 'PERLU TINDAKAN' | 'SUDAH DITANGANI'

    var todayStr = formatTodayWIB_();
    var patients = getPatientOptionsList_(ss);
    var ctcaeRows = getSheetRowsDisplay_(ss.getSheetByName('EfekSampingCTCAE'));
    var medRows = getSheetRowsDisplay_(sh.obatAktif);
    var drpRows = getSheetRowsDisplay_(sh.drp);
    var finRows = getSheetRowsDisplay_(sh.finansial);
    var logRows = getSheetRowsDisplay_(sh.logs);
    var noteRows = getSheetRowsDisplay_(ss.getSheetByName('CatatanDokter'));

    var items = [];
    var perluAksiCount = 0;
    var selesaiHariIniCount = 0;

    for (var l = 0; l < logRows.length; l++) {
      var lw = String(logRows[l][COL_INTERVENSI_LOG.WAKTU_TANGGAL] || '');
      var lst = String(logRows[l][COL_INTERVENSI_LOG.STATUS] || '');
      if (lw.indexOf(todayStr) === 0 && lst === 'Selesai') {
        selesaiHariIniCount++;
      }
    }

    for (var i = 0; i < patients.length; i++) {
      var p = patients[i];
      var latestCtcae = null;
      var maxGrade = 0;
      var unverifiedCtcae = 0;
      for (var c = 0; c < ctcaeRows.length; c++) {
        if (ctcaeRows[c][COL_CTCAE.ID_PASIEN] === p.idPasien) {
          var gr = parseInt(ctcaeRows[c][COL_CTCAE.GRADE], 10) || 1;
          if (gr > maxGrade) maxGrade = gr;
          if (ctcaeRows[c][COL_CTCAE.STATUS_VERIFIKASI] === 'Belum Diverifikasi') unverifiedCtcae++;
          latestCtcae = {
            gejala: ctcaeRows[c][COL_CTCAE.KATEGORI_GEJALA],
            grade: gr,
            siklus: ctcaeRows[c][COL_CTCAE.SIKLUS_KEMO] || 'Siklus aktif',
            keluhan: ctcaeRows[c][COL_CTCAE.KELUHAN_PASIEN] || ''
          };
        }
      }

      var latestCycleLabel = latestCtcae ? latestCtcae.siklus : '';
      for (var nc = noteRows.length - 1; nc >= 0; nc--) {
        if (noteRows[nc][COL_CATATAN.ID_PASIEN] === p.idPasien && noteRows[nc][COL_CATATAN.SIKLUS_TERAPI]) {
          latestCycleLabel = noteRows[nc][COL_CATATAN.SIKLUS_TERAPI];
          break;
        }
      }

      var activeMedCount = 0;
      for (var m = 0; m < medRows.length; m++) {
        if (medRows[m][COL_OBAT_AKTIF.ID_PASIEN] === p.idPasien) activeMedCount++;
      }

      var openDrps = [];
      for (var d = 0; d < drpRows.length; d++) {
        if (drpRows[d][COL_DRP.ID_PASIEN] === p.idPasien && drpRows[d][COL_DRP.STATUS_DRP] !== 'Terselesaikan') {
          openDrps.push({
            idDrp: drpRows[d][COL_DRP.ID],
            jenis: drpRows[d][COL_DRP.JENIS_DRP],
            obat: drpRows[d][COL_DRP.OBAT_TERKAIT],
            temuan: drpRows[d][COL_DRP.TEMUAN_KLINIS]
          });
        }
      }

      var latestFin = null;
      for (var fn = finRows.length - 1; fn >= 0; fn--) {
        if (finRows[fn][COL_FINANSIAL.ID_PASIEN] === p.idPasien) {
          latestFin = {
            skorCost: parseInt(finRows[fn][COL_FINANSIAL.SKOR_COST], 10) || 0,
            tingkat: finRows[fn][COL_FINANSIAL.TINGKAT_BEBAN] || 'Rendah',
            statusRujukan: finRows[fn][COL_FINANSIAL.STATUS_RUJUKAN] || 'Belum Dirujuk',
            catatan: finRows[fn][COL_FINANSIAL.CATATAN_KUALITATIF] || ''
          };
          break;
        }
      }

      var finScore = latestFin ? latestFin.skorCost : 0;
      var klinisPoin = (maxGrade >= 3 ? 28 : (maxGrade === 2 ? 14 : (maxGrade === 1 ? 5 : 0))) + (unverifiedCtcae > 0 ? 6 : 0);
      var farmaPoin = (activeMedCount > 5 ? 16 : (activeMedCount > 0 ? 4 : 0)) + Math.min(24, openDrps.length * 10);
      var finPoin = finScore >= 67 ? 24 : (finScore >= 34 ? 12 : 0);

      var baselinePRS = 32;
      var deltaPRS = klinisPoin + farmaPoin + finPoin;
      if (deltaPRS === 0) continue; // Hanya tampilkan pasien dengan pemicu aktif dari data riil

      var skorPRS = Math.min(100, baselinePRS + deltaPRS);
      var domain = 'Klinis';
      var domainLabel = 'DOMAIN TOKSISITAS KLINIS';
      var pemicuText = '';
      var saranTindakan = 'Jadwalkan Tele-konseling Farmakoterapi';

      if (klinisPoin >= farmaPoin && klinisPoin >= finPoin && latestCtcae) {
        domain = 'Klinis';
        domainLabel = 'DOMAIN TOKSISITAS KLINIS';
        pemicuText = 'CTCAE ' + latestCtcae.gejala + ' Grade ' + latestCtcae.grade + ' (' + latestCtcae.siklus + ') — ' + (latestCtcae.keluhan || 'membutuhkan evaluasi gejala.');
        saranTindakan = 'Jadwalkan Tele-konseling Farmakoterapi Segera';
      } else if (farmaPoin >= finPoin) {
        domain = 'Farmakologis';
        domainLabel = 'DOMAIN FARMAKOLOGIS / DRP';
        var drpNote = openDrps.length > 0 ? (openDrps[0].jenis + ' pada ' + openDrps[0].obat) : 'Evaluasi interaksi obat aktif';
        pemicuText = (activeMedCount > 5 ? ('Polifarmasi (' + activeMedCount + ' obat aktif > 5) · ') : '') + drpNote;
        saranTindakan = 'Kirim Pengingat Personal & Rekonsiliasi Obat';
      } else {
        domain = 'Finansial';
        domainLabel = 'DOMAIN FINANCIAL TOXICITY';
        pemicuText = 'Skor Beban Finansial ' + finScore + '/100 (' + (latestFin ? latestFin.tingkat : 'Tinggi') + ') · Status: ' + (latestFin ? latestFin.statusRujukan : 'Belum Dirujuk');
        saranTindakan = 'Edukasi Generik & Terbitkan Rujukan Sosial/BPJS';
      }

      var hasTodayLog = false;
      for (var lg = 0; lg < logRows.length; lg++) {
        if (logRows[lg][COL_INTERVENSI_LOG.ID_PASIEN] === p.idPasien &&
            String(logRows[lg][COL_INTERVENSI_LOG.WAKTU_TANGGAL] || '').indexOf(todayStr) === 0) {
          hasTodayLog = true;
          break;
        }
      }

      var statusAksi = hasTodayLog ? 'SUDAH DITANGANI' : 'PERLU TINDAKAN';
      var urgensi = (skorPRS >= 70 || maxGrade >= 3 || finScore >= 67) ? 'URGENSI TINGGI' : 'SEDANG';
      if (statusAksi === 'PERLU TINDAKAN') perluAksiCount++;

      if (domainFilter && domain !== domainFilter) continue;
      if (statusFilter && statusAksi !== statusFilter) continue;
      if (search) {
        var hay = (p.namaPasien + ' ' + p.noRM + ' ' + p.jenisKanker + ' ' + pemicuText + ' ' + domainLabel).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }

      items.push({
        idPasien: p.idPasien,
        noRM: p.noRM,
        namaPasien: p.namaPasien,
        noWhatsApp: p.noWhatsApp,
        jenisKanker: p.jenisKanker,
        stadium: p.stadium,
        siklusInfo: latestCycleLabel,
        domain: domain,
        domainLabel: domainLabel,
        skorPRS: skorPRS,
        skorSebelumnya: baselinePRS,
        deltaPRS: skorPRS - baselinePRS,
        pemicuText: pemicuText,
        saranTindakan: saranTindakan,
        urgensi: urgensi,
        statusAksi: statusAksi,
        activeMedCount: activeMedCount,
        openDrpCount: openDrps.length,
        finScore: finScore
      });
    }

    items.sort(function(a, b) {
      if (a.statusAksi !== b.statusAksi) return a.statusAksi === 'PERLU TINDAKAN' ? -1 : 1;
      return b.skorPRS - a.skorPRS;
    });

    return {
      ok: true,
      summary: {
        memerlukanAksi: perluAksiCount,
        terselesaikanHariIni: selesaiHariIniCount,
        totalTerdeteksi: items.length
      },
      items: items
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function getPharmacistPolypharmacyDrp(token, idPasien) {
  try {
    var session = validateSession_(token, ['Apoteker', 'Admin']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'pharmacistCare');
    var sh = ensurePharmacistSheets_(ss);

    var patients = getPatientOptionsList_(ss);
    var selectedId = String(idPasien || '').trim();
    if (!selectedId && patients.length > 0) {
      selectedId = patients[0].idPasien;
    }

    var selectedPatient = null;
    for (var i = 0; i < patients.length; i++) {
      if (patients[i].idPasien === selectedId) {
        selectedPatient = patients[i];
        break;
      }
    }

    var medRows = getSheetRowsDisplay_(sh.obatAktif);
    var meds = [];
    for (var m = 0; m < medRows.length; m++) {
      if (medRows[m][COL_OBAT_AKTIF.ID_PASIEN] === selectedId) {
        meds.push({
          idObatAktif: medRows[m][COL_OBAT_AKTIF.ID],
          idPasien: medRows[m][COL_OBAT_AKTIF.ID_PASIEN],
          namaObatDosis: medRows[m][COL_OBAT_AKTIF.NAMA_OBAT_DOSIS],
          statusBPJS: medRows[m][COL_OBAT_AKTIF.STATUS_BPJS] || 'BPJS',
          frekuensiRute: medRows[m][COL_OBAT_AKTIF.FREKUENSI_RUTE] || '-',
          indikasiKlinis: medRows[m][COL_OBAT_AKTIF.INDIKASI_KLINIS] || '-',
          kategori: medRows[m][COL_OBAT_AKTIF.KATEGORI] || 'SUPORTIF',
          waktuUpdate: medRows[m][COL_OBAT_AKTIF.WAKTU_UPDATE] || ''
        });
      }
    }

    // Jika ObatAktifPasien kosong untuk pasien tertentu, tarik riwayat E-Resep aktif terbaru sebagai referensi
    var rxRows = getSheetRowsDisplay_(ss.getSheetByName('ResepObat'));
    var latestRxDrugs = [];
    for (var r = rxRows.length - 1; r >= 0; r--) {
      if (rxRows[r][COL_RESEP.ID_PASIEN] === selectedId) {
        var parsed = parseJsonSafe_(rxRows[r][COL_RESEP.DAFTAR_OBAT_JSON], []);
        if (Array.isArray(parsed)) latestRxDrugs = parsed;
        break;
      }
    }

    var drpRows = getSheetRowsDisplay_(sh.drp);
    var drps = [];
    for (var d = drpRows.length - 1; d >= 0; d--) {
      if (drpRows[d][COL_DRP.ID_PASIEN] === selectedId) {
        drps.push({
          idDrp: drpRows[d][COL_DRP.ID],
          idPasien: drpRows[d][COL_DRP.ID_PASIEN],
          tanggalTemuan: drpRows[d][COL_DRP.TANGGAL_TEMUAN],
          jenisDrp: drpRows[d][COL_DRP.JENIS_DRP],
          obatTerkait: drpRows[d][COL_DRP.OBAT_TERKAIT],
          temuanKlinis: drpRows[d][COL_DRP.TEMUAN_KLINIS],
          rekomendasi: drpRows[d][COL_DRP.REKOMENDASI],
          statusDrp: drpRows[d][COL_DRP.STATUS_DRP],
          namaApoteker: drpRows[d][COL_DRP.NAMA_APOTEKER]
        });
      }
    }

    return {
      ok: true,
      patients: patients,
      selectedPatient: selectedPatient,
      polypharmacyThreshold: 5,
      isPolypharmacy: meds.length > 5,
      activeMeds: meds,
      latestRxDrugs: latestRxDrugs,
      drps: drps
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function savePatientActiveMedication(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Apoteker', 'Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var mode = String(d.mode || 'add');
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'pharmacistCare');
    var sh = ensurePharmacistSheets_(ss);
    var sheet = sh.obatAktif;
    var rows = getSheetRowsDisplay_(sheet);
    var nowStr = formatNowWIB_();
    var todayStr = formatTodayWIB_();
    var ym = todayStr.substring(0, 7).replace('-', '');

    if (mode === 'remove') {
      var idTarget = String(d.idObatAktif || '').trim();
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][COL_OBAT_AKTIF.ID] === idTarget) {
          sheet.deleteRow(i + 2);
          SpreadsheetApp.flush();
          return { ok: true, message: 'Obat dihapus dari daftar obat aktif pasien.' };
        }
      }
      return { ok: false, error: 'Data obat aktif tidak ditemukan.' };
    }

    if (mode === 'syncFromRx') {
      var idPasienSync = sanitizeCell_(d.idPasien);
      if (!idPasienSync) return { ok: false, error: 'Pasien wajib dipilih.' };
      var rxRows = getSheetRowsDisplay_(ss.getSheetByName('ResepObat'));
      var imported = 0;
      for (var r = rxRows.length - 1; r >= 0; r--) {
        if (rxRows[r][COL_RESEP.ID_PASIEN] === idPasienSync) {
          var list = parseJsonSafe_(rxRows[r][COL_RESEP.DAFTAR_OBAT_JSON], []);
          for (var j = 0; j < list.length; j++) {
            var ob = list[j];
            var curRows = getSheetRowsDisplay_(sheet);
            var nid = generateNextSequentialId_(curRows, COL_OBAT_AKTIF.ID, 'OBP-' + ym + '-', 3);
            var bpjsTag = String(ob.klaimBPJS || '').indexOf('BPJS') !== -1 ? 'BPJS' : 'Mandiri';
            sheet.appendRow([
              nid, idPasienSync, sanitizeCell_(ob.nama || 'Obat Resep'), bpjsTag,
              sanitizeCell_(ob.dosis || 'Sesuai etiket'), sanitizeCell_(ob.catatan || 'Regimen E-Resep Dokter'),
              bpjsTag === 'BPJS' ? 'SITOSTATIKA' : 'SUPORTIF', nowStr
            ]);
            imported++;
          }
          break;
        }
      }
      SpreadsheetApp.flush();
      return { ok: true, message: imported > 0 ? (imported + ' obat dari E-Resep terakhir berhasil disinkronkan.') : 'Belum ada item obat pada E-Resep pasien ini.' };
    }

    var idPasien = sanitizeCell_(d.idPasien);
    var namaObatDosis = sanitizeCell_(d.namaObatDosis);
    var statusBPJS = sanitizeCell_(d.statusBPJS || 'BPJS');
    var frekuensiRute = sanitizeCell_(d.frekuensiRute);
    var indikasiKlinis = sanitizeCell_(d.indikasiKlinis);
    var kategori = sanitizeCell_(d.kategori || 'SUPORTIF');

    if (!idPasien || !namaObatDosis || !frekuensiRute) {
      return { ok: false, error: 'Pasien, nama obat & dosis, serta frekuensi/rute wajib diisi.' };
    }

    var newId = generateNextSequentialId_(rows, COL_OBAT_AKTIF.ID, 'OBP-' + ym + '-', 3);
    sheet.appendRow([
      newId, idPasien, namaObatDosis, statusBPJS, frekuensiRute, indikasiKlinis || '-', kategori, nowStr
    ]);
    SpreadsheetApp.flush();
    return { ok: true, idObatAktif: newId, message: 'Obat aktif "' + namaObatDosis + '" berhasil ditambahkan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function saveDrpRecord(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Apoteker', 'Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var mode = String(d.mode || 'create');
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'pharmacistCare');
    var sh = ensurePharmacistSheets_(ss);
    var sheet = sh.drp;
    var rows = getSheetRowsDisplay_(sheet);
    var todayStr = formatTodayWIB_();
    var ym = todayStr.substring(0, 7).replace('-', '');

    if (mode === 'updateStatus') {
      var idDrp = String(d.idDrp || '').trim();
      var nextStatus = sanitizeCell_(d.statusDrp || 'Terselesaikan');
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][COL_DRP.ID] === idDrp) {
          sheet.getRange(i + 2, COL_DRP.STATUS_DRP + 1).setValue(nextStatus);
          if (d.rekomendasi) {
            sheet.getRange(i + 2, COL_DRP.REKOMENDASI + 1).setValue(sanitizeCell_(d.rekomendasi));
          }
          SpreadsheetApp.flush();
          return { ok: true, message: 'Status DRP ' + idDrp + ' diperbarui menjadi ' + nextStatus + '.' };
        }
      }
      return { ok: false, error: 'ID DRP tidak ditemukan.' };
    }

    var idPasien = sanitizeCell_(d.idPasien);
    var jenisDrp = sanitizeCell_(d.jenisDrp);
    var obatTerkait = sanitizeCell_(d.obatTerkait);
    var temuanKlinis = sanitizeCell_(d.temuanKlinis);
    var rekomendasi = sanitizeCell_(d.rekomendasi);
    var statusDrp = sanitizeCell_(d.statusDrp || 'Aktif');

    if (!idPasien || !jenisDrp || !obatTerkait || !temuanKlinis || !rekomendasi) {
      return { ok: false, error: 'Jenis DRP, obat terkait, temuan klinis, dan rekomendasi Apoteker wajib diisi.' };
    }

    var newId = generateNextSequentialId_(rows, COL_DRP.ID, 'DRP-' + ym + '-', 3);
    sheet.appendRow([
      newId, idPasien, todayStr, jenisDrp, obatTerkait, temuanKlinis, rekomendasi, statusDrp, session.namaLengkap
    ]);

    var patRows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
    var patName = idPasien;
    for (var p = 0; p < patRows.length; p++) {
      if (patRows[p][COL_PASIEN.ID] === idPasien) { patName = patRows[p][COL_PASIEN.NAMA]; break; }
    }
    appendInterventionLogRow_(
      ss, sh.logs, idPasien, patName,
      'Pengingat Personal & Rekonsiliasi', 'Farmakologis (DRP)',
      jenisDrp + ' (' + obatTerkait + '): ' + temuanKlinis,
      rekomendasi, addDaysWIB_(todayStr, 3), 'Dalam Evaluasi', session.namaLengkap
    );

    SpreadsheetApp.flush();
    return { ok: true, idDrp: newId, message: 'Temuan DRP & rekomendasi Apoteker berhasil dicatat.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function getPharmacistFinancialToxicity(token, idPasien) {
  try {
    var session = validateSession_(token, ['Apoteker', 'Admin']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'pharmacistCare');
    var sh = ensurePharmacistSheets_(ss);

    var patients = getPatientOptionsList_(ss);
    var finRows = getSheetRowsDisplay_(sh.finansial);

    var latestByPat = {};
    for (var f = 0; f < finRows.length; f++) {
      latestByPat[finRows[f][COL_FINANSIAL.ID_PASIEN]] = {
        idEvaluasi: finRows[f][COL_FINANSIAL.ID],
        tanggal: finRows[f][COL_FINANSIAL.TANGGAL],
        skorCost: parseInt(finRows[f][COL_FINANSIAL.SKOR_COST], 10) || 0,
        tingkatBeban: finRows[f][COL_FINANSIAL.TINGKAT_BEBAN] || 'Rendah',
        parameterKendala: parseJsonSafe_(finRows[f][COL_FINANSIAL.PARAMETER_JSON], []),
        catatanKualitatif: finRows[f][COL_FINANSIAL.CATATAN_KUALITATIF] || '',
        statusRujukan: finRows[f][COL_FINANSIAL.STATUS_RUJUKAN] || 'Belum Dirujuk',
        jalurRujukan: finRows[f][COL_FINANSIAL.JALUR_RUJUKAN] || '',
        catatanRujukan: finRows[f][COL_FINANSIAL.CATATAN_RUJUKAN] || '',
        diubahOleh: finRows[f][COL_FINANSIAL.DIUBAH_OLEH] || ''
      };
    }

    for (var i = 0; i < patients.length; i++) {
      var finObj = latestByPat[patients[i].idPasien] || null;
      patients[i].tingkatBebanLabel = finObj ? finObj.tingkatBeban : 'Belum Dievaluasi';
    }

    var selectedId = String(idPasien || '').trim();
    if (!selectedId && patients.length > 0) {
      selectedId = patients[0].idPasien;
    }

    var selectedPatient = null;
    for (var k = 0; k < patients.length; k++) {
      if (patients[k].idPasien === selectedId) { selectedPatient = patients[k]; break; }
    }

    return {
      ok: true,
      patients: patients,
      selectedPatient: selectedPatient,
      evaluation: latestByPat[selectedId] || {
        idEvaluasi: '',
        tanggal: formatTodayWIB_(),
        skorCost: 0,
        tingkatBeban: 'Belum Dievaluasi',
        parameterKendala: [],
        catatanKualitatif: '',
        statusRujukan: 'Belum Dirujuk',
        jalurRujukan: '',
        catatanRujukan: '',
        diubahOleh: ''
      }
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function saveFinancialToxicity(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Apoteker', 'Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'pharmacistCare');
    var sh = ensurePharmacistSheets_(ss);
    var sheet = sh.finansial;
    var rows = getSheetRowsDisplay_(sheet);

    var idPasien = sanitizeCell_(d.idPasien);
    if (!idPasien) return { ok: false, error: 'Pasien wajib dipilih.' };

    var todayStr = formatTodayWIB_();
    var ym = todayStr.substring(0, 7).replace('-', '');
    var mode = String(d.mode || 'assess');

    var targetRowIdx = -1;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_FINANSIAL.ID_PASIEN] === idPasien) targetRowIdx = i;
    }

    var patRows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
    var patName = idPasien;
    for (var p = 0; p < patRows.length; p++) {
      if (patRows[p][COL_PASIEN.ID] === idPasien) { patName = patRows[p][COL_PASIEN.NAMA]; break; }
    }

    if (mode === 'referral') {
      var jalur = sanitizeCell_(d.jalurRujukan || 'PKRS / Sosial RS');
      var catRuj = sanitizeCell_(d.catatanRujukan || 'Rujukan diskret bantuan beban finansial pengobatan onkologi');
      if (targetRowIdx !== -1) {
        var rNum = targetRowIdx + 2;
        sheet.getRange(rNum, COL_FINANSIAL.STATUS_RUJUKAN + 1).setValue('Sudah Dirujuk (' + jalur + ')');
        sheet.getRange(rNum, COL_FINANSIAL.JALUR_RUJUKAN + 1).setValue(jalur);
        sheet.getRange(rNum, COL_FINANSIAL.CATATAN_RUJUKAN + 1).setValue(catRuj);
        sheet.getRange(rNum, COL_FINANSIAL.DIUBAH_OLEH + 1).setValue(session.namaLengkap);
      } else {
        var newFid = generateNextSequentialId_(rows, COL_FINANSIAL.ID, 'FIN-' + ym + '-', 3);
        sheet.appendRow([
          newFid, idPasien, todayStr, '65', 'Sedang', JSON.stringify(['Evaluasi Biaya Pengobatan']),
          catRuj, 'Sudah Dirujuk (' + jalur + ')', jalur, catRuj, session.namaLengkap
        ]);
      }

      appendInterventionLogRow_(
        ss, sh.logs, idPasien, patName,
        'Edukasi & Rujukan Finansial', 'Finansial',
        'Penerbitan rujukan cepat ke ' + jalur + ': ' + catRuj,
        'Pasien diarahkan secara diskret ke layanan advokasi ' + jalur + '.',
        addDaysWIB_(todayStr, 7), 'Dalam Evaluasi', session.namaLengkap
      );
      SpreadsheetApp.flush();
      return { ok: true, message: 'Rujukan cepat ke ' + jalur + ' berhasil diterbitkan & tercatat di Log Intervensi.' };
    }

    var skor = Math.min(100, Math.max(0, parseInt(d.skorCost, 10) || 0));
    var tingkat = skor >= 67 ? 'Tinggi' : (skor >= 34 ? 'Sedang' : 'Rendah');
    var rawParams = String(d.parameterText || '').split(',');
    var paramArr = [];
    for (var pr = 0; pr < rawParams.length; pr++) {
      var cleanP = sanitizeCell_(rawParams[pr]);
      if (cleanP) paramArr.push(cleanP);
    }
    var catKualitatif = sanitizeCell_(d.catatanKualitatif || '');

    if (targetRowIdx !== -1) {
      var rowNum = targetRowIdx + 2;
      sheet.getRange(rowNum, COL_FINANSIAL.TANGGAL + 1).setValue(todayStr);
      sheet.getRange(rowNum, COL_FINANSIAL.SKOR_COST + 1).setValue(String(skor));
      sheet.getRange(rowNum, COL_FINANSIAL.TINGKAT_BEBAN + 1).setValue(tingkat);
      sheet.getRange(rowNum, COL_FINANSIAL.PARAMETER_JSON + 1).setValue(JSON.stringify(paramArr));
      sheet.getRange(rowNum, COL_FINANSIAL.CATATAN_KUALITATIF + 1).setValue(catKualitatif);
      sheet.getRange(rowNum, COL_FINANSIAL.DIUBAH_OLEH + 1).setValue(session.namaLengkap);
    } else {
      var newId = generateNextSequentialId_(rows, COL_FINANSIAL.ID, 'FIN-' + ym + '-', 3);
      sheet.appendRow([
        newId, idPasien, todayStr, String(skor), tingkat, JSON.stringify(paramArr),
        catKualitatif, 'Belum Dirujuk', '', '', session.namaLengkap
      ]);
    }
    SpreadsheetApp.flush();
    return { ok: true, message: 'Evaluasi beban finansial (Skor ' + skor + ' · ' + tingkat + ') berhasil disimpan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function listPharmacistInterventionLogs(token, filters) {
  try {
    var session = validateSession_(token, ['Apoteker', 'Admin']);
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'pharmacistCare');
    var sh = ensurePharmacistSheets_(ss);

    var f = filters || {};
    var search = String(f.search || '').trim().toLowerCase();
    var domain = String(f.domain || '').trim();
    var jenis = String(f.jenis || '').trim();

    var patRows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
    var patMap = {};
    for (var p = 0; p < patRows.length; p++) {
      patMap[patRows[p][COL_PASIEN.ID]] = {
        noRM: patRows[p][COL_PASIEN.NO_RM],
        jenisKanker: patRows[p][COL_PASIEN.JENIS_KANKER],
        stadium: patRows[p][COL_PASIEN.STADIUM_AWAL]
      };
    }

    var rows = getSheetRowsDisplay_(sh.logs);
    var summary = { total: rows.length, klinis: 0, farmakologis: 0, psikososial: 0 };
    var jenisMap = {};
    var list = [];

    for (var i = rows.length - 1; i >= 0; i--) {
      var r = rows[i];
      var dom = String(r[COL_INTERVENSI_LOG.DOMAIN_PEMICU] || '');
      var jns = String(r[COL_INTERVENSI_LOG.JENIS_INTERVENSI] || '');
      if (jns) jenisMap[jns] = true;

      if (dom.toLowerCase().indexOf('klinis') !== -1) summary.klinis++;
      else if (dom.toLowerCase().indexOf('farmak') !== -1) summary.farmakologis++;
      else summary.psikososial++;

      if (domain && dom.toLowerCase().indexOf(domain.toLowerCase()) === -1) continue;
      if (jenis && jns !== jenis) continue;

      var patMeta = patMap[r[COL_INTERVENSI_LOG.ID_PASIEN]] || { noRM: '-', jenisKanker: '', stadium: '' };
      if (search) {
        var hay = (
          r[COL_INTERVENSI_LOG.NAMA_PASIEN] + ' ' + patMeta.noRM + ' ' + jns + ' ' +
          r[COL_INTERVENSI_LOG.RINGKASAN] + ' ' + r[COL_INTERVENSI_LOG.LUARAN_KLINIS] + ' ' + dom
        ).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }

      list.push({
        idIntervensi: r[COL_INTERVENSI_LOG.ID],
        waktuTanggal: r[COL_INTERVENSI_LOG.WAKTU_TANGGAL],
        idPasien: r[COL_INTERVENSI_LOG.ID_PASIEN],
        namaPasien: r[COL_INTERVENSI_LOG.NAMA_PASIEN],
        noRM: patMeta.noRM,
        jenisKanker: patMeta.jenisKanker,
        stadium: patMeta.stadium,
        jenisIntervensi: jns,
        domainPemicu: dom,
        ringkasan: r[COL_INTERVENSI_LOG.RINGKASAN],
        luaranKlinis: r[COL_INTERVENSI_LOG.LUARAN_KLINIS],
        tanggalReEvaluasi: r[COL_INTERVENSI_LOG.TANGGAL_REEVALUASI],
        status: r[COL_INTERVENSI_LOG.STATUS],
        pelaksana: r[COL_INTERVENSI_LOG.PELAKSANA]
      });
    }

    return {
      ok: true,
      summary: summary,
      jenisOptions: Object.keys(jenisMap),
      patients: getPatientOptionsList_(ss),
      items: list
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function savePharmacistInterventionLog(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Apoteker', 'Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var ss = getSpreadsheet_();
    assertFeatureAllowed_(ss, session, 'pharmacistCare');
    var sh = ensurePharmacistSheets_(ss);
    var sheet = sh.logs;
    var rows = getSheetRowsDisplay_(sheet);
    var mode = String(d.mode || 'create');

    if (mode === 'update') {
      var idTarget = String(d.idIntervensi || '').trim();
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][COL_INTERVENSI_LOG.ID] === idTarget) {
          var rowNum = i + 2;
          if (d.ringkasan) sheet.getRange(rowNum, COL_INTERVENSI_LOG.RINGKASAN + 1).setValue(sanitizeCell_(d.ringkasan));
          if (d.luaranKlinis) sheet.getRange(rowNum, COL_INTERVENSI_LOG.LUARAN_KLINIS + 1).setValue(sanitizeCell_(d.luaranKlinis));
          if (d.tanggalReEvaluasi !== undefined) sheet.getRange(rowNum, COL_INTERVENSI_LOG.TANGGAL_REEVALUASI + 1).setValue(sanitizeCell_(d.tanggalReEvaluasi));
          sheet.getRange(rowNum, COL_INTERVENSI_LOG.STATUS + 1).setValue(sanitizeCell_(d.status || 'Selesai'));
          SpreadsheetApp.flush();
          return { ok: true, message: 'Luaran & status re-evaluasi intervensi berhasil diperbarui.' };
        }
      }
      return { ok: false, error: 'Log intervensi tidak ditemukan.' };
    }

    var idPasien = sanitizeCell_(d.idPasien);
    var jenisIntervensi = sanitizeCell_(d.jenisIntervensi || 'Tele-konseling Farmakoterapi');
    var domainPemicu = sanitizeCell_(d.domainPemicu || 'Klinis (Toksisitas)');
    var ringkasan = sanitizeCell_(d.ringkasan);
    var luaranKlinis = sanitizeCell_(d.luaranKlinis || 'Tindakan farmasi telah disampaikan ke pasien/keluarga.');
    var tglReEval = sanitizeCell_(d.tanggalReEvaluasi || '');
    var status = sanitizeCell_(d.status || 'Dalam Evaluasi');

    if (!idPasien || !ringkasan) {
      return { ok: false, error: 'Pasien dan ringkasan intervensi wajib diisi.' };
    }

    var patRows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
    var patName = idPasien;
    for (var p = 0; p < patRows.length; p++) {
      if (patRows[p][COL_PASIEN.ID] === idPasien) { patName = patRows[p][COL_PASIEN.NAMA]; break; }
    }

    var newId = appendInterventionLogRow_(
      ss, sheet, idPasien, patName, jenisIntervensi, domainPemicu, ringkasan, luaranKlinis, tglReEval, status, session.namaLengkap
    );
    SpreadsheetApp.flush();
    dispatchAutoNotification_(ss, { idPasien: idPasien }, 'Himbauan Farmasi: ' + jenisIntervensi, ringkasan);
    return { ok: true, idIntervensi: newId, message: 'Catatan intervensi farmasi berhasil disimpan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}
