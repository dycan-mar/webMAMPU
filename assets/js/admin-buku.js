$(function () {
  // 1. Filter Pencarian & Kategori Statis (UI/UX Mockup)
  function filterTable() {
    const q = $('#searchBuku').val().toLowerCase().trim();
    const cat = $('#filterKategori').val().toLowerCase();

    $('#tableBukuBody tr').each(function () {
      const text = $(this).text().toLowerCase();
      const rowCat = $(this).find('td:nth-child(4)').text().toLowerCase();

      const matchSearch = !q || text.includes(q);
      const matchCat = cat === 'semua' || rowCat.includes(cat);

      $(this).toggle(matchSearch && matchCat);
    });
  }

  $('#searchBuku').on('input', filterTable);
  $('#filterKategori').on('change', filterTable);

  // 2. Pre-fill Modal Edit Buku dari Baris Tabel
  $(document).on('click', '.btn-edit', function () {
    const row = $(this).closest('tr');
    const id = row.find('td:nth-child(1)').text().trim();
    const title = row.find('td:nth-child(2) span').text().trim();
    const author = row.find('td:nth-child(3)').text().trim();
    const category = row.find('td:nth-child(4)').text().trim();
    const stock = row.find('td:nth-child(5)').text().trim();

    $('#editIdBuku').val(id);
    $('#editJudulBuku').val(title);
    $('#editPenulis').val(author);
    $('#editKategori').val(category);
    $('#editStok').val(stock);
  });

  // 3. Pre-fill Modal Hapus Buku
  $(document).on('click', '.btn-delete', function () {
    const row = $(this).closest('tr');
    const id = row.find('td:nth-child(1)').text().trim();
    const title = row.find('td:nth-child(2) span').text().trim();

    $('#deleteBookInfo').text(id + ' • ' + title);
  });

  // 4. Sidebar Toggle Responsif
  $('#btnToggleSidebar').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').addClass('show');
  });

  $('#btnCloseSidebar, .sidebar-backdrop').on('click', function () {
    $('.admin-sidebar, .sidebar-backdrop').removeClass('show');
  });
});
