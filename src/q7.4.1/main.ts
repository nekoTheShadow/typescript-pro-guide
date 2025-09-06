import {readFileSync} from 'fs'

const content = readFileSync("uhyo.txt")
let cur = 0
let cnt = 0
while (true) {
    const nxt = content.indexOf("uhyo", cur)
    if (nxt === -1) {
        break;
    }

    cnt++
    cur = nxt + 1
}
console.log(cnt)