let n = parseInt(prompt("Nhập số lượng phần tử n:"));

if (n < 0) {
    console.log("Số lượng phần tử không hợp lệ");
} else if (n === 0) {
    console.log("Mảng không có phần tử");
} else {
    let count = 0;

    for (let i = 0; i < n; i++) {
        let value = Number(prompt("Nhập phần tử thứ " + (i + 1)));

        // kiểm tra số nguyên âm
        if (Number.isInteger(value) && value < 0) {
            count++;
        }
    }

    console.log(count);
}
