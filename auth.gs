/**
 * SIKARAMU — Sistem Informasi Kanker Rawat Jalan Muhammadiyah
 * auth.gs: Autentikasi, Pendaftaran Manual, Lupa Password, Pemantauan User & Fitur Akun
 */

var COL_USERS = {
  ID: 0,
  USERNAME: 1,
  PASSWORD_HASH: 2,
  NAMA: 3,
  PERAN: 4,
  ID_PASIEN_TERKAIT: 5,
  STATUS_AKTIF: 6,
  DIBUAT_PADA: 7,
  NO_WA: 8,
  FITUR_NONAKTIF_JSON: 9,
  PERMINTAAN_RESET_JSON: 10,
  SPESIALISASI_JADWAL: 11,
  FOTO_URL: 12,
  NO_STR_SIP: 13,
  PENDIDIKAN_GELAR: 14,
  BIODATA_SINGKAT: 15,
  EMAIL: 16,
  ALAMAT: 17,
  NOMOR_PEGAWAI: 18,
  JENIS_KELAMIN: 19
};

var COL_FITUR = {
  KODE: 0,
  NAMA: 1,
  DESKRIPSI: 2,
  AKTIF_PASIEN: 3,
  AKTIF_DOKTER: 4,
  AKTIF_PERAWAT: 5,
  AKTIF_APOTEKER: 6,
  DIUBAH_OLEH: 7,
  WAKTU_UPDATE: 8
};

var SESSION_TTL_SECONDS = 21600; // 6 jam

function getAuthSalt_() {
  var props = PropertiesService.getScriptProperties();
  var salt = props.getProperty('SIKARAMU_AUTH_SALT');
  if (!salt) {
    salt = Utilities.getUuid() + '-' + Utilities.getUuid();
    props.setProperty('SIKARAMU_AUTH_SALT', salt);
  }
  return salt;
}

function hashPassword_(plainPassword) {
  var raw = getAuthSalt_() + ':' + String(plainPassword || '');
  var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, raw, Utilities.Charset.UTF_8);
  var hex = '';
  for (var i = 0; i < digest.length; i++) {
    var b = digest[i];
    if (b < 0) b += 256;
    var h = b.toString(16);
    if (h.length === 1) h = '0' + h;
    hex += h;
  }
  return 'sha256:' + hex;
}

function verifyPassword_(plainPassword, storedHash) {
  if (!storedHash) return false;
  return hashPassword_(plainPassword) === String(storedHash);
}

function parseJsonSafe_(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function loginUser(username, password) {
  var uname = String(username || '').trim();
  var pass = String(password || '');
  if (!uname || !pass) {
    return { ok: false, error: 'Username / No. RM dan Kata Sandi wajib diisi.' };
  }

  var ss = getSpreadsheet_();
  var sheet = ss.getSheetByName('Users');
  if (!sheet) {
    return { ok: false, error: 'Database belum diinisialisasi. Jalankan setupDatabase() di Apps Script terlebih dahulu.' };
  }

  var rows = getSheetRowsDisplay_(sheet);
  var found = null;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    if (String(row[COL_USERS.USERNAME] || '').trim().toLowerCase() === uname.toLowerCase()) {
      found = row;
      break;
    }
  }

  if (!found) {
    return { ok: false, error: 'Username atau kata sandi salah.' };
  }
  var st = String(found[COL_USERS.STATUS_AKTIF] || '');
  if (st === 'Menunggu Persetujuan') {
    return { ok: false, error: 'Akun Anda masih menunggu persetujuan Admin Poli SIKARAMU.' };
  }
  if (st !== 'Aktif') {
    return { ok: false, error: 'Akun Anda sedang dinonaktifkan. Hubungi Admin Poli.' };
  }
  if (!verifyPassword_(pass, found[COL_USERS.PASSWORD_HASH])) {
    return { ok: false, error: 'Username atau kata sandi salah.' };
  }

  var session = {
    idUser: found[COL_USERS.ID],
    username: found[COL_USERS.USERNAME],
    namaLengkap: found[COL_USERS.NAMA],
    peran: found[COL_USERS.PERAN],
    idPasienTerkait: found[COL_USERS.ID_PASIEN_TERKAIT] || '',
    noWhatsApp: found[COL_USERS.NO_WA] || ''
  };

  var token = Utilities.getUuid();
  CacheService.getScriptCache().put('SIKARAMU_SES_' + token, JSON.stringify(session), SESSION_TTL_SECONDS);

  return {
    ok: true,
    token: token,
    user: session
  };
}

function checkSession(token) {
  if (!token) return { ok: false };
  var raw = CacheService.getScriptCache().get('SIKARAMU_SES_' + String(token));
  if (!raw) return { ok: false };
  try {
    var session = JSON.parse(raw);
    CacheService.getScriptCache().put('SIKARAMU_SES_' + String(token), raw, SESSION_TTL_SECONDS);
    return { ok: true, user: session };
  } catch (e) {
    return { ok: false };
  }
}

function logoutUser(token) {
  if (token) {
    CacheService.getScriptCache().remove('SIKARAMU_SES_' + String(token));
  }
  return { ok: true };
}

function validateSession_(token, allowedRoles) {
  if (!token) {
    throw new Error('SESI_BERAKHIR: Sesi login tidak ditemukan. Silakan masuk kembali.');
  }
  var raw = CacheService.getScriptCache().get('SIKARAMU_SES_' + String(token));
  if (!raw) {
    throw new Error('SESI_BERAKHIR: Sesi login telah berakhir. Silakan login ulang.');
  }
  var session = JSON.parse(raw);
  if (allowedRoles && allowedRoles.length > 0 && allowedRoles.indexOf(session.peran) === -1) {
    throw new Error('AKSES_DITOLAK: Peran ' + session.peran + ' tidak memiliki izin untuk aksi ini.');
  }
  return session;
}

/**
 * Pendaftaran mandiri dari halaman Login (Pasien, Dokter, Perawat, Apoteker).
 * Status awal selalu 'Menunggu Persetujuan' demi keamanan data medis pasien.
 */
