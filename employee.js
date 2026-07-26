// ==============================
// ĐỐI TƯỢNG NHÂN VIÊN
// ==============================

class Employee {
    constructor(
        taiKhoan,
        hoTen,
        email,
        matKhau,
        ngayLam,
        luongCoBan,
        chucVu,
        gioLam
    ) {
        this.taiKhoan = taiKhoan;
        this.hoTen = hoTen;
        this.email = email;
        this.matKhau = matKhau;
        this.ngayLam = ngayLam;
        this.luongCoBan = Number(luongCoBan);
        this.chucVu = chucVu;
        this.gioLam = Number(gioLam);
    }

    // ======================
    // TÍNH TỔNG LƯƠNG
    // ======================

    tinhTongLuong() {

        switch (this.chucVu) {

            case "Giám đốc":
                return this.luongCoBan * 3;

            case "Trưởng Phòng":
                return this.luongCoBan * 2;

            case "Nhân Viên":
                return this.luongCoBan;

            default:
                return 0;
        }

    }

    // ======================
    // XẾP LOẠI
    // ======================

    xepLoai() {

        if (this.gioLam >= 192) {
            return "Xuất sắc";
        }

        if (this.gioLam >= 176) {
            return "Giỏi";
        }

        if (this.gioLam >= 160) {
            return "Khá";
        }

        return "Trung bình";

    }

}