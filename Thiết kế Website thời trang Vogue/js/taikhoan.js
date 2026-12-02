// 1. Hàm hiển thị tên lên thanh công cụ khi có user đang đăng nhập
function hienThiTenUser() {
    const userOnline = localStorage.getItem('userOnline');
    if (userOnline) {
        document.getElementById('navUsername').innerText = "Xin chào, " + userOnline;
    } else {
        document.getElementById('navUsername').innerText = "Chưa đăng nhập";
    }
}

// Tự động chạy hàm trên ngay khi vừa mở trang hoặc F5 trang web
window.addEventListener('DOMContentLoaded', hienThiTenUser);

// 2. Xử lý khi bấm nút Đăng ký
document.getElementById('btnRegister').addEventListener('click', () => {
    const tenNhap = document.getElementById('username').value.trim();
    const matKhauNhap = document.getElementById('password').value.trim();

    if (tenNhap === "" || matKhauNhap === "") {
        alert("Vui lòng điền đầy đủ Tên đăng nhập và Mật khẩu để đăng ký!");
        return;
    }

    // Lấy danh sách tài khoản cũ về (nếu có), nếu chưa có thì tạo mảng rỗng []
    let danhSachTaiKhoan = JSON.parse(localStorage.getItem('danhSachTaiKhoan')) || [];

    // Kiểm tra xem tên đăng nhập này đã bị trùng chưa
    const taiKhoanTonTai = danhSachTaiKhoan.find(tk => tk.username === tenNhap);
    if (taiKhoanTonTai) {
        alert("Tên đăng nhập này đã tồn tại! Vui lòng chọn tên khác.");
        return;
    }

    // Thêm tài khoản mới vào mảng
    danhSachTaiKhoan.push({ username: tenNhap, password: matKhauNhap });

    // Lưu lại mảng tài khoản mới vào LocalStorage
    localStorage.setItem('danhSachTaiKhoan', JSON.stringify(danhSachTaiKhoan));
    alert("Đăng ký tài khoản thành công! Bây giờ bạn có thể đăng nhập.");
});

// 3. Xử lý khi bấm nút Đăng nhập
document.getElementById('btnLogin').addEventListener('click', () => {
    const tenNhap = document.getElementById('username').value.trim();
    const matKhauNhap = document.getElementById('password').value.trim();

    if (tenNhap === "" || matKhauNhap === "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    // Lấy danh sách tài khoản đã đăng ký từ LocalStorage
    let danhSachTaiKhoan = JSON.parse(localStorage.getItem('danhSachTaiKhoan')) || [];

    // Kiểm tra xem có tài khoản nào khớp cả tên và mật khẩu không
    const tkHopLe = danhSachTaiKhoan.find(tk => tk.username === tenNhap && tk.password === matKhauNhap);

    if (tkHopLe) {
        // Lưu trạng thái đăng nhập của user hiện tại
        localStorage.setItem('userOnline', tenNhap);
        hienThiTenUser();
        alert("Đăng nhập thành công!");
    } else {
        alert("Sai tên đăng nhập hoặc mật khẩu! Vui lòng kiểm tra lại (hoặc đăng ký nếu chưa có tài khoản).");
    }
});

// 4. Xử lý khi bấm nút Đăng xuất
document.getElementById('btnLogout').addEventListener('click', () => {
    // Xóa trạng thái đăng nhập hiện tại
    localStorage.removeItem('userOnline');

    // Xóa chữ trong các ô nhập liệu
    document.getElementById('username').value = "";
    document.getElementById('password').value = "";

    // Cập nhật lại giao diện thanh điều hướng
    hienThiTenUser();
    alert("Đã đăng xuất tài khoản!");
});