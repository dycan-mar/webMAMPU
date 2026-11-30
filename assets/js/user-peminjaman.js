$(function () {
  // Fungsi Penggantian Tab Peminjaman / Riwayat
  function switchTab(tabName) {
    if (tabName === 'riwayat') {
      // 1. Tampilan Tab Riwayat
      $('#tabBtnRiwayat').addClass('active').removeClass('text-muted');
      $('#badgeCountRiwayat').css({ 'background-color': '#002726', 'color': '#ffffff' });

      $('#tabBtnStatus').removeClass('active').addClass('text-muted');
      $('#badgeCountStatus').css({ 'background-color': '#e4dfd5', 'color': '#475569' });

      // Update Judul & Deskripsi Sesuai Screenshot Riwayat
      $('#pageTitle').text('Riwayat Peminjaman');
      $('#pageDesc').text('Jejak bacaan Anda, tersimpan dalam satu tempat.');

      $('#viewStatusPeminjaman').hide();
      
      // Cek apakah mode kosong diminta
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('empty') === 'true' || urlParams.get('tab') === 'kosong') {
        $('#badgeCountRiwayat').text('0');
        $('#viewRiwayatPeminjaman').hide();
        $('#viewRiwayatKosong').fadeIn(150);
      } else {
        $('#viewRiwayatKosong').hide();
        $('#viewRiwayatPeminjaman').fadeIn(150);
      }
    } else {
      // 2. Tampilan Tab Status Peminjaman
      $('#tabBtnStatus').addClass('active').removeClass('text-muted');
      $('#badgeCountStatus').css({ 'background-color': '#002726', 'color': '#ffffff' });

      $('#tabBtnRiwayat').removeClass('active').addClass('text-muted');
      $('#badgeCountRiwayat').css({ 'background-color': '#e4dfd5', 'color': '#475569' });

      // Update Judul & Deskripsi Sesuai Screenshot Status
      $('#pageTitle').text('Status Peminjaman');
      $('#pageDesc').text('Pantau buku yang sedang Anda baca dan tanggal pengembaliannya.');

      $('#viewRiwayatPeminjaman, #viewRiwayatKosong').hide();
      $('#viewStatusPeminjaman').fadeIn(150);
    }
  }

  // Event Klik Tab
  $('#tabBtnStatus').on('click', function () {
    if (window.history.replaceState) {
      window.history.replaceState(null, '', 'peminjaman.html?tab=status');
    }
    switchTab('status');
  });

  $('#tabBtnRiwayat').on('click', function () {
    if (window.history.replaceState) {
      window.history.replaceState(null, '', 'peminjaman.html?tab=riwayat');
    }
    switchTab('riwayat');
  });

  // Baca Parameter URL saat halaman dimuat
  const urlParams = new URLSearchParams(window.location.search);
  const requestedTab = urlParams.get('tab');
  if (requestedTab === 'riwayat' || requestedTab === 'kosong' || urlParams.get('empty') === 'true') {
    switchTab('riwayat');
  } else {
    switchTab('status');
  }
});
