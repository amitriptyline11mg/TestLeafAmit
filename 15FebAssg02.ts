function factorial(n: number): number {
    if (n < 0) {
        throw new Error("Factorial is not defined for negative numbers");
    }

    let result = 1;

    for (let i = 2; i <= n; i++) {
        result = result * i;
    }

    return result;
}


// Positive number calls
console.log(factorial(5)); // 120
console.log(factorial(3)); // 6
console.log(factorial(0)); // 1

// error
console.log(factorial(-2)); // Error("Factorial is not defined for negative numbers");