import { Employee } from "./Employee";
import { SalesEngg } from "./SalesEngg";
import { ProdEngg } from "./ProdEngg";

class EmployeeDetails {
    private employees: Employee[] = [];

    addEmployee(): void{
        let SalesEngg1 = new SalesEngg(101, "John Doe", "Sales");
        let ProdEngg1 = new ProdEngg(102, "Jane Smith", "Production");
        this.employees.push(SalesEngg1, ProdEngg1);
    }
    printAllEmployees(): void {
        this.employees.forEach(emp => {

            console.log('Employee Name....', emp.empName);
            if (emp instanceof SalesEngg){

                emp.displayEmpDetails();
                console.log('Salary of Sales Engineer with Incentive....', emp.calculateSalary(5000));
                        }
                        else if (emp instanceof ProdEngg){
                            emp.displayEmpDetails();
                            console.log('Salary with Allowances....', emp.calculateSalary(3000));
                        }
        });
    }
}