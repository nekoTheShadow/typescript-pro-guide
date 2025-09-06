function createUser(name: string, age: number): (message: string) => string {
     return (message: string) => `${name}(${age})「${message}」` 
}

const getMessage = createUser("neko_the_shadow", 33)
console.log(getMessage("TypeScript入門中"))