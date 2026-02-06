let n = Number(prompt("Nhập số lượng phần tử n:"));

if (n < 0) {
    console.log("Số lượng phần tử không được nhỏ hơn 0");
} else if (n === 0) {
    console.log("[]");
    console.log("Không phải dãy số fibonacci");
} else {
    let arr = [];

    for (let i = 0; i < n; i++) {
        arr[i] = Number(prompt("Nhập phần tử thứ " + i + ":"));
    }

    console.log(arr);

    let isFibo = true;

    if (n < 3) {
        isFibo = false;
    } else {
        for (let i = 2; i < n; i++) {
            if (arr[i] !== arr[i - 1] + arr[i - 2]) {
                isFibo = false;
                break;
            }
        }
    }

    if (isFibo) {
        console.log("Là dãy số fibonacci");
    } else {
        console.log("Không phải dãy số fibonacci");
    }
}
