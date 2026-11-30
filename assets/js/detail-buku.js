$(function () {
  // Database data buku
  const books = {
    'laskar-pelangi': {
      title: 'Laskar Pelangi',
      author: 'Andrea Hirata',
      category: 'FIKSI · SASTRA INDONESIA',
      available: true,
      publisher: 'Bentang Pustaka',
      year: '2005',
      cover: 'assets/img/book-laskar-pelangi-large.png',
      synopsis: 'Di sebuah sekolah sederhana di Belitung, sepuluh anak bersama dua guru berjuang mempertahankan mimpi mereka. Melalui persahabatan Ikal, Lintang, dan kawan-kawannya, Andrea Hirata menghadirkan kisah hangat tentang pendidikan, keberanian, serta harapan yang tumbuh di tengah keterbatasan.'
    },
    'filosofi-teras': {
      title: 'Filosofi Teras',
      author: 'Henry Manampiring',
      category: 'NONFIKSI · PENGEMBANGAN DIRI',
      available: true,
      publisher: 'Penerbit Buku Kompas',
      year: '2018',
      cover: 'assets/img/book-filosofi-teras.png',
      synopsis: 'Buku pengantar filsafat Stoa yang dibuat khusus untuk generasi muda. Membantu mengatasi emosi negatif seperti kecemasan, rasa takut berlebih, dan overthinking dalam kehidupan sehari-hari.'
    },
    'laut-bercerita': {
      title: 'Laut Bercerita',
      author: 'Leila S. Chudori',
      category: 'FIKSI · NOVEL SEJARAH',
      available: false,
      publisher: 'KPG (Kepustakaan Populer Gramedia)',
      year: '2017',
      cover: 'assets/img/book-laut-bercerita.png',
      synopsis: 'Mengisahkan persahabatan, cinta, dan kehilangan keluarga para aktivis mahasiswa masa Orde Baru yang diculik dan dihilangkan secara paksa di lautan.'
    },
    'bumi-manusia': {
      title: 'Bumi Manusia',
      author: 'Pramoedya Ananta Toer',
      category: 'FIKSI · NOVEL SEJARAH',
      available: false,
      publisher: 'Hasta Mitra',
      year: '1980',
      cover: 'assets/img/book-bumi-manusia.png',
      synopsis: 'Minke, seorang pribumi cerdas yang bersekolah di HBS Surabaya, berjuang melawan penindasan kolonial Belanda serta diskriminasi hukum terhadap bangsa pribumi di awal abad ke-20.'
    },
    'atomic-habits': {
      title: 'Atomic Habits',
      author: 'James Clear',
      category: 'NONFIKSI · PENGEMBANGAN DIRI',
      available: true,
      publisher: 'Gramedia Pustaka Utama',
      year: '2018',
      cover: 'assets/img/book-atomic-habits.png',
      synopsis: 'Panduan praktis dan terbukti mengenai cara membentuk kebiasaan baik, menghilangkan kebiasaan buruk, serta menguasai perilaku kecil yang membawa perubahan besar dalam hidup.'
    },
    'sapiens': {
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      category: 'NONFIKSI · SEJARAH & SAINS',
      available: true,
      publisher: 'KPG',
      year: '2014',
      cover: 'assets/img/book-sapiens.png',
      synopsis: 'Menjelajahi sejarah umat manusia dari zaman batu hingga abad ke-21. Mengulas bagaimana Homo sapiens berhasil menguasai bumi melalui revolusi kognitif, pertanian, dan sains.'
    }
  };

  // Baca ID buku dari URL query string (default: laskar-pelangi)
  const urlParams = new URLSearchParams(window.location.search);
  const bookId = urlParams.get('id') || 'laskar-pelangi';
  const data = books[bookId] || books['laskar-pelangi'];

  // Tampilkan data ke halaman secara efisien
  $('#bookTitle, #breadcrumbTitle').text(data.title);
  $('#bookAuthor').text(data.author);
  $('#bookCategory').text(data.category);
  $('#bookPublisher').text(data.publisher);
  $('#bookYear').text(data.year);
  $('#bookSynopsis').text(data.synopsis);
  $('#bookCover').attr({ src: data.cover, alt: data.title });

  // Status ketersediaan
  $('#bookStatus')
    .attr('class', 'badge rounded-pill fw-normal ' + (data.available ? 'badge-available' : 'badge-borrowed'))
    .html(data.available ? '<i class="bi bi-record-circle-fill me-1" style="font-size:0.5rem;"></i> Tersedia' : '<i class="bi bi-journal-bookmark me-1" style="font-size:0.65rem;"></i> Dipinjam');
});
