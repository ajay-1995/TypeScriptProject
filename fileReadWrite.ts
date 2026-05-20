import * as fd from 'fs';

function readFromFile() {
    try {

        fs.readFile('employee.json', 'utf-8', (err, data) => {
            if (err) {
                console.log(err)
            }
            else {
                console.log(data)
            }
        })
    } catch (error) {
        console.error('Error reading file:', error)
    }
}

readFromFile();

function writeToFile() {
    const data = JSON.stringify({
        employees: [
            {id: 10, name:"John Britto", position: "Test Lead",
                department: "Engineering"
            },
            {id: 11, name:"Smith Gary", position: "Sales Executive",
                department: "Product"}
            ]
        },null,2);

        FileSystem.writeFile('employees.json', data, 'utf8', (err) =>){
            if (err){
                console.log(err);
            
            } else {
                console.log('File has been written')
            }
        });
} 

writeToFile();