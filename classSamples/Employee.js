var Employee = /** @class */ (function () {
    function Employee(empId, empName) {
        this.dept = "IT";
        this.empId = empId;
        this.empName = empName;
    }
    Employee.prototype.display = function () {
        console.log("Employee ID: ".concat(this.empId, ", Name: ").concat(this.empName, ", Department: ").concat(this.dept));
    };
    return Employee;
}());
var emp1 = new Employee(101, "John Doe");
emp1.display();
var emp2 = new Employee(102, "John smith");
emp2.display();
