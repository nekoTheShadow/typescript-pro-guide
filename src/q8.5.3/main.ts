import { readFile } from "fs/promises";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const sleep = (duration: number) => {
    return new Promise<void>((resolve) => {
        setTimeout(resolve, duration)
    })
}

const errorAfter1ms = async () => {
    await sleep(1)
    throw new Error("timeout")
}

const currentDir = dirname(fileURLToPath(import.meta.url))
const targetFile = "../../uhyo.txt"
const absolutePath = join(currentDir, targetFile)

const content = await Promise.race([
    readFile(absolutePath, {encoding: "utf-8"}),
    errorAfter1ms()
])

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