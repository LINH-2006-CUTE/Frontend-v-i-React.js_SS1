let input = prompt("Nhập vào một số nguyên dương: ", (number) => {
    if (isNaN (number) || number <= 0) {
        console.log("Vui lòng nhập một số nguyên dương hợp lệ");
    } else {
        console.log(` ${number}`);
    }
});

let number = Number(input);

const checkNumber = (number) => {
    if ( number % 2 === 0) {
        console.log(`${number} là số chẵn`);
    } else {
        console.log(`${number} là số lẻ`);
    }
};
checkNumber(number);