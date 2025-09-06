type User = {
    name: string;
    age: number;
    premiumUser: boolean
}

const data: string = `
uhyo,26,1
John Smith,17,0
Mary Sue,14,1
`

const users: User[] = []
for (const line of data.trim().split("\n")) {
    const [name, age, premiumUser] = line.split(",")
    const user: User = {
        name: name,
        age: Number(age),
        premiumUser: premiumUser === "1"
    }
    users.push(user)
}

for (const user of users) {
    if (user.premiumUser) {
        console.log(`${user.name}(${user.age})はプレミアムユーザーです`)
    } else {
        console.log(`${user.name}(${user.age})はプレミアムユーザーではありません`)
    }
}