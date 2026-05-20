let numbers: number[] = [1,2,3,4,5,]

console.log(numbers)

numbers.push(6)
console.log(numbers[0])
console.log(numbers.length)

let poppedElem = numbers.pop()
console.log(poppedElem)
console.log(numbers.length)

let names = ["John", "Jane", "Doe"]
console.log(names)

let empIds: (number | string)[] = [101, 102, "103"]

console.log(empIds)


let empList: [number, string][]= [[101, "John"], [102, "Jane"], [103, "Doe"]]
console.log("Details of Emp 2: " + empList[1])