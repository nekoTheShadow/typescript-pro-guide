function getFizzBuzzString(x: number): string {
    if (x % 3 === 0 && x % 5 === 0) {
        return "FizzBuzz"
    } else if (x % 3 === 0) {
        return "Fizz"
    } else if (x % 5 == 0) {
        return "Buzz"
    } else {
        return String(x)
    }
}

function sequence(start: number, end: number): number[] {
    const numbers = [];
    for (let i = start; i <= end; i++) {
        numbers.push(i)
    }
    return numbers
}


for (let i = 0; i <= 100; i++) {
    const message = getFizzBuzzString(i)
    console.log(message)
}

for (const i of sequence(1, 100)) {    
    const message = getFizzBuzzString(i)
    console.log(message)
}