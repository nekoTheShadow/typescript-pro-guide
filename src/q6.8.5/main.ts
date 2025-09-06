type Some<T> = {
    value: T
    type: "some"
}

type None = {
    type: "none"
}

type Option<T> = Some<T> | None


function mapOption<T, U>(obj: Option<T>, callback: (t: T) => U): Option<U> {
    switch (obj.type) {
        case "some":
            return {type: "some", value: callback(obj.value)}
        case "none":
            return {type: "none"}
    }
}

function doubleOption(obj: Option<number>) {
    return mapOption(obj, x => x * 2)
}

const four: Option<number> = {type: "some", value: 4}
const nothing: Option<number> = {type: "none"}
console.log(doubleOption(four))
console.log(doubleOption(nothing))