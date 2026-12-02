document.addEventListener('DOMContentLoaded', function() {
    // 1. Tìm form đăng nhập dựa trên ID đã đặt ở file HTML
    const formDangNhap = document.getElementById('login-form');

    if (formDangNhap) {
        // 2. Lắng nghe sự kiện khi người dùng bấm nút ĐĂNG NHẬP (Submit Form)
        formDangNhap.addEventListener('submit', function(event) {
            // Ngăn chặn trình duyệt tải lại trang mặc định của form
            event.preventDefault();

            // 3. Lấy giá trị dữ liệu người dùng vừa nhập vào ô Input
            const taiKhoan = document.getElementById('input-username').value.trim();
            const matKhau = document.getElementById('input-password').value.trim();

            // 4. Kiểm tra điều kiện đăng nhập (Giả lập tài khoản chuẩn trường học)
            // Bạn có thể đổi 'admin' và '123456' thành tài khoản bạn muốn kiểm tra
            if (taiKhoan === '' || matKhau === '') {
                alert('Vui lòng điền đầy đủ tên đăng nhập và mật khẩu!');
            } else if (taiKhoan === 'admin' && matKhau === '123456') {
                
                // NẾU ĐÚNG: Lưu tên đăng nhập vào hệ thống trình duyệt (localStorage)
                localStorage.setItem('username', taiKhoan);
                
                alert('Đăng nhập thành công vào hệ thống Vogue!');
                
                // Tự động chuyển hướng người dùng quay trở về trang chủ index.html
                window.location.href = 'index.html';
                
            } else {
                // NẾU SAI: Báo lỗi để người dùng nhập lại
                alert('Tên đăng nhập hoặc mật khẩu không chính xác. (Thử lại với tài khoản: admin / mật khẩu: 123456)');
            }
        });
    }
});