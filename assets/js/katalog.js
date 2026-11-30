$(function () {
  let activeCategory = 'all';
  let activeAvailability = 'all';

  function applyFilters() {
    const query = $('#catalogSearch').val().toLowerCase().trim();
    let visibleCount = 0;

    $('.book-item-col').each(function () {
      const card = $(this);
      const title = card.find('.book-title').text().toLowerCase();
      const author = card.find('.book-author').text().toLowerCase();
      const category = card.data('category');
      const isAvailable = card.find('.badge-available').length > 0;

      const matchSearch = !query || title.includes(query) || author.includes(query);
      const matchCat = activeCategory === 'all' || category === activeCategory;
      const matchAvail =
        activeAvailability === 'all' ||
        (activeAvailability === 'tersedia' && isAvailable) ||
        (activeAvailability === 'dipinjam' && !isAvailable);

      if (matchSearch && matchCat && matchAvail) {
        card.show();
        visibleCount++;
      } else {
        card.hide();
      }
    });

    // Update status bar & tampilan kosong (empty state)
    if (query) {
      $('#catalogStatusTitle').text(`Hasil untuk "${$('#catalogSearch').val()}"`);
      $('#catalogStatusCount').text(`${visibleCount} buku ditemukan`);
      $('#clearSearchBtn').show();
    } else {
      $('#catalogStatusTitle').text(activeCategory === 'all' ? 'Semua buku' : $('.filter-category.active').text().trim().replace(/[0-9]/g, ''));
      $('#catalogStatusCount').text(`Menampilkan 1-${visibleCount} dari 7 buku`);
      $('#clearSearchBtn').hide();
    }

    if (visibleCount === 0) {
      $('#bookGridRow, #paginationRow').hide();
      $('#emptySearchKeyword').text(`"${$('#catalogSearch').val()}"`);
      $('#emptyStateBox').fadeIn(200);
    } else {
      $('#emptyStateBox').hide();
      $('#bookGridRow, #paginationRow').fadeIn(200);
    }
  }

  // Event Input Pencarian
  $('#catalogSearch').on('input', applyFilters);

  // Tombol Hapus Pencarian
  $('#clearSearchBtn, #resetSearchBtn').on('click', function () {
    $('#catalogSearch').val('');
    applyFilters();
  });

  // Filter Kategori
  $('.filter-category').on('click', function (e) {
    e.preventDefault();
    $('.filter-category').removeClass('active');
    $(this).addClass('active');
    activeCategory = $(this).data('category');
    applyFilters();
  });

  // Filter Ketersediaan
  $('input[name="availabilityFilter"]').on('change', function () {
    activeAvailability = $(this).val();
    applyFilters();
  });

  // Navigasi ke Detail Buku saat kartu diklik
  $('.book-card').on('click', function () {
    const id = $(this).data('id') || 'laskar-pelangi';
    window.location.href = 'detail-buku.html?id=' + id;
  });
});