function registerAccount(payload) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var d = payload || {};
    var username = sanitizeCell_(d.username);
    var namaLengkap = sanitizeCell_(d.namaLengkap);
    var peran = String(d.peran || '').trim();
    var noWA = normalizeWhatsApp_(d.noWhatsApp);
    var password = String(d.password || '');
    var noRMRef = sanitizeCell_(d.noRMRef || '');

    var publicRoles = ['Pasien', 'Dokter', 'Perawat', 'Apoteker'];
    if (!username || !namaLengkap || publicRoles.indexOf(peran) === -1 || !noWA || password.length < 6) {
      return { ok: false, error: 'Username, nama lengkap, peran, No. WhatsApp aktif, dan kata sandi (min. 6 karakter) wajib diisi.' };
    }

    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('Users');
    if (!sheet) {
      return { ok: false, error: 'Database belum diinisialisasi oleh Admin.' };
    }
    var rows = getSheetRowsDisplay_(sheet);
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][COL_USERS.USERNAME] || '').toLowerCase() === username.toLowerCase()) {
        return { ok: false, error: 'Username "' + username + '" sudah dipakai. Pilih username lain.' };
      }
    }

    // Jika Pasien memasukkan No. RM yang sudah terdaftar di DataPasien, catat IDPasien-nya
    var linkedPatientId = '';
    if (peran === 'Pasien' && noRMRef) {
      var patRows = getSheetRowsDisplay_(ss.getSheetByName('DataPasien'));
      for (var p = 0; p < patRows.length; p++) {
        if (String(patRows[p][COL_PASIEN.NO_RM] || '').toLowerCase() === noRMRef.toLowerCase()) {
          linkedPatientId = patRows[p][COL_PASIEN.ID];
          break;
        }
      }
    }

    var ym = formatTodayWIB_().substring(0, 7).replace('-', '');
    var newId = generateNextSequentialId_(rows, COL_USERS.ID, 'USR-' + ym + '-', 3);
    var nowStr = formatNowWIB_();

    sheet.appendRow([
      newId,
      username,
      hashPassword_(password),
      namaLengkap,
      peran,
      linkedPatientId,
      'Menunggu Persetujuan',
      nowStr,
      noWA,
      '[]',
      '',
      sanitizeCell_(d.spesialisasiJadwal || ''),
      ''
    ]);
    SpreadsheetApp.flush();

    return {
      ok: true,
      message: 'Pendaftaran berhasil dikirim! Akun Anda berstatus "Menunggu Persetujuan" dan akan segera diaktifkan oleh Admin Poli.'
    };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Pengajuan Lupa Kata Sandi dari halaman Login (diverifikasi Admin).
 */
function requestForgotPassword(payload) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var d = payload || {};
    var uname = String(d.username || '').trim();
    var waInput = normalizeWhatsApp_(d.noWhatsApp);
    var newPass = String(d.newPassword || '');

    if (!uname || !waInput || newPass.length < 6) {
      return { ok: false, error: 'Username, No. WhatsApp terdaftar, dan kata sandi baru (min. 6 karakter) wajib diisi.' };
    }

    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('Users');
    var rows = getSheetRowsDisplay_(sheet);

    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][COL_USERS.USERNAME] || '').toLowerCase() === uname.toLowerCase()) {
        var storedWA = normalizeWhatsApp_(rows[i][COL_USERS.NO_WA]);
        if (storedWA && storedWA !== waInput) {
          return { ok: false, error: 'Nomor WhatsApp tidak cocok dengan data akun terdaftar.' };
        }
        var existingReq = parseJsonSafe_(rows[i][COL_USERS.PERMINTAAN_RESET_JSON], {});
        existingReq.status = 'Menunggu Reset Admin';
        existingReq.requestedAt = formatNowWIB_();
        existingReq.waSubmitted = waInput;
        existingReq.newHashPending = hashPassword_(newPass);

        sheet.getRange(i + 2, COL_USERS.PERMINTAAN_RESET_JSON + 1).setValue(JSON.stringify(existingReq));
        SpreadsheetApp.flush();
        return {
          ok: true,
          message: 'Permintaan penggantian kata sandi tercatat! Admin Poli akan menyetujui dan mengonfirmasi ke WhatsApp Anda.'
        };
      }
    }
    return { ok: false, error: 'Username tidak ditemukan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Reset Kata Sandi langsung menggunakan Kode Reset dari Admin.
 */
function completePasswordResetWithCode(payload) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var d = payload || {};
    var uname = String(d.username || '').trim();
    var code = String(d.resetCode || '').trim();
    var newPass = String(d.newPassword || '');

    if (!uname || !code || newPass.length < 6) {
      return { ok: false, error: 'Username, kode reset dari Admin, dan kata sandi baru (min. 6 karakter) wajib diisi.' };
    }

    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('Users');
    var rows = getSheetRowsDisplay_(sheet);

    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][COL_USERS.USERNAME] || '').toLowerCase() === uname.toLowerCase()) {
        var reqObj = parseJsonSafe_(rows[i][COL_USERS.PERMINTAAN_RESET_JSON], {});
        if (!reqObj.resetCodeHash || !verifyPassword_(code, reqObj.resetCodeHash)) {
          return { ok: false, error: 'Kode reset tidak valid atau belum diterbitkan oleh Admin.' };
        }
        var rowNum = i + 2;
        sheet.getRange(rowNum, COL_USERS.PASSWORD_HASH + 1).setValue(hashPassword_(newPass));
        sheet.getRange(rowNum, COL_USERS.PERMINTAAN_RESET_JSON + 1).setValue('');
        SpreadsheetApp.flush();
        return { ok: true, message: 'Kata sandi berhasil diperbarui! Silakan masuk dengan kata sandi baru Anda.' };
      }
    }
    return { ok: false, error: 'Username tidak ditemukan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function changeOwnPassword(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token);
    lock.waitLock(15000);

    var d = payload || {};
    var oldPass = String(d.oldPassword || '');
    var newPass = String(d.newPassword || '');
    if (!oldPass || newPass.length < 6) {
      return { ok: false, error: 'Kata sandi lama dan baru (min. 6 karakter) wajib diisi.' };
    }

    var sheet = getSpreadsheet_().getSheetByName('Users');
    var rows = getSheetRowsDisplay_(sheet);
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_USERS.ID] === session.idUser) {
        if (!verifyPassword_(oldPass, rows[i][COL_USERS.PASSWORD_HASH])) {
          return { ok: false, error: 'Kata sandi lama tidak sesuai.' };
        }
        sheet.getRange(i + 2, COL_USERS.PASSWORD_HASH + 1).setValue(hashPassword_(newPass));
        sheet.getRange(i + 2, COL_USERS.PERMINTAAN_RESET_JSON + 1).setValue('');
        SpreadsheetApp.flush();
    return { ok: true, message: 'Kata sandi Anda berhasil diubah.' };
      }
    }
    return { ok: false, error: 'Akun tidak ditemukan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function ensureUsersProfileCols_(sheet) {
  var needed = ['SpesialisasiJadwal', 'FotoURL', 'NomorSTRSIP', 'PendidikanGelar', 'BiodataSingkat', 'Email', 'Alamat', 'NomorPegawai', 'JenisKelamin'];
  var lastCol = sheet.getLastColumn();
  var headers = lastCol > 0 ? sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0] : [];
  for (var i = 0; i < needed.length; i++) {
    if (headers.indexOf(needed[i]) === -1) {
      var nextCol = sheet.getLastColumn() + 1;
      sheet.getRange(1, nextCol).setValue(needed[i]);
      headers.push(needed[i]);
    }
  }
}

