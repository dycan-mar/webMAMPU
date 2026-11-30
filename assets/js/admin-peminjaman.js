$(function () {
  // 1. Sidebar Toggle Responsif
  $('#btnToggleSidebar').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').addClass('show');
  });

  $('#btnCloseSidebar, .sidebar-backdrop').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').removeClass('show');
  });

  // 2. Tombol Simpan Transaksi Peminjaman
  $('#btnSimpanTransaksi').on('click', function () {
    new bootstrap.Modal('#modalSuksesPeminjaman').show();
  });
});
