const myNumber: number = 42;
console.log(myNumber);




// Odd even program ----

// function checkEvenOdd(num: number): string {
//     if (num % 2 === 0) {
//         return `${num} is an even number.`;
//     } else {
//         return `${num} is an odd number.`;
//     }

// }

const isEven = (n1: number): boolean => {
    return (n1 % 2 === 0);
};

if (isEven(myNumber)){
    console.log(`The ${myNumber} is even`);
}else{
    console.log(`The ${myNumber} is ODD`);
}