function ensurePasienProfileCols_(sheet) {
  if (!sheet) return;
  var needed = ['NoPendamping'];
  var lastCol = sheet.getLastColumn();
  var headers = lastCol > 0 ? sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0] : [];
  for (var i = 0; i < needed.length; i++) {
    if (headers.indexOf(needed[i]) === -1) {
      var nextCol = sheet.getLastColumn() + 1;
      sheet.getRange(1, nextCol).setValue(needed[i]);
      headers.push(needed[i]);
    }
  }
}

function normalizeGender_(raw) {
  var v = String(raw || '').trim().toLowerCase();
  if (v === 'laki-laki' || v === 'laki laki' || v === 'l' || v === 'pria') return 'Laki-laki';
  if (v === 'perempuan' || v === 'p' || v === 'wanita') return 'Perempuan';
  return '';
}

function getPasienNoPendampingCol_() {
  return (typeof COL_PASIEN !== 'undefined' && COL_PASIEN.NO_PENDAMPING !== undefined) ? COL_PASIEN.NO_PENDAMPING : 12;
}

/**
 * Ambil profil & biodata milik akun yang sedang login (Pasien, Dokter, Perawat, Apoteker, Admin).
 */
function getOwnProfile(token) {
  try {
    var session = validateSession_(token, ['Dokter', 'Perawat', 'Apoteker', 'Admin', 'Pasien']);
    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('Users');
    if (!sheet) return { ok: false, error: 'Tab Users belum tersedia.' };
    var rows = getSheetRowsDisplay_(sheet);
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (r[COL_USERS.ID] === session.idUser) {
        var profile = {
          idUser: r[COL_USERS.ID],
          username: r[COL_USERS.USERNAME],
          namaLengkap: r[COL_USERS.NAMA],
          peran: r[COL_USERS.PERAN],
          idPasienTerkait: r[COL_USERS.ID_PASIEN_TERKAIT] || '',
          statusAktif: r[COL_USERS.STATUS_AKTIF],
          dibuatPada: r[COL_USERS.DIBUAT_PADA],
          noWhatsApp: r[COL_USERS.NO_WA] || '',
          spesialisasiJadwal: r[COL_USERS.SPESIALISASI_JADWAL] || '',
          fotoUrl: r[COL_USERS.FOTO_URL] || '',
          nomorStrSip: r[COL_USERS.NO_STR_SIP] || '',
          pendidikanGelar: r[COL_USERS.PENDIDIKAN_GELAR] || '',
          biodataSingkat: r[COL_USERS.BIODATA_SINGKAT] || '',
          email: r[COL_USERS.EMAIL] || '',
          alamat: r[COL_USERS.ALAMAT] || '',
          nomorPegawai: r[COL_USERS.NOMOR_PEGAWAI] || '',
          jenisKelamin: r[COL_USERS.JENIS_KELAMIN] || '',
          noRM: '',
          jenisKankerUtama: '',
          noPendamping: '',
          tanggalLahir: '',
          stadiumAwal: '',
          alergiObat: ''
        };

        if (r[COL_USERS.PERAN] === 'Pasien') {
          var patSheet = ss.getSheetByName('DataPasien');
          if (patSheet && profile.idPasienTerkait) {
            var patRows = getSheetRowsDisplay_(patSheet);
            for (var p = 0; p < patRows.length; p++) {
              if (patRows[p][COL_PASIEN.ID] === profile.idPasienTerkait) {
                var pr = patRows[p];
                profile.noRM = pr[COL_PASIEN.NO_RM] || '';
                profile.jenisKankerUtama = pr[COL_PASIEN.JENIS_KANKER] || '';
                profile.jenisKelamin = pr[COL_PASIEN.JK] || profile.jenisKelamin || '';
                profile.noPendamping = pr[getPasienNoPendampingCol_()] || '';
                profile.alamat = (pr[COL_PASIEN.ALAMAT] && pr[COL_PASIEN.ALAMAT] !== '-') ? pr[COL_PASIEN.ALAMAT] : (profile.alamat || '');
                profile.noWhatsApp = profile.noWhatsApp || pr[COL_PASIEN.NO_WA] || '';
                profile.tanggalLahir = pr[COL_PASIEN.TGL_LAHIR] || '';
                profile.stadiumAwal = pr[COL_PASIEN.STADIUM_AWAL] || '';
                profile.alergiObat = pr[COL_PASIEN.ALERGI_OBAT] || '';
                break;
              }
            }
          }
        }

        return { ok: true, profile: profile };
      }
    }
    return { ok: false, error: 'Data akun tidak ditemukan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

/**
 * Edit profil & biodata mandiri langsung dari akun Pasien, Dokter, Perawat, Apoteker, atau Admin.
 */
function updateOwnProfile(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    var session = validateSession_(token, ['Dokter', 'Perawat', 'Apoteker', 'Admin', 'Pasien']);
    lock.waitLock(15000);

    var d = payload || {};
    var namaLengkap = sanitizeCell_(d.namaLengkap);
    if (!namaLengkap) {
      return { ok: false, error: 'Nama lengkap wajib diisi.' };
    }
    var fotoVal = String(d.fotoUrl || '').trim();
    if (fotoVal.length > 45000) {
      return { ok: false, error: 'Ukuran data foto terlalu besar untuk sel Sheets. Gunakan foto lebih kecil atau link Google Drive.' };
    }

    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('Users');
    if (!sheet) return { ok: false, error: 'Tab Users belum tersedia.' };
    ensureUsersProfileCols_(sheet);
    var rows = getSheetRowsDisplay_(sheet);

    for (var i = 0; i < rows.length; i++) {
      if (rows[i][COL_USERS.ID] === session.idUser) {
        var rowNum = i + 2;
        var normWa = normalizeWhatsApp_(d.noWhatsApp);
        var alamatVal = sanitizeCell_(d.alamat || '');
        var jkVal = normalizeGender_(d.jenisKelamin);
        var linkedPatientId = rows[i][COL_USERS.ID_PASIEN_TERKAIT] || session.idPasienTerkait || '';

        if (session.peran === 'Pasien') {
          var noRMVal = sanitizeCell_(d.noRM || '');
          var jenisKankerVal = sanitizeCell_(d.jenisKankerUtama || '');
          var noPendampingVal = normalizeWhatsApp_(d.noPendamping || '');

          var patSheet = ss.getSheetByName('DataPasien');
          if (!patSheet) return { ok: false, error: 'Tab DataPasien belum tersedia.' };
          ensurePasienProfileCols_(patSheet);
          var patRows = getSheetRowsDisplay_(patSheet);

          var patIdx = -1;
          for (var p = 0; p < patRows.length; p++) {
            if (linkedPatientId && patRows[p][COL_PASIEN.ID] === linkedPatientId) {
              patIdx = p;
            }
            if (noRMVal && String(patRows[p][COL_PASIEN.NO_RM] || '').trim().toLowerCase() === noRMVal.toLowerCase()) {
              if (!linkedPatientId || patRows[p][COL_PASIEN.ID] !== linkedPatientId) {
                return { ok: false, error: 'No. RM "' + noRMVal + '" sudah digunakan pasien lain. Mohon periksa kembali.' };
              }
            }
          }

          if (patIdx !== -1) {
            var patRowNum = patIdx + 2;
            if (noRMVal) {
              patSheet.getRange(patRowNum, COL_PASIEN.NO_RM + 1).setValue(noRMVal);
            }
            patSheet.getRange(patRowNum, COL_PASIEN.NAMA + 1).setValue(namaLengkap);
            patSheet.getRange(patRowNum, COL_PASIEN.JK + 1).setValue(jkVal);
            patSheet.getRange(patRowNum, COL_PASIEN.NO_WA + 1).setValue(normWa);
            patSheet.getRange(patRowNum, COL_PASIEN.ALAMAT + 1).setValue(alamatVal || '-');
            if (jenisKankerVal) {
              patSheet.getRange(patRowNum, COL_PASIEN.JENIS_KANKER + 1).setValue(jenisKankerVal);
            }
            patSheet.getRange(patRowNum, getPasienNoPendampingCol_() + 1).setValue(noPendampingVal);
          } else {
            var todayStr = formatTodayWIB_();
            var ym = todayStr.substring(0, 7).replace('-', '');
            var year = todayStr.substring(0, 4);
            var nowStr = formatNowWIB_();
            linkedPatientId = generateNextSequentialId_(patRows, COL_PASIEN.ID, 'PSN-' + ym + '-', 3);
            var finalRM = noRMVal || generateNextSequentialId_(patRows, COL_PASIEN.NO_RM, 'RM-' + year + '-', 4);
            patSheet.appendRow([
              linkedPatientId,
              finalRM,
              '',
              namaLengkap,
              '',
              jkVal,
              normWa,
              alamatVal || '-',
              jenisKankerVal || 'Dalam Evaluasi Poli Kanker',
              '-',
              'Tidak Ada',
              nowStr,
              noPendampingVal
            ]);
            sheet.getRange(rowNum, COL_USERS.ID_PASIEN_TERKAIT + 1).setValue(linkedPatientId);
          }

          sheet.getRange(rowNum, COL_USERS.NAMA + 1).setValue(namaLengkap);
          sheet.getRange(rowNum, COL_USERS.NO_WA + 1).setValue(normWa);
          sheet.getRange(rowNum, COL_USERS.FOTO_URL + 1).setValue(sanitizeCell_(fotoVal));
          if (d.email !== undefined) {
            sheet.getRange(rowNum, COL_USERS.EMAIL + 1).setValue(sanitizeCell_(d.email || ''));
          }
          sheet.getRange(rowNum, COL_USERS.ALAMAT + 1).setValue(alamatVal);
          sheet.getRange(rowNum, COL_USERS.JENIS_KELAMIN + 1).setValue(jkVal);
        } else {
          sheet.getRange(rowNum, COL_USERS.NAMA + 1).setValue(namaLengkap);
          sheet.getRange(rowNum, COL_USERS.NO_WA + 1).setValue(normWa);
          sheet.getRange(rowNum, COL_USERS.SPESIALISASI_JADWAL + 1).setValue(sanitizeCell_(d.spesialisasiJadwal || ''));
          sheet.getRange(rowNum, COL_USERS.FOTO_URL + 1).setValue(sanitizeCell_(fotoVal));
          sheet.getRange(rowNum, COL_USERS.NO_STR_SIP + 1).setValue(sanitizeCell_(d.nomorStrSip || ''));
          sheet.getRange(rowNum, COL_USERS.PENDIDIKAN_GELAR + 1).setValue(sanitizeCell_(d.pendidikanGelar || ''));
          sheet.getRange(rowNum, COL_USERS.BIODATA_SINGKAT + 1).setValue(sanitizeCell_(d.biodataSingkat || ''));
          if (d.email !== undefined) {
            sheet.getRange(rowNum, COL_USERS.EMAIL + 1).setValue(sanitizeCell_(d.email || ''));
          }
          sheet.getRange(rowNum, COL_USERS.ALAMAT + 1).setValue(alamatVal);
          sheet.getRange(rowNum, COL_USERS.NOMOR_PEGAWAI + 1).setValue(sanitizeCell_(d.nomorPegawai || ''));
          sheet.getRange(rowNum, COL_USERS.JENIS_KELAMIN + 1).setValue(jkVal);
        }

        SpreadsheetApp.flush();

        var updatedSession = {
          idUser: session.idUser,
          username: session.username,
          namaLengkap: namaLengkap,
          peran: session.peran,
          idPasienTerkait: linkedPatientId,
          noWhatsApp: normWa
        };
        CacheService.getScriptCache().put('SIKARAMU_SES_' + String(token), JSON.stringify(updatedSession), SESSION_TTL_SECONDS);

        return {
          ok: true,
          user: updatedSession,
          message: 'Profil & data diri Anda berhasil disimpan dan disinkronkan.'
        };
      }
    }
    return { ok: false, error: 'Akun pengguna tidak ditemukan.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * MANAJEMEN FITUR PER PERAN & PER AKUN
 * ============================================================================ */

function getAllowedFeaturesForSession_(ss, session) {
  var r = session.peran;
  var defaults = {
    visits: r !== 'Apoteker',
    ctcae: r !== 'Apoteker',
    prescriptions: r !== 'Perawat',
    schedules: r === 'Pasien' || r === 'Perawat' || r === 'Admin',
    edukasi: r === 'Pasien' || r === 'Perawat' || r === 'Admin',
    chat: true,
    patients: r !== 'Pasien',
    reports: r === 'Admin'
  };

  if (session.peran === 'Admin') {
    defaults.users = true;
    defaults.bpjsDrugs = true;
    return defaults;
  }

  var fitSheet = ss.getSheetByName('PengaturanFitur');
  if (fitSheet) {
    var fitRows = getSheetRowsDisplay_(fitSheet);
    var colMap = {
      Pasien: COL_FITUR.AKTIF_PASIEN,
      Dokter: COL_FITUR.AKTIF_DOKTER,
      Perawat: COL_FITUR.AKTIF_PERAWAT,
      Apoteker: COL_FITUR.AKTIF_APOTEKER
    };
    var roleCol = colMap[session.peran];
    for (var i = 0; i < fitRows.length; i++) {
      var code = fitRows[i][COL_FITUR.KODE];
      if (roleCol !== undefined) {
        defaults[code] = String(fitRows[i][roleCol] || '').toUpperCase() === 'YA';
      }
    }
  }

  // Terapkan override penonaktifan fitur per akun jika diset Admin
  var userSheet = ss.getSheetByName('Users');
  if (userSheet) {
    var uRows = getSheetRowsDisplay_(userSheet);
    for (var u = 0; u < uRows.length; u++) {
      if (uRows[u][COL_USERS.ID] === session.idUser) {
        var disabledList = parseJsonSafe_(uRows[u][COL_USERS.FITUR_NONAKTIF_JSON], []);
        if (Array.isArray(disabledList)) {
          for (var d = 0; d < disabledList.length; d++) {
            defaults[disabledList[d]] = false;
          }
        }
        break;
      }
    }
  }

  defaults.bpjsDrugs = (session.peran === 'Dokter' || session.peran === 'Apoteker') && defaults.prescriptions;
  defaults.pharmacistCare = (session.peran === 'Apoteker' || session.peran === 'Admin');
  return defaults;
}

function assertFeatureAllowed_(ss, session, featureCode) {
  if (session.peran === 'Admin') return;
  var flags = getAllowedFeaturesForSession_(ss, session);
  if (!flags[featureCode]) {
    throw new Error('FITUR_NONAKTIF: Fitur ini sedang dinonaktifkan oleh Admin untuk akun/peran Anda.');
  }
}

/* ============================================================================
 * PEMANTAUAN USER & AKSI ADMIN
 * ============================================================================ */

function listUsers(token, params) {
  try {
    validateSession_(token, ['Admin']);
    var p = params || {};
    var search = String(p.search || '').trim().toLowerCase();
    var roleFilter = String(p.role || '').trim();
    var statusFilter = String(p.statusAktif || '').trim();
    var page = Math.max(1, parseInt(p.page || 1, 10));
    var limit = Math.min(50, Math.max(5, parseInt(p.limit || 10, 10)));

    var sheet = getSpreadsheet_().getSheetByName('Users');
    var rows = getSheetRowsDisplay_(sheet);
    var filtered = [];
    var summary = { total: rows.length, pending: 0, active: 0, resetRequests: 0 };

    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var resetObj = parseJsonSafe_(r[COL_USERS.PERMINTAAN_RESET_JSON], null);
      var hasReset = Boolean(resetObj && (resetObj.status || resetObj.resetCodeHash));

      if (r[COL_USERS.STATUS_AKTIF] === 'Menunggu Persetujuan') summary.pending++;
      if (r[COL_USERS.STATUS_AKTIF] === 'Aktif') summary.active++;
      if (hasReset) summary.resetRequests++;

      if (roleFilter && r[COL_USERS.PERAN] !== roleFilter) continue;
      if (statusFilter === 'MintaReset') {
        if (!hasReset) continue;
      } else if (statusFilter && r[COL_USERS.STATUS_AKTIF] !== statusFilter) {
        continue;
      }

      if (search) {
        var hay = (r[COL_USERS.USERNAME] + ' ' + r[COL_USERS.NAMA] + ' ' + r[COL_USERS.PERAN] + ' ' + (r[COL_USERS.NO_WA] || '')).toLowerCase();
        if (hay.indexOf(search) === -1) continue;
      }

      filtered.push({
        idUser: r[COL_USERS.ID],
        username: r[COL_USERS.USERNAME],
        namaLengkap: r[COL_USERS.NAMA],
        peran: r[COL_USERS.PERAN],
        idPasienTerkait: r[COL_USERS.ID_PASIEN_TERKAIT],
        statusAktif: r[COL_USERS.STATUS_AKTIF],
        dibuatPada: r[COL_USERS.DIBUAT_PADA],
        noWhatsApp: r[COL_USERS.NO_WA] || '',
        fiturNonaktif: parseJsonSafe_(r[COL_USERS.FITUR_NONAKTIF_JSON], []),
        hasResetRequest: hasReset,
        resetStatus: resetObj ? (resetObj.status || 'Kode Reset Terbit') : '',
        resetRequestedAt: resetObj ? (resetObj.requestedAt || '') : '',
        spesialisasiJadwal: r[COL_USERS.SPESIALISASI_JADWAL] || '',
        fotoUrl: r[COL_USERS.FOTO_URL] || '',
        nomorStrSip: r[COL_USERS.NO_STR_SIP] || '',
        pendidikanGelar: r[COL_USERS.PENDIDIKAN_GELAR] || '',
        biodataSingkat: r[COL_USERS.BIODATA_SINGKAT] || '',
        email: r[COL_USERS.EMAIL] || '',
        alamat: r[COL_USERS.ALAMAT] || '',
        nomorPegawai: r[COL_USERS.NOMOR_PEGAWAI] || '',
        jenisKelamin: r[COL_USERS.JENIS_KELAMIN] || ''
      });
    }

    filtered.reverse();
    var paged = paginateArray_(filtered, page, limit);
    paged.summary = summary;
    return paged;
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function saveUserAccount(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    validateSession_(token, ['Admin']);
    lock.waitLock(15000);

    var d = payload || {};
    var mode = String(d.mode || 'create');
    var ss = getSpreadsheet_();
    var sheet = ss.getSheetByName('Users');
    var rows = getSheetRowsDisplay_(sheet);
    var nowStr = formatNowWIB_();
    var todayStr = formatTodayWIB_();
    var ym = todayStr.substring(0, 7).replace('-', '');

    var targetIdx = -1;
    if (d.idUser) {
      for (var idx = 0; idx < rows.length; idx++) {
        if (rows[idx][COL_USERS.ID] === String(d.idUser).trim()) {
          targetIdx = idx;
          break;
        }
      }
    }

    if (mode === 'approve') {
      if (targetIdx === -1) return { ok: false, error: 'Akun tidak ditemukan.' };
      var rowNum = targetIdx + 2;
      var uRow = rows[targetIdx];
      var linkedId = uRow[COL_USERS.ID_PASIEN_TERKAIT];

      // Jika peran Pasien dan belum tertaut ke DataPasien, buatkan profil pasien otomatis
      if (uRow[COL_USERS.PERAN] === 'Pasien' && !linkedId) {
        var patSheet = ss.getSheetByName('DataPasien');
        var patRows = getSheetRowsDisplay_(patSheet);
        var year = todayStr.substring(0, 4);
        linkedId = generateNextSequentialId_(patRows, COL_PASIEN.ID, 'PSN-' + ym + '-', 3);
        var newRM = generateNextSequentialId_(patRows, COL_PASIEN.NO_RM, 'RM-' + year + '-', 4);
        patSheet.appendRow([
          linkedId,
          newRM,
          '',
          uRow[COL_USERS.NAMA],
          '',
          'Perempuan',
          uRow[COL_USERS.NO_WA] || '',
          '-',
          'Dalam Evaluasi Poli Kanker',
          '-',
          'Tidak Ada',
          nowStr
        ]);
        sheet.getRange(rowNum, COL_USERS.ID_PASIEN_TERKAIT + 1).setValue(linkedId);
      }

      sheet.getRange(rowNum, COL_USERS.STATUS_AKTIF + 1).setValue('Aktif');
      SpreadsheetApp.flush();
      return { ok: true, message: 'Akun ' + uRow[COL_USERS.USERNAME] + ' telah disetujui dan diaktifkan.' };
    }

    if (mode === 'toggleStatus') {
      if (targetIdx === -1) return { ok: false, error: 'Akun tidak ditemukan.' };
      var nextStatus = rows[targetIdx][COL_USERS.STATUS_AKTIF] === 'Aktif' ? 'Nonaktif' : 'Aktif';
      sheet.getRange(targetIdx + 2, COL_USERS.STATUS_AKTIF + 1).setValue(nextStatus);
      SpreadsheetApp.flush();
      return { ok: true, message: 'Status akun diperbarui menjadi ' + nextStatus + '.' };
    }

    if (mode === 'resetPassword') {
      if (targetIdx === -1) return { ok: false, error: 'Akun tidak ditemukan.' };
      var newPass = String(d.password || '');
      if (newPass.length < 6) return { ok: false, error: 'Password baru minimal 6 karakter.' };
      sheet.getRange(targetIdx + 2, COL_USERS.PASSWORD_HASH + 1).setValue(hashPassword_(newPass));
      sheet.getRange(targetIdx + 2, COL_USERS.PERMINTAAN_RESET_JSON + 1).setValue('');
      SpreadsheetApp.flush();
      return { ok: true, message: 'Password akun berhasil diperbarui.' };
    }

    if (mode === 'approveForgotReset') {
      if (targetIdx === -1) return { ok: false, error: 'Akun tidak ditemukan.' };
      var reqObj = parseJsonSafe_(rows[targetIdx][COL_USERS.PERMINTAAN_RESET_JSON], null);
      if (!reqObj || !reqObj.newHashPending) {
        return { ok: false, error: 'Tidak ada pengajuan password baru yang menunggu persetujuan.' };
      }
      sheet.getRange(targetIdx + 2, COL_USERS.PASSWORD_HASH + 1).setValue(reqObj.newHashPending);
      sheet.getRange(targetIdx + 2, COL_USERS.PERMINTAAN_RESET_JSON + 1).setValue('');
      SpreadsheetApp.flush();
      return { ok: true, message: 'Permintaan lupa kata sandi untuk ' + rows[targetIdx][COL_USERS.USERNAME] + ' telah disetujui.' };
    }

    if (mode === 'generateResetCode') {
      if (targetIdx === -1) return { ok: false, error: 'Akun tidak ditemukan.' };
      var rawCode = String(Math.floor(100000 + Math.random() * 900000));
      var curReq = parseJsonSafe_(rows[targetIdx][COL_USERS.PERMINTAAN_RESET_JSON], {});
      curReq.status = 'Kode Reset Terbit';
      curReq.resetCodeHash = hashPassword_(rawCode);
      curReq.codeGeneratedAt = nowStr;
      sheet.getRange(targetIdx + 2, COL_USERS.PERMINTAAN_RESET_JSON + 1).setValue(JSON.stringify(curReq));
      SpreadsheetApp.flush();
      return {
        ok: true,
        resetCode: rawCode,
        noWhatsApp: rows[targetIdx][COL_USERS.NO_WA] || '',
        username: rows[targetIdx][COL_USERS.USERNAME],
        message: 'Kode Reset 6 digit diterbitkan: ' + rawCode
      };
    }

    if (mode === 'updateUserFeatures') {
      if (targetIdx === -1) return { ok: false, error: 'Akun tidak ditemukan.' };
      var disabledArr = Array.isArray(d.fiturNonaktif) ? d.fiturNonaktif : [];
      sheet.getRange(targetIdx + 2, COL_USERS.FITUR_NONAKTIF_JSON + 1).setValue(JSON.stringify(disabledArr));
      SpreadsheetApp.flush();
      return { ok: true, message: 'Pengaturan fitur khusus untuk akun ' + rows[targetIdx][COL_USERS.USERNAME] + ' berhasil disimpan.' };
    }

    if (mode === 'updateProfileMeta') {
      if (targetIdx === -1) return { ok: false, error: 'Akun tidak ditemukan.' };
      var fotoVal = String(d.fotoUrl || '').trim();
      if (fotoVal.length > 45000) {
        return { ok: false, error: 'Ukuran data foto terlalu besar untuk sel Sheets. Gunakan file foto lebih kecil atau link Google Drive.' };
      }
      ensureUsersProfileCols_(sheet);
      var rowEdit = targetIdx + 2;
      if (d.namaLengkap) {
        sheet.getRange(rowEdit, COL_USERS.NAMA + 1).setValue(sanitizeCell_(d.namaLengkap));
      }
      sheet.getRange(rowEdit, COL_USERS.NO_WA + 1).setValue(normalizeWhatsApp_(d.noWhatsApp));
      sheet.getRange(rowEdit, COL_USERS.SPESIALISASI_JADWAL + 1).setValue(sanitizeCell_(d.spesialisasiJadwal || ''));
      sheet.getRange(rowEdit, COL_USERS.FOTO_URL + 1).setValue(sanitizeCell_(fotoVal));
      if (d.nomorStrSip !== undefined) {
        sheet.getRange(rowEdit, COL_USERS.NO_STR_SIP + 1).setValue(sanitizeCell_(d.nomorStrSip || ''));
      }
      if (d.pendidikanGelar !== undefined) {
        sheet.getRange(rowEdit, COL_USERS.PENDIDIKAN_GELAR + 1).setValue(sanitizeCell_(d.pendidikanGelar || ''));
      }
      if (d.biodataSingkat !== undefined) {
        sheet.getRange(rowEdit, COL_USERS.BIODATA_SINGKAT + 1).setValue(sanitizeCell_(d.biodataSingkat || ''));
      }
      if (d.email !== undefined) {
        sheet.getRange(rowEdit, COL_USERS.EMAIL + 1).setValue(sanitizeCell_(d.email || ''));
      }
      SpreadsheetApp.flush();
      return { ok: true, message: 'Profil, jadwal & foto untuk ' + rows[targetIdx][COL_USERS.USERNAME] + ' berhasil diperbarui.' };
    }

    // Mode: create user by Admin
    var username = sanitizeCell_(d.username);
    var namaLengkap = sanitizeCell_(d.namaLengkap);
    var peran = String(d.peran || '').trim();
    var password = String(d.password || '');
    var idPasienTerkait = sanitizeCell_(d.idPasienTerkait || '');
    var noWA = normalizeWhatsApp_(d.noWhatsApp);

    var validRoles = ['Admin', 'Pasien', 'Dokter', 'Perawat', 'Apoteker'];
    if (!username || !namaLengkap || validRoles.indexOf(peran) === -1 || password.length < 6) {
      return { ok: false, error: 'Username, nama lengkap, peran valid, dan password minimal 6 karakter wajib diisi.' };
    }
    if (peran === 'Pasien' && !idPasienTerkait) {
      return { ok: false, error: 'Akun peran Pasien wajib ditautkan dengan ID Pasien.' };
    }

    for (var k = 0; k < rows.length; k++) {
      if (String(rows[k][COL_USERS.USERNAME]).toLowerCase() === username.toLowerCase()) {
        return { ok: false, error: 'Username "' + username + '" sudah terdaftar.' };
      }
    }

    var newId = generateNextSequentialId_(rows, COL_USERS.ID, 'USR-' + ym + '-', 3);

    sheet.appendRow([
      newId,
      username,
      hashPassword_(password),
      namaLengkap,
      peran,
      peran === 'Pasien' ? idPasienTerkait : '',
      'Aktif',
      nowStr,
      noWA,
      '[]',
      '',
      sanitizeCell_(d.spesialisasiJadwal || ''),
      sanitizeCell_(d.fotoUrl || ''),
      sanitizeCell_(d.nomorStrSip || ''),
      sanitizeCell_(d.pendidikanGelar || ''),
      sanitizeCell_(d.biodataSingkat || ''),
      sanitizeCell_(d.email || '')
    ]);
    SpreadsheetApp.flush();

    return { ok: true, idUser: newId, message: 'Akun ' + username + ' berhasil dibuat.' };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function extractMaxSequentialNum_(rows, colIdx, prefix) {
  var maxNum = 0;
  for (var i = 0; i < rows.length; i++) {
    var val = String(rows[i][colIdx] || '');
    if (val.indexOf(prefix) === 0) {
      var parsed = parseInt(val.substring(prefix.length), 10);
      if (!isNaN(parsed) && parsed > maxNum) {
        maxNum = parsed;
      }
    }
  }
  return maxNum;
}

function formatSequentialId_(prefix, num, padLen) {
  var s = String(num);
  while (s.length < padLen) {
    s = '0' + s;
  }
  return prefix + s;
}

function normalizeImportRole_(rawRole) {
  var key = String(rawRole || '').trim().toLowerCase();
  var map = {
    pasien: 'Pasien',
    dokter: 'Dokter',
    perawat: 'Perawat',
    apoteker: 'Apoteker',
    admin: 'Admin'
  };
  return map[key] || '';
}

/**
 * Import akun login secara massal dari hasil parsing CSV oleh Admin.
 * - Password di-hash menggunakan SHA-256 + SIKARAMU_AUTH_SALT server.
 * - Akun peran Pasien otomatis dibuatkan profil tertaut di DataPasien.
 * - Idempoten: username yang sudah terdaftar otomatis dilewati (skip).
 * - Penulisan batch tunggal (setValues) + LockService + SpreadsheetApp.flush().
 */
function importUsersBulk(token, payload) {
  var lock = LockService.getScriptLock();
  try {
    validateSession_(token, ['Admin']);
    lock.waitLock(20000);

    var d = payload || {};
    var items = Array.isArray(d.items) ? d.items : [];
    if (items.length === 0) {
      return { ok: false, error: 'Tidak ada data akun untuk diimpor.' };
    }
    if (items.length > 250) {
      return { ok: false, error: 'Maksimal 250 akun per sekali impor. Bagi berkas CSV menjadi beberapa bagian.' };
    }

    var ss = getSpreadsheet_();
    var userSheet = ss.getSheetByName('Users');
    var patSheet = ss.getSheetByName('DataPasien');
    if (!userSheet || !patSheet) {
      return { ok: false, error: 'Database belum diinisialisasi. Jalankan setupDatabase() di Apps Script terlebih dahulu.' };
    }

    ensureUsersProfileCols_(userSheet);
    ensurePasienProfileCols_(patSheet);
    var userRows = getSheetRowsDisplay_(userSheet);
    var patRows = getSheetRowsDisplay_(patSheet);

    var existingUsernames = {};
    for (var u = 0; u < userRows.length; u++) {
      var exUname = String(userRows[u][COL_USERS.USERNAME] || '').trim().toLowerCase();
      if (exUname) existingUsernames[exUname] = true;
    }

    var nowStr = formatNowWIB_();
    var todayStr = formatTodayWIB_();
    var ym = todayStr.substring(0, 7).replace('-', '');
    var year = todayStr.substring(0, 4);

    var userPrefix = 'USR-' + ym + '-';
    var patPrefix = 'PSN-' + ym + '-';
    var rmPrefix = 'RM-' + year + '-';

    var nextUserNum = extractMaxSequentialNum_(userRows, COL_USERS.ID, userPrefix);
    var nextPatNum = extractMaxSequentialNum_(patRows, COL_PASIEN.ID, patPrefix);
    var nextRmNum = extractMaxSequentialNum_(patRows, COL_PASIEN.NO_RM, rmPrefix);

    var newUserRows = [];
    var newPatRows = [];
    var skippedDetails = [];
    var invalidDetails = [];

    for (var i = 0; i < items.length; i++) {
      var item = items[i] || {};
      var rowNo = item.rowNumber || (i + 1);
      var username = sanitizeCell_(item.username);
      var namaLengkap = sanitizeCell_(item.namaLengkap || item.nama);
      var peran = normalizeImportRole_(item.peran || item.sumber);
      var password = String(item.password || '');
      var noWA = normalizeWhatsApp_(item.noWhatsApp || '');
      var email = sanitizeCell_(item.email || '');
      var spesialisasiJadwal = sanitizeCell_(item.spesialisasiJadwal || '');

      if (!username) {
        invalidDetails.push('Baris ' + rowNo + ': Username kosong.');
        continue;
      }
      if (!namaLengkap) {
        invalidDetails.push('Baris ' + rowNo + ' (' + username + '): Nama lengkap kosong.');
        continue;
      }
      if (!peran) {
        invalidDetails.push('Baris ' + rowNo + ' (' + username + '): Peran "' + String(item.peran || item.sumber || '') + '" tidak valid.');
        continue;
      }
      if (password.length < 6) {
        invalidDetails.push('Baris ' + rowNo + ' (' + username + '): Kata sandi minimal 6 karakter.');
        continue;
      }

      var unameKey = username.toLowerCase();
      if (existingUsernames[unameKey]) {
        skippedDetails.push('Baris ' + rowNo + ': Username "' + username + '" sudah terdaftar (dilewati).');
        continue;
      }
      existingUsernames[unameKey] = true;

      var linkedPatientId = '';
      if (peran === 'Pasien') {
        nextPatNum++;
        nextRmNum++;
        linkedPatientId = formatSequentialId_(patPrefix, nextPatNum, 3);
        var newRM = formatSequentialId_(rmPrefix, nextRmNum, 4);
        newPatRows.push([
          linkedPatientId,
          newRM,
          '',
          namaLengkap,
          '',
          '',
          noWA,
          '-',
          'Dalam Evaluasi Poli Kanker',
          '-',
          'Tidak Ada',
          nowStr,
          ''
        ]);
      }

      nextUserNum++;
      var newUserId = formatSequentialId_(userPrefix, nextUserNum, 3);
      newUserRows.push([
        newUserId,
        username,
        hashPassword_(password),
        namaLengkap,
        peran,
        linkedPatientId,
        'Aktif',
        nowStr,
        noWA,
        '[]',
        '',
        spesialisasiJadwal,
        '',
        '',
        '',
        '',
        email,
        '',
        '',
        ''
      ]);
    }

    if (newPatRows.length > 0) {
      patSheet.getRange(patSheet.getLastRow() + 1, 1, newPatRows.length, 13).setValues(newPatRows);
    }
    if (newUserRows.length > 0) {
      userSheet.getRange(userSheet.getLastRow() + 1, 1, newUserRows.length, 20).setValues(newUserRows);
    }
    if (newPatRows.length > 0 || newUserRows.length > 0) {
      SpreadsheetApp.flush();
    }

    return {
      ok: true,
      createdCount: newUserRows.length,
      createdPatientsCount: newPatRows.length,
      skippedCount: skippedDetails.length,
      invalidCount: invalidDetails.length,
      skippedDetails: skippedDetails.slice(0, 30),
      invalidDetails: invalidDetails.slice(0, 30),
      message: 'Import selesai: ' + newUserRows.length + ' akun dibuat' +
        (newPatRows.length > 0 ? ' (' + newPatRows.length + ' profil pasien tertaut)' : '') +
        (skippedDetails.length > 0 ? ', ' + skippedDetails.length + ' dilewati' : '') +
        (invalidDetails.length > 0 ? ', ' + invalidDetails.length + ' tidak valid' : '') + '.'
    };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}
