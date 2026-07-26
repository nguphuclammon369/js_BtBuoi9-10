// ======================================
// KHỞI TẠO
// ======================================

const employeeList = new EmployeeList();
const validation = new Validation();

// Đọc dữ liệu từ LocalStorage
getLocalStorage(employeeList);

// Hiển thị dữ liệu khi mở trang
renderEmployee(employeeList.arr);

// ======================================
// HIỂN THỊ DANH SÁCH
// ======================================

function renderEmployee(arr) {

    let html = "";

    arr.forEach(function (nv) {

        let badge = "";

        switch (nv.xepLoai()) {

            case "Xuất sắc":
                badge = `<span class="badge bg-success">${nv.xepLoai()}</span>`;
                break;

            case "Giỏi":
                badge = `<span class="badge bg-primary">${nv.xepLoai()}</span>`;
                break;

            case "Khá":
                badge = `<span class="badge bg-warning text-dark">${nv.xepLoai()}</span>`;
                break;

            default:
                badge = `<span class="badge bg-secondary">${nv.xepLoai()}</span>`;
        }

        html += `
        <tr>

            <td>${nv.taiKhoan}</td>

            <td>${nv.hoTen}</td>

            <td>${nv.email}</td>

            <td>${nv.ngayLam}</td>

            <td>${nv.chucVu}</td>

            <td>${nv.tinhTongLuong().toLocaleString("vi-VN")} đ</td>

            <td>${badge}</td>

            <td>

                <button
                    class="btn btn-warning btn-sm me-2"
                    onclick="editEmployee('${nv.taiKhoan}')">

                    <i class="fa fa-pen"></i>

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteEmployee('${nv.taiKhoan}')">

                    <i class="fa fa-trash"></i>

                </button>

            </td>

        </tr>
        `;

    });

    document.getElementById("tableDanhSach").innerHTML = html;

}

// ======================================
// RESET FORM
// ======================================

function resetForm() {

    document.getElementById("tknv").value = "";

    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("password").value = "";

    document.getElementById("datepicker").value = "";

    document.getElementById("luongCB").value = "";

    document.getElementById("chucvu").value = "";

    document.getElementById("gioLam").value = "";

    document.getElementById("tknv").disabled = false;

}

// ======================================
// NÚT THÊM
// ======================================

document
    .getElementById("btnThem")
    .onclick = function () {

    resetForm();

    document.getElementById("btnThemNV").style.display = "inline-block";

    document.getElementById("btnCapNhat").style.display = "none";

};

// ======================================
// LẤY DỮ LIỆU FORM
// ======================================

function getFormData() {

    return new Employee(

        document.getElementById("tknv").value,

        document.getElementById("name").value,

        document.getElementById("email").value,

        document.getElementById("password").value,

        document.getElementById("datepicker").value,

        document.getElementById("luongCB").value,

        document.getElementById("chucvu").value,

        document.getElementById("gioLam").value

    );

}

// ======================================
// THÊM NHÂN VIÊN
// ======================================

document.getElementById("btnThemNV").onclick = function () {

    const nv = getFormData();

    let isValid = true;

    // Tài khoản
    isValid &=
        validation.kiemTraRong(
            nv.taiKhoan,
            "tbTKNV",
            "Không được để trống"
        );

    if (isValid) {
        isValid &=
            validation.kiemTraTaiKhoan(
                nv.taiKhoan,
                "tbTKNV"
            );

        isValid &=
            validation.kiemTraTrungTaiKhoan(
                nv.taiKhoan,
                employeeList.arr,
                "tbTKNV"
            );
    }

    // Họ tên
    isValid &=
        validation.kiemTraRong(
            nv.hoTen,
            "tbTen",
            "Không được để trống"
        );

    if (isValid) {
        isValid &=
            validation.kiemTraTen(
                nv.hoTen,
                "tbTen"
            );
    }

    // Email
    isValid &=
        validation.kiemTraRong(
            nv.email,
            "tbEmail",
            "Không được để trống"
        );

    if (isValid) {
        isValid &=
            validation.kiemTraEmail(
                nv.email,
                "tbEmail"
            );
    }

    // Password
    isValid &=
        validation.kiemTraRong(
            nv.matKhau,
            "tbMatKhau",
            "Không được để trống"
        );

    if (isValid) {
        isValid &=
            validation.kiemTraMatKhau(
                nv.matKhau,
                "tbMatKhau"
            );
    }

    // Ngày làm
    isValid &=
        validation.kiemTraRong(
            nv.ngayLam,
            "tbNgay",
            "Không được để trống"
        );

    if (isValid) {
        isValid &=
            validation.kiemTraNgay(
                nv.ngayLam,
                "tbNgay"
            );
    }

    // Lương
    isValid &=
        validation.kiemTraRong(
            String(nv.luongCoBan),
            "tbLuongCB",
            "Không được để trống"
        );

    if (isValid) {
        isValid &=
            validation.kiemTraLuong(
                nv.luongCoBan,
                "tbLuongCB"
            );
    }

    // Chức vụ
    isValid &=
        validation.kiemTraChucVu(
            nv.chucVu,
            "tbChucVu"
        );

    // Giờ làm
    isValid &=
        validation.kiemTraRong(
            String(nv.gioLam),
            "tbGiolam",
            "Không được để trống"
        );

    if (isValid) {
        isValid &=
            validation.kiemTraGioLam(
                nv.gioLam,
                "tbGiolam"
            );
    }

    // Nếu dữ liệu không hợp lệ
    if (!isValid) {
        return;
    }

    // Thêm nhân viên
    employeeList.themNhanVien(nv);

    // Hiển thị
    renderEmployee(employeeList.arr);

    // Lưu LocalStorage
    saveLocalStorage(employeeList);

    // Reset form
    resetForm();

    // Đóng Modal
    bootstrap.Modal
        .getInstance(document.getElementById("employeeModal"))
        .hide();

};

