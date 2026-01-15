
let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];
let soSach = parseInt(
    prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?")
);
for (let i = 0; i < soSach; i++) {
    let maSach;
    let trung;
    do {
        trung = false;
        maSach = prompt("Nhập mã sách thứ " + (i + 1) + ":");

        if (maSach === "") {
            trung = true;
        } else {
            for (let j = 0; j < booksId.length; j++) {
                if (booksId[j] === maSach) {
                    trung = true;
                    alert("Mã sách đã tồn tại, vui lòng nhập mã khác!");
                    break;
                }
            }
        }
    } while (trung);
    let tenSach;
    do {
        tenSach = prompt("Nhập tên sách của mã " + maSach + ":");
    } while (tenSach === "");
    let theLoai;
    do {
        theLoai = prompt(
            "Nhập các thể loại (cách nhau bằng dấu phẩy).\nVí dụ: Lập trình,JavaScript,Web"
        );
    } while (theLoai === "");
    let soLuong;
    do {
        soLuong = parseInt(prompt("Nhập số lượng tồn kho của sách " + maSach + ":"));
    } while (isNaN(soLuong) || soLuong < 0);
    booksId.push(maSach);
    booksName.push(tenSach);
    booksCategory.push(theLoai);
    inventoryQuantity.push(soLuong);
}
let demLapTrinh = 0;
for (let i = 0; i < booksCategory.length; i++) {
    let chuoi = booksCategory[i].toLowerCase();
    if (chuoi.indexOf("lập trình") !== -1) {
        demLapTrinh++;
    }
}
document.write("a. Tổng số sách thuộc thể loại 'Lập trình': " + demLapTrinh + "<br><br>");
document.write("b. Mã sách thuộc cả hai thể loại JavaScript và Web:<br>");
let timThay = false;
for (let i = 0; i < booksCategory.length; i++) {
    let chuoi = booksCategory[i].toLowerCase();
    if (chuoi.indexOf("javascript") !== -1 && chuoi.indexOf("web") !== -1) {
        document.write("- " + booksId[i] + "<br>");
        timThay = true;
    }
}
if (!timThay) {
    document.write("Không có sách nào thỏa điều kiện<br>");
}
let viTriMin = 0;
for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[viTriMin]) {
        viTriMin = i;
    }
}

document.write("<br>c. Sách có số lượng tồn kho thấp nhất:<br>");
document.write(
    "Mã sách: " + booksId[viTriMin] + "<br>" +
    "Tên sách: " + booksName[viTriMin] + "<br>" +
    "Thể loại: " + booksCategory[viTriMin] + "<br>" +
    "Tồn kho: " + inventoryQuantity[viTriMin] + " bản<br>"
);
