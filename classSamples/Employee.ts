class Employee {
    empId: number;
    empName: string;
    dept: string = "IT"

    constructor(empId: number, empName: string){
        this.empId = empId;
        this.empName = empName;
    }
    display(){
        console.log(`Employee ID: ${this.empId}, Name: ${this.empName}, Department: ${this.dept}`)
    }
}

const emp1 = new Employee(101, "John Doe");
emp1.display()

const emp2 = new Employee(102, "John smith");
emp2.display()
