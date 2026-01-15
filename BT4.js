
let booksId = [];
let booksName = [];
let bookStatus = [];
let soSach = parseInt(
    prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?")
);
function doiTinhTrang(luaChon) {
    if (luaChon === 1) return "Hỏng nhẹ";
    if (luaChon === 2) return "Hỏng nặng";
    if (luaChon === 3) return "Cần sửa gấp";
    if (luaChon === 4) return "Đã sửa xong";
    if (luaChon === 5) return "Loại bỏ";
    return "";
}

// Nhập từng cuốn sách
for (let i = 0; i < soSach; i++) {

    let maSach;
    do {
        maSach = prompt("Nhập mã sách thứ " + (i + 1) + ":");
    } while (maSach === "");

    let tenSach;
    do {
        tenSach = prompt("Nhập tên sách của mã " + maSach + ":");
    } while (tenSach === "");

    let luaChon;
    do {
        luaChon = parseInt(
            prompt(
                "Chọn tình trạng ban đầu:\n" +
                "1. Hỏng nhẹ\n" +
                "2. Hỏng nặng\n" +
                "3. Cần sửa gấp"
            )
        );
    } while (luaChon < 1 || luaChon > 3);

    booksId.push(maSach);
    booksName.push(tenSach);
    bookStatus.push(doiTinhTrang(luaChon));
}
function inDanhSach() {
    document.write("<br><b>Danh sách hiện tại:</b><br>");
    if (booksId.length === 0) {
        document.write("Danh sách trống<br>");
        return;
    }
    for (let i = 0; i < booksId.length; i++) {
        document.write(
            (i + 1) + ". " +
            booksId[i] + " | " +
            booksName[i] + " | " +
            bookStatus[i] + "<br>"
        );
    }
}
inDanhSach();
let chon;
do {
    chon = parseInt(
        prompt(
            "Bạn muốn làm gì?\n" +
            "1. Sửa tình trạng sách\n" +
            "2. Loại bỏ (xóa) sách\n" +
            "0. Kết thúc và in báo cáo"
        )
    );
    if (chon === 1) {
        let maCanSua = prompt("Nhập mã sách cần sửa:");
        let viTri = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === maCanSua) {
                viTri = i;
                break;
            }
        }

        if (viTri === -1) {
            alert("Không tìm thấy mã sách!");
        } else {
            let luaChonMoi;
            do {
                luaChonMoi = parseInt(
                    prompt(
                        "Chọn tình trạng mới:\n" +
                        "1. Hỏng nhẹ\n" +
                        "2. Hỏng nặng\n" +
                        "3. Cần sửa gấp\n" +
                        "4. Đã sửa xong\n" +
                        "5. Loại bỏ"
                    )
                );
            } while (luaChonMoi < 1 || luaChonMoi > 5);

            bookStatus[viTri] = doiTinhTrang(luaChonMoi);
            alert("Đã cập nhật tình trạng!");
        }
        inDanhSach();
    }
    else if (chon === 2) {
        let maCanXoa = prompt("Nhập mã sách cần xóa:");
        let viTri = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === maCanXoa) {
                viTri = i;
                break;
            }
        }

        if (viTri === -1) {
            alert("Không tìm thấy mã sách!");
        } else {
            booksId.splice(viTri, 1);
            booksName.splice(viTri, 1);
            bookStatus.splice(viTri, 1);
            alert("Đã xóa sách khỏi danh sách!");
        }
        inDanhSach();
    }

} while (chon !== 0);
let demDaSuaXong = 0;
let demLoaiBo = 0;

for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") demDaSuaXong++;
    if (bookStatus[i] === "Loại bỏ") demLoaiBo++;
}
document.write("<br><b>BÁO CÁO CUỐI</b><br>");
document.write("Tổng số sách còn lại: " + booksId.length + "<br>");
document.write("Số sách đã sửa xong: " + demDaSuaXong + "<br>");
document.write("Số sách loại bỏ: " + demLoaiBo + "<br>");
document.write("<br><b>Danh sách sách còn lại:</b><br>");
inDanhSach();
