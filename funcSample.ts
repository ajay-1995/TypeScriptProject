function display(msg: string){
    console.log("Hello Welcome" + msg)
}

display("John Doe")
display("Peter")

function add(a: number, b: number): number{
    return a + b
}

console.log("The sum of a and b is: " + add(10,20))

let mul = function (a: number, b: number){
    if (a > 0 && b > 0)
        return a * b 
}

console.log("The multiplication of a and b is: " + mul(10,20))


let div = (a: number, b: number) => {
    if (a > 0 && b > 0)
        return a / b
}

console.log("The division of a and b is: " + div(10,20))


//Optional Parameter
function addAll(a: number, b: number, c?: number): number{
    if (c == undefined)
        return a + b
    else 
        return a + b + c
}

console.log("The sum of a,b, and c is: " + addAll(10,20,30))
console.log("The multiplication of a and b is: " + addAll(10, 20))

//Default Parameter
function addThreeNums(a: number, b: number, c: number = 0): number {
    return a + b + c
}

console.log("The sum of a, b and c is: " + addThreeNums(10,20,30))
console.log("The sum of a, b and c is: " + addThreeNums(10,20))

//Rest Parameter
function addAllStrings(...strs: string[]): string{
    return strs.join(" - ")
}

console.log("The Concatenated string is: " + addAllStrings("Hello", "World", "Welcome", "to", "TypeScript"))

//create a function that accepts a callback

function executeCallback(callback: (msg: string) => void) {
    console.log("Executing callback function...")

    callback("This is a callback message")
}

//callback function
function printMessage(message: string) {
    console.log("Callback Message:" + message)
}

executeCallback(printMessage)