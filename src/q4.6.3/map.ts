function map1(array: number[], callback: (v: number) => number): number[] {
    const newArray = []
    for (const v of array) {
        newArray.push(callback(v))
    }
    return newArray
}

function map2<S, T>(array: S[], callback: (v: S) => T): T[] {
    const newArray = []
    for (const v of array) {
        newArray.push(callback(v))
    }
    return newArray    
}

const data = [1, 1, 2, 3, 5, 8, 13]
console.log(map1(data, x => x * 10))
console.log(map2(data, x => x * 10))