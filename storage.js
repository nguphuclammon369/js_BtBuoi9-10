// =====================================
// LOCAL STORAGE
// =====================================

const STORAGE_KEY = "DSNV";

// ==============================
// LƯU DANH SÁCH
// ==============================

function saveLocalStorage(employeeList) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(employeeList.arr)
    );

}

// ==============================
// LẤY DANH SÁCH
// ==============================

function getLocalStorage(employeeList) {

    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) return;

    const arr = JSON.parse(data);

    employeeList.arr = arr.map(function (item) {

        return new Employee(
            item.taiKhoan,
            item.hoTen,
            item.email,
            item.matKhau,
            item.ngayLam,
            item.luongCoBan,
            item.chucVu,
            item.gioLam
        );

    });

}