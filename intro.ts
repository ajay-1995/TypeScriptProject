let msg = "Hello World";
console.log(msg);

//let, var, const
let age: number = 45
let empname: string = "John Doe"
let isMarried: boolean = true

console.log(age)
console.log(empname)
console.log(isMarried)


let employee = {
    id: 101,
    fisrtName: "Ajay"
}
console.log(employee.fisrtName)

let employee2:{
    id: number, firstName: string
}

employee2 = {
    id: 102,
    firstName: "Ajay"
}

console.log(employee2.firstName)

let employee2: {
    // id: any,
    id: number | string // union type
    firstName: string,

}

employee2 ={
    //id = 102'
    id: "102",

firstName: "Jane"
}

//
let employeeDesc: string = employee2.firstName + " works in the " + employee2.dept

let employeeDesc2: string =   {employee2.firstName} works in the 
console.log(employee2.firstName)
function greet(msg: string): void{
    console.log("Hello welcom....", msg)
}
}


let employeeDesc: employee2.firstName + ""

