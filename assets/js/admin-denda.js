$(function () {
  // 1. Sidebar Toggle Responsif
  $('#btnToggleSidebar').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').addClass('show');
  });

  $('#btnCloseSidebar, .sidebar-backdrop').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').removeClass('show');
  });

  // 2. Filter Pencarian & Status Denda
  function filterTable() {
    const q = $('#searchDenda').val().toLowerCase().trim();
    const status = $('#filterStatusDenda').val().toLowerCase();

    $('#tableDendaBody tr').each(function () {
      const text = $(this).text().toLowerCase();
      const rowStatus = $(this).find('td:nth-child(5)').text().toLowerCase();

      const matchSearch = !q || text.includes(q);
      const matchStatus = status === 'semua' || rowStatus.includes(status);

      $(this).toggle(matchSearch && matchStatus);
    });
  }

  $('#searchDenda').on('input', filterTable);
  $('#filterStatusDenda').on('change', filterTable);

  // 3. Pre-fill Modal Catat Pembayaran dari Baris Tabel
  $(document).on('click', '.btn-catat-pembayaran', function () {
    const btn = $(this);
    $('#modalAnggotaNama').text(btn.data('anggota'));
    $('#modalAnggotaId').text(btn.data('idanggota'));
    $('#modalBukuJudul').text(btn.data('buku'));
    $('#modalTrxId').text(btn.data('trx'));
    $('#modalTerlambat').text(btn.data('terlambat'));
    $('#modalTarif').text(btn.data('tarif'));
    $('#modalTotalDenda').text(btn.data('total'));
    $('#inputNominalBayar').val(btn.data('total'));
  });
});
