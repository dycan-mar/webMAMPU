$(function () {
  // 1. Filter Pencarian & Status Akun Statis (UI/UX Mockup)
  function filterTable() {
    const q = $('#searchAnggota').val().toLowerCase().trim();
    const statusAkun = $('#filterStatusAkun').val().toLowerCase();

    $('#tableAnggotaBody tr').each(function () {
      const text = $(this).text().toLowerCase();
      const rowStatusAkun = $(this).find('td:nth-child(7)').text().toLowerCase();

      const matchSearch = !q || text.includes(q);
      const matchStatus = statusAkun === 'semua' || rowStatusAkun.includes(statusAkun);

      $(this).toggle(matchSearch && matchStatus);
    });
  }

  $('#searchAnggota').on('input', filterTable);
  $('#filterStatusAkun').on('change', filterTable);

  // 2. Pre-fill Modal Edit Anggota dari Baris Tabel
  $(document).on('click', '.btn-edit-member', function () {
    const row = $(this).closest('tr');
    const nim = row.find('td:nth-child(1)').text().trim();
    const nama = row.find('td:nth-child(2)').text().trim();
    const email = row.find('td:nth-child(3)').text().trim();
    const tgl = row.find('td:nth-child(4)').text().trim();
    const prodi = row.find('td:nth-child(5)').text().trim();
    const statusAnggota = row.find('td:nth-child(6)').text().trim();

    $('#editNim').val(nim);
    $('#editNama').val(nama);
    $('#editEmail').val(email);
    $('#editTanggal').val(tgl);
    $('#editProdi').val(prodi);
    $('#editStatusAnggota').val(statusAnggota.includes('Nonaktif') ? 'Nonaktif' : 'Aktif');
  });

  // 3. Pre-fill Modal Hapus Anggota
  $(document).on('click', '.btn-delete-member', function () {
    const row = $(this).closest('tr');
    const nim = row.find('td:nth-child(1)').text().trim();
    const nama = row.find('td:nth-child(2)').text().trim();

    $('#deleteMemberInfo').text(nim + ' • ' + nama);
  });

  // 4. Sidebar Toggle Responsif
  $('#btnToggleSidebar').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').addClass('show');
  });

  $('#btnCloseSidebar, .sidebar-backdrop').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').removeClass('show');
  });
});
