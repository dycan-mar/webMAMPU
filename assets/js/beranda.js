$(function () {
  // 1. Filter pencarian buku real-time
  $('#searchInput').on('input', function () {
    const q = $(this).val().toLowerCase();
    $('.book-card-col').each(function () {
      $(this).toggle($(this).text().toLowerCase().includes(q));
    });
  });

  $('#searchForm').on('submit', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: $('#rekomendasi-buku').offset().top - 20 }, 300);
  });

  // 2. Navigasi aktif
  $('.nav-link-custom').on('click', function (e) {
    $('.nav-link-custom').removeClass('active');
    $(this).addClass('active');
  });

  // 3. Smooth scroll tombol "Lihat semua koleksi"
  $('.link-all').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: $('#rekomendasi-buku').offset().top - 20 }, 300);
  });

  // 4. Masuk ke halaman detail buku saat kartu diklik
  $('.book-card').on('click', function () {
    const id = $(this).data('id') || 'laskar-pelangi';
    window.location.href = 'detail-buku.html?id=' + id;
  });
});
