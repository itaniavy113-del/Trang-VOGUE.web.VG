document.addEventListener('DOMContentLoaded', function() {
    const formDangNhap = document.getElementById('login-form');

    if (formDangNhap) {
        formDangNhap.addEventListener('submit', function(event) {
            event.preventDefault();

            // 3. Lấy giá trị dữ liệu người dùng vừa nhập vào ô Input
            const taiKhoan = document.getElementById('input-username').value.trim();
            const matKhau = document.getElementById('input-password').value.trim();
            if (taiKhoan === '' || matKhau === '') {
                alert('Vui lòng điền đầy đủ tên đăng nhập và mật khẩu!');
            } else if (taiKhoan === 'admin' && matKhau === '123456') {
                localStorage.setItem('username', taiKhoan);
                
                alert('Đăng nhập thành công vào hệ thống Vogue!');
                window.location.href = 'index.html';
                
            } else {
                alert('Tên đăng nhập hoặc mật khẩu không chính xác. (Thử lại với tài khoản: admin / mật khẩu: 123456)');
            }
        });
    }
});