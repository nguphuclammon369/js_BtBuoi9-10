// ======================================
// QUẢN LÝ DANH SÁCH NHÂN VIÊN
// ======================================

class EmployeeList {

    constructor() {

        this.arr = [];

    }

    // ======================
    // THÊM
    // ======================

    themNhanVien(nhanVien) {

        this.arr.push(nhanVien);

    }

    // ======================
    // TÌM VỊ TRÍ
    // ======================

    timViTri(taiKhoan) {

        return this.arr.findIndex(function (item) {

            return item.taiKhoan === taiKhoan;

        });

    }

    // ======================
    // XÓA
    // ======================

    xoaNhanVien(taiKhoan) {

        const index = this.timViTri(taiKhoan);

        if (index !== -1) {

            this.arr.splice(index, 1);

        }

    }

    // ======================
    // LẤY NHÂN VIÊN
    // ======================

    layNhanVien(taiKhoan) {

        return this.arr.find(function (item) {

            return item.taiKhoan === taiKhoan;

        });

    }

    // ======================
    // CẬP NHẬT
    // ======================

    capNhatNhanVien(nhanVien) {

        const index = this.timViTri(nhanVien.taiKhoan);

        if (index !== -1) {

            this.arr[index] = nhanVien;

        }

    }

    // ======================
    // TÌM THEO LOẠI
    // ======================

    timTheoLoai(keyword) {

        keyword = keyword.trim().toLowerCase();

        return this.arr.filter(function (item) {

            return item
                .xepLoai()
                .toLowerCase()
                .includes(keyword);

        });

    }

}