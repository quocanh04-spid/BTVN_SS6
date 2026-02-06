let arr = [];

while (true) {
    let choice = prompt(
        "================== MENU ===================\n" +
        "1. Nhập số phần tử và giá trị các phần tử\n" +
        "2. In ra giá trị các phần tử đang quản lý\n" +
        "3. In ra các phần tử chẵn và tính tổng\n" +
        "4. In ra giá trị lớn nhất và nhỏ nhất\n" +
        "5. In ra các số nguyên tố và tính tổng\n" +
        "6. Nhập số và thống kê số lần xuất hiện\n" +
        "7. Thêm một phần tử vào vị trí chỉ định\n" +
        "8. Thoát\n" +
        "============================================"
    );

    if (choice === "1") {
        let n = parseInt(prompt("Nhập số phần tử:"));
        arr = [];
        for (let i = 0; i < n; i++) {
            arr.push(parseInt(prompt("Nhập phần tử thứ " + (i + 1) + ":")));
        }
    }

    else if (choice === "2") {
        console.log("Mảng hiện tại:", arr);
    }

    else if (choice === "3") {
        let sum = 0;
        let evenArr = [];
        for (let x of arr) {
            if (x % 2 === 0) {
                evenArr.push(x);
                sum += x;
            }
        }
        console.log("Các phần tử chẵn:", evenArr);
        console.log("Tổng các phần tử chẵn:", sum);
    }

    else if (choice === "4") {
        let max = arr[0];
        let min = arr[0];
        for (let x of arr) {
            if (x > max) max = x;
            if (x < min) min = x;
        }
        console.log("Giá trị lớn nhất:", max);
        console.log("Giá trị nhỏ nhất:", min);
    }

    else if (choice === "5") {
        function isPrime(n) {
            if (n < 2) return false;
            for (let i = 2; i <= Math.sqrt(n); i++) {
                if (n % i === 0) return false;
            }
            return true;
        }

        let sum = 0;
        let primes = [];
        for (let x of arr) {
            if (isPrime(x)) {
                primes.push(x);
                sum += x;
            }
        }
        console.log("Các số nguyên tố:", primes);
        console.log("Tổng số nguyên tố:", sum);
    }

    else if (choice === "6") {
        let x = parseInt(prompt("Nhập số cần thống kê:"));
        let count = 0;
        for (let v of arr) {
            if (v === x) count++;
        }
        console.log("Số lần xuất hiện của", x, "là:", count);
    }

    else if (choice === "7") {
        let value = parseInt(prompt("Nhập giá trị cần thêm:"));
        let index = parseInt(prompt("Nhập vị trí cần chèn:"));
        if (index >= 0 && index <= arr.length) {
            arr.splice(index, 0, value);
        }
        console.log("Mảng sau khi thêm:", arr);
    }

    else if (choice === "8") {
        console.log("Thoát chương trình");
        break;
    }

    else {
        console.log("Lựa chọn không hợp lệ");
    }
}
