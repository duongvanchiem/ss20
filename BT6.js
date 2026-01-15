
let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];
let soBanDoc = parseInt(
    prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?")
);
for (let i = 0; i < soBanDoc; i++) {
    let maThe;
    let trung;
    do {
        trung = false;
        maThe = prompt("Nhập mã thẻ bạn đọc thứ " + (i + 1) + ":");

        if (maThe === "") {
            trung = true;
        } else {
            for (let j = 0; j < readerCardIds.length; j++) {
                if (readerCardIds[j] === maThe) {
                    trung = true;
                    alert("Mã thẻ đã tồn tại, vui lòng nhập mã khác!");
                    break;
                }
            }
        }
    } while (trung);
    let ten;
    do {
        ten = prompt("Nhập tên bạn đọc của mã " + maThe + ":");
    } while (ten === "");
    let maSachMuon;
    do {
        maSachMuon = prompt(
            "Nhập các mã sách đang mượn (cách nhau bằng dấu phẩy).\nVí dụ: JS001,PYT002,WEB003"
        );
    } while (maSachMuon === "");
    let ngayQuaHan;
    do {
        ngayQuaHan = parseInt(
            prompt("Nhập số ngày quá hạn của bạn đọc " + maThe + ":")
        );
    } while (isNaN(ngayQuaHan) || ngayQuaHan < 0);
    readerCardIds.push(maThe);
    readerNames.push(ten);
    borrowedBookCodes.push(maSachMuon);
    overdueDays.push(ngayQuaHan);
}
let demQuaHan10 = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        demQuaHan10++;
    }
}
document.write("a. Số bạn đọc quá hạn ≥ 10 ngày: " + demQuaHan10 + "<br><br>");
document.write("b. Mã thẻ bạn đọc mượn cả sách JS và PYT:<br>");
let coTimThay = false;
for (let i = 0; i < borrowedBookCodes.length; i++) {
    let chuoi = borrowedBookCodes[i].toUpperCase();
    if (chuoi.indexOf("JS") !== -1 && chuoi.indexOf("PYT") !== -1) {
        document.write("- " + readerCardIds[i] + "<br>");
        coTimThay = true;
    }
}
if (!coTimThay) {
    document.write("Không có bạn đọc nào thỏa điều kiện<br>");
}
let viTriMax = 0;
for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > overdueDays[viTriMax]) {
        viTriMax = i;
    }
}

document.write("<br>c. Bạn đọc quá hạn nhiều ngày nhất:<br>");
document.write(
    "Tên bạn đọc: " + readerNames[viTriMax] +
    " (" + overdueDays[viTriMax] + " ngày)<br><br>"
);
let demQuaHan7 = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) {
        demQuaHan7++;
    }
}
document.write("d. Cảnh báo:<br>");
if (demQuaHan7 === 0) {
    document.write("Tình hình trả sách hôm nay khá tốt!");
} else if (demQuaHan7 >= 1 && demQuaHan7 <= 4) {
    document.write("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    document.write("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
