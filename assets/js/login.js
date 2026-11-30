$(function () {
  // 1. Toggle Tampilkan / Sembunyikan Kata Sandi
  $('#btnTogglePassword').on('click', function () {
    const input = $('#loginPassword');
    const icon = $('#togglePasswordIcon');

    if (input.attr('type') === 'password') {
      input.attr('type', 'text');
      icon.removeClass('bi-eye-slash').addClass('bi-eye');
    } else {
      input.attr('type', 'password');
      icon.removeClass('bi-eye').addClass('bi-eye-slash');
    }
  });

  // 2. Submit Form Login
  $('#formLogin').on('submit', function (e) {
    e.preventDefault();
    const username = $('#loginUsername').val().trim();
    const password = $('#loginPassword').val().trim();

    // Skenario demo error: jika username atau password diisi 'salah', tampilkan pesan error sesuai screenshot
    if (username.toLowerCase() === 'salah' || password.toLowerCase() === 'salah') {
      $('#loginErrorMessage').css('display', 'flex');
      $('#wrapperUsername, #wrapperPassword').addClass('login-input-error');
      return;
    }

    if (username.toLowerCase().includes('admin')) {
      window.location.href = 'admin/index.html';
    } else {
      window.location.href = 'user/index.html';
    }
  });

  // Reset status error saat pengguna mengetik ulang
  $('#loginUsername, #loginPassword').on('input', function () {
    $('#loginErrorMessage').hide();
    $('#wrapperUsername, #wrapperPassword').removeClass('login-input-error');
  });
});