// ======================================
// SỬA NHÂN VIÊN
// ======================================

function editEmployee(taiKhoan) {

    const nv = employeeList.layNhanVien(taiKhoan);

    if (!nv) return;

    document.getElementById("tknv").value = nv.taiKhoan;
    document.getElementById("name").value = nv.hoTen;
    document.getElementById("email").value = nv.email;
    document.getElementById("password").value = nv.matKhau;
    document.getElementById("datepicker").value = nv.ngayLam;
    document.getElementById("luongCB").value = nv.luongCoBan;
    document.getElementById("chucvu").value = nv.chucVu;
    document.getElementById("gioLam").value = nv.gioLam;

    // Không cho sửa tài khoản
    document.getElementById("tknv").disabled = true;

    // Hiển thị nút cập nhật
    document.getElementById("btnThemNV").style.display = "none";
    document.getElementById("btnCapNhat").style.display = "inline-block";

    // Mở modal
    const modal = new bootstrap.Modal(document.getElementById("employeeModal"));
    modal.show();
}

// ======================================
// CẬP NHẬT NHÂN VIÊN
// ======================================

document.getElementById("btnCapNhat").onclick = function () {

    const nv = getFormData();

    let isValid = true;

    isValid &= validation.kiemTraRong(nv.hoTen, "tbTen", "Không được để trống");
    if (isValid) {
        isValid &= validation.kiemTraTen(nv.hoTen, "tbTen");
    }

    isValid &= validation.kiemTraRong(nv.email, "tbEmail", "Không được để trống");
    if (isValid) {
        isValid &= validation.kiemTraEmail(nv.email, "tbEmail");
    }

    isValid &= validation.kiemTraRong(nv.matKhau, "tbMatKhau", "Không được để trống");
    if (isValid) {
        isValid &= validation.kiemTraMatKhau(nv.matKhau, "tbMatKhau");
    }

    isValid &= validation.kiemTraRong(nv.ngayLam, "tbNgay", "Không được để trống");
    if (isValid) {
        isValid &= validation.kiemTraNgay(nv.ngayLam, "tbNgay");
    }

    isValid &= validation.kiemTraLuong(nv.luongCoBan, "tbLuongCB");
    isValid &= validation.kiemTraChucVu(nv.chucVu, "tbChucVu");
    isValid &= validation.kiemTraGioLam(nv.gioLam, "tbGiolam");

    if (!isValid) return;

    employeeList.capNhatNhanVien(nv);

    renderEmployee(employeeList.arr);

    saveLocalStorage(employeeList);

    bootstrap.Modal
        .getInstance(document.getElementById("employeeModal"))
        .hide();

};

// ======================================
// XÓA NHÂN VIÊN
// ======================================

function deleteEmployee(taiKhoan) {

    if (!confirm("Bạn có chắc muốn xóa nhân viên này?")) {
        return;
    }

    employeeList.xoaNhanVien(taiKhoan);

    renderEmployee(employeeList.arr);

    saveLocalStorage(employeeList);

}

// ======================================
// TÌM KIẾM
// ======================================

document.getElementById("searchName")
.addEventListener("keyup", function () {

    const keyword = this.value;

    if (keyword.trim() === "") {

        renderEmployee(employeeList.arr);

        return;
    }

    const result = employeeList.timTheoLoai(keyword);

    renderEmployee(result);

});

// ======================================
// HIỂN THỊ KHI LOAD TRANG
// ======================================

renderEmployee(employeeList.arr);

