// =====================================
// VALIDATION
// =====================================

class Validation {

    // Hiển thị lỗi
    hienThiLoi(id, message) {
        document.getElementById(id).innerHTML = message;
    }

    // Xóa lỗi
    xoaLoi(id) {
        document.getElementById(id).innerHTML = "";
    }

    // =============================
    // KIỂM TRA RỖNG
    // =============================

    kiemTraRong(value, id, message) {

        if (value.trim() === "") {

            this.hienThiLoi(id, message);
            return false;

        }

        this.xoaLoi(id);
        return true;

    }

    // =============================
    // TÀI KHOẢN 4 - 6 KÝ TỰ
    // =============================

    kiemTraTaiKhoan(value, id) {

        const regex = /^.{4,6}$/;

        if (!regex.test(value.trim())) {

            this.hienThiLoi(
                id,
                "Tài khoản phải từ 4 đến 6 ký tự"
            );

            return false;

        }

        this.xoaLoi(id);
        return true;

    }

    // =============================
    // HỌ TÊN
    // =============================

    kiemTraTen(value, id) {

        const regex =
            /^[A-Za-zÀ-ỹ\s]+$/;

        if (!regex.test(value.trim())) {

            this.hienThiLoi(
                id,
                "Họ tên chỉ được chứa chữ"
            );

            return false;

        }

        this.xoaLoi(id);
        return true;

    }

    // =============================
    // EMAIL
    // =============================

    kiemTraEmail(value, id) {

        const regex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regex.test(value.trim())) {

            this.hienThiLoi(
                id,
                "Email không hợp lệ"
            );

            return false;

        }

        this.xoaLoi(id);
        return true;

    }

    // =============================
    // PASSWORD
    // 6-10 ký tự
    // Có số
    // Có in hoa
    // Có ký tự đặc biệt
    // =============================

    kiemTraMatKhau(value, id) {

        const regex =
            /^(?=.*\d)(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{6,10}$/;

        if (!regex.test(value)) {

            this.hienThiLoi(
                id,
                "Mật khẩu 6-10 ký tự, có số, chữ in hoa và ký tự đặc biệt"
            );

            return false;

        }

        this.xoaLoi(id);

        return true;

    }

    // =============================
    // NGÀY
    // mm/dd/yyyy
    // =============================

    kiemTraNgay(value, id) {

        const regex =
            /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/;

        if (!regex.test(value.trim())) {

            this.hienThiLoi(
                id,
                "Định dạng mm/dd/yyyy"
            );

            return false;

        }

        this.xoaLoi(id);

        return true;

    }

    // =============================
    // LƯƠNG
    // =============================

    kiemTraLuong(value, id) {

        const luong = Number(value);

        if (

            luong < 1000000 ||

            luong > 20000000 ||

            isNaN(luong)

        ) {

            this.hienThiLoi(
                id,
                "Lương từ 1.000.000 đến 20.000.000"
            );

            return false;

        }

        this.xoaLoi(id);

        return true;

    }

    // =============================
    // CHỨC VỤ
    // =============================

    kiemTraChucVu(value, id) {

        if (value === "") {

            this.hienThiLoi(
                id,
                "Vui lòng chọn chức vụ"
            );

            return false;

        }

        this.xoaLoi(id);

        return true;

    }

    // =============================
    // GIỜ LÀM
    // =============================

    kiemTraGioLam(value, id) {

        const gio = Number(value);

        if (

            gio < 80 ||

            gio > 200 ||

            isNaN(gio)

        ) {

            this.hienThiLoi(
                id,
                "Giờ làm từ 80 đến 200"
            );

            return false;

        }

        this.xoaLoi(id);

        return true;

    }

    // =============================
    // KIỂM TRA TRÙNG TÀI KHOẢN
    // =============================

    kiemTraTrungTaiKhoan(taiKhoan, danhSach, id) {

        const tonTai = danhSach.some(function (item) {

            return item.taiKhoan === taiKhoan;

        });

        if (tonTai) {

            this.hienThiLoi(
                id,
                "Tài khoản đã tồn tại"
            );

            return false;

        }

        this.xoaLoi(id);

        return true;

    }

}