$(function () {
  // 1. Sidebar Toggle Responsif
  $('#btnToggleSidebar').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').addClass('show');
  });

  $('#btnCloseSidebar, .sidebar-backdrop').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').removeClass('show');
  });

  // 2. Tombol Konfirmasi Pengembalian
  $('#btnKonfirmasiPengembalian').on('click', function () {
    new bootstrap.Modal('#modalSuksesPengembalian').show();
  });
});
