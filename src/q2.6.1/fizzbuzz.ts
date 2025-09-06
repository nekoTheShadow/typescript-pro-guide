for (let i = 0; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz")
    } else if (i % 3 === 0) {
        console.log("Fizz")
    } else if (i % 5 == 0) {
        console.log("Buzz")
    } else {
        console.log(i)
    }
}

let s = ""
for (let i = 0; i <= 100; i++) {
    if (i > 0) {
        s += " "
    }
    if (i % 3 === 0 && i % 5 === 0) {
        s += "FizzBuzz"
    } else if (i % 3 === 0) {
        s += "Fizz"
    } else if (i % 5 == 0) {
        s += "Buzz"
    } else {
        s += i
    }
}
console.log(s)

