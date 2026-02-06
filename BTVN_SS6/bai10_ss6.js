let arr = [];

while (true) {
    let choice = prompt(
        "================== MENU ===================\n" +
        "1. Nhập số phần tử và giá trị các phần tử\n" +
        "2. In ra các phần tử đang quản lý\n" +
        "3. In phần tử chẵn, tính tổng và sắp xếp giảm dần\n" +
        "4. In giá trị lớn nhất, nhỏ nhất và vị trí\n" +
        "5. In các số nguyên tố và tính tổng\n" +
        "6. Nhập số và đếm số lần xuất hiện\n" +
        "7. Thêm phần tử vào vị trí chỉ định\n" +
        "8. Xóa phần tử theo giá trị\n" +
        "9. Sắp xếp mảng tăng hoặc giảm\n" +
        "0. Thoát\n" +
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
        let evenArr = arr.filter(x => x % 2 === 0);
        let sum = evenArr.reduce((a, b) => a + b, 0);
        evenArr.sort((a, b) => b - a);
        console.log("Số chẵn:", evenArr);
        console.log("Tổng số chẵn:", sum);
    }

    else if (choice === "4") {
        let max = Math.max(...arr);
        let min = Math.min(...arr);
        console.log("Giá trị lớn nhất:", max, "Vị trí:", arr.indexOf(max));
        console.log("Giá trị nhỏ nhất:", min, "Vị trí:", arr.indexOf(min));
    }

    else if (choice === "5") {
        function isPrime(n) {
            if (n < 2) return false;
            for (let i = 2; i <= Math.sqrt(n); i++) {
                if (n % i === 0) return false;
            }
            return true;
        }

        let primes = arr.filter(isPrime);
        let sum = primes.reduce((a, b) => a + b, 0);
        console.log("Số nguyên tố:", primes);
        console.log("Tổng số nguyên tố:", sum);
    }

    else if (choice === "6") {
        let x = parseInt(prompt("Nhập số cần đếm:"));
        let count = arr.filter(v => v === x).length;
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
        let value = parseInt(prompt("Nhập giá trị cần xóa:"));
        arr = arr.filter(v => v !== value);
        console.log("Mảng sau khi xóa:", arr);
    }

    else if (choice === "9") {
        let type = prompt("Nhập 't' để tăng dần, 'g' để giảm dần:");
        if (type === "t") arr.sort((a, b) => a - b);
        if (type === "g") arr.sort((a, b) => b - a);
        console.log("Mảng sau khi sắp xếp:", arr);
    }

    else if (choice === "0") {
        console.log("Thoát chương trình");
        break;
    }

    else {
        console.log("Lựa chọn không hợp lệ");
    }
}
