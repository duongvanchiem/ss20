let arr = [1, 22, 12, 8, 7, 9];
let result = arr.filter(num => num > 10);
if (result.length > 0) {
    console.log(result.join(" "));
} else {
    console.log("Không có số nào lớn hơn 10");
}
