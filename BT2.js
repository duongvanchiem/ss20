
let sachTraMuon = [];
let soSach = parseInt(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?"));
for (let i = 0; i < soSach; i++) {
    let tenSach = prompt("Nhập tên cuốn sách bị trả muộn thứ " + (i + 1) + ":");
    sachTraMuon.push(tenSach);
}
console.log("Tổng số sách bị trả muộn: " + sachTraMuon.length);
document.write("Tổng số sách bị trả muộn: " + sachTraMuon.length + "<br>");
document.write("Danh sách sách bị trả muộn:<br>");
for (let i = 0; i < sachTraMuon.length; i++) {
    document.write((i + 1) + "- " + sachTraMuon[i] + "<br>");
}
let dem = 0;
for (let i = 0; i < sachTraMuon.length; i++) {
    if (sachTraMuon[i].length > 20) {
        dem++;
    }
}

document.write("Số lượng sách có tên dài hơn 20 ký tự: " + dem);
