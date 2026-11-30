$(function () {
  // 1. Sidebar Navigasi Antar Halaman
  $('.admin-nav-link').on('click', function (e) {
    const href = $(this).attr('href');
    if (href === '#' || !href) {
      e.preventDefault();
      $('.admin-nav-link').removeClass('active');
      $(this).addClass('active');
    }
  });

  // 2. Sidebar Toggle Responsif (Mobile / Tablet)
  $('#btnToggleSidebar').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').addClass('show');
  });

  $('#btnCloseSidebar, .sidebar-backdrop').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').removeClass('show');
  });

  // 3. Hover Tooltip pada Grafik Batang
  $('.bar-pinjam, .bar-kembali').on('mouseenter', function () {
    const val = $(this).data('val');
    const label = $(this).hasClass('bar-pinjam') ? 'Peminjaman' : 'Pengembalian';
    $(this).attr('title', `${label}: ${val} buku`);
  });
});
