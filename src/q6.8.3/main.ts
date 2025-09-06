type Some<T> = {
    value: T
    type: "some"
}

type None = {
    type: "none"
}

type Option<T> = Some<T> | None

function isSome<T>(v: Option<T>): v is Some<T> {
    return v.type === "some"
}

function display(v: Option<number>): void {
    if (isSome(v)) {
        console.log(v.value)
    } else {
        console.log("v is none")
    }
}

const v1: Option<number> = {value: 1, type: "some"}
const v2: Option<number> = {type: "none"}
display(v1)
display(v2)
