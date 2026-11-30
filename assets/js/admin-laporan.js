$(function () {
  // 1. Sidebar Toggle Responsif
  $('#btnToggleSidebar').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').addClass('show');
  });

  $('#btnCloseSidebar, .sidebar-backdrop').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').removeClass('show');
  });

  // 2. Filter Pencarian & Status Laporan Sederhana
  function filterTable() {
    const q = $('#searchLaporan').val().toLowerCase().trim();
    const status = $('#filterStatusLaporan').val().toLowerCase();

    $('#tableLaporanBody tr').each(function () {
      const text = $(this).text().toLowerCase();
      const rowStatus = $(this).find('td:nth-child(8)').text().toLowerCase();

      const matchSearch = !q || text.includes(q);
      const matchStatus = status === 'semua' || rowStatus.includes(status);

      $(this).toggle(matchSearch && matchStatus);
    });
  }

  $('#searchLaporan').on('input', filterTable);
  $('#filterStatusLaporan').on('change', filterTable);
  $('#btnCariLaporan').on('click', filterTable);
});
