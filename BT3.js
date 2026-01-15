
let booksId = [];
let booksName = [];
let inventoryQuantity = [];
let soLoaiSach = parseInt(
    prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?")
);
for (let i = 0; i < soLoaiSach; i++) {
    let maSach;
    do {
        maSach = prompt("Nhập mã sách thứ " + (i + 1) + ":");
    } while (maSach === "");
    let tenSach;
    do {
        tenSach = prompt("Nhập tên sách của mã " + maSach + ":");
    } while (tenSach === "");
    let soLuong;
    do {
        soLuong = parseInt(
            prompt("Nhập số lượng tồn kho hiện tại của sách " + maSach + ":")
        );
    } while (isNaN(soLuong) || soLuong < 0);
    booksId.push(maSach);
    booksName.push(tenSach);
    inventoryQuantity.push(soLuong);
}
document.write("Tổng số loại sách đang kiểm tra: " + booksId.length + "<br><br>");
let demCanBoSung = 0;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] <= 5) {
        demCanBoSung++;
    }
}
document.write("Số sách cần ưu tiên bổ sung (≤ 5 bản): " + demCanBoSung + "<br><br>");
document.write("Danh sách mã sách đã hết hàng:<br>");
let coSachHet = false;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] === 0) {
        document.write("- " + booksId[i] + "<br>");
        coSachHet = true;
    }
}
if (!coSachHet) {
    document.write("Không có sách nào hết hàng<br>");
}
document.write("<br><b>Danh sách chi tiết các loại sách:</b><br>");
for (let i = 0; i < booksId.length; i++) {
    document.write(
        (i + 1) + ". " +
        "Mã sách: " + booksId[i] +
        " | Tên sách: " + booksName[i] +
        " | Tồn kho: " + inventoryQuantity[i] + " bản<br>"
    );
}
