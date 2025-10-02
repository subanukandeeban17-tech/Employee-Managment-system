//Structure
function Employee(id,name,department,salary){
    this.id=id;
    this.name=name;
    this.department=department;
    this.salary=salary;
}
// Stores the data
const employeedb={};

//add data to the bd(object)
function addemployee(id,name,department,salary){
    const employee=new Employee(id,name,department,salary);
    employeedb[id]=employee;
    console.log("Employee with id " + id + " added");

}
function getemployee(id,name,department,salary){
    const employee=Object.values(employeedb);
    employee.forEach((employee) => {
        console.log(`Name:${employee.name}, Department:${employee.department},Salary:${employee.salary}`);   
    });
}

//view fn
function viewemployee(id){
    const employee=Object.entries(employeedb[id]);
    console.log(employee);
}
//update
function updateemployee(id,update){
    if(employeedb[id]){
    Object.assign(employeedb[id],update);
    console.log("\n")
    console.log("Updated!")
    console.log("After update:")
    }return "Employee not found"
}
//freeze
function freeze(id){
    if(employeedb[id]){
        Object.freeze(employeedb[id]) 
    }else{"Employee not found"} 
}
function seal(id){
    if(employeedb[id]){
        Object.seal(employeedb[id]) 
    }else{"Employee not found"} 
}


//List of employee
addemployee(1,"Subanu","Engineer",45000);
addemployee(2,"Kaaru","Engineer",55000);
addemployee(3,"Kandeeban","Engineer",80000);

//Display the list of employees
console.log("\n List of employees:");
getemployee();

//view employee with id:2
console.log("\n View employee:")
viewemployee(2);

//updated salary
updateemployee(2,{salary:60000});
getemployee();

//freeze
console.log("\n")
console.log("Details Freezed!")
freeze(1)
//try to change
employeedb[1].salary=60000;
console.log("After freezing:")
getemployee();

//sealed
console.log("\n")
console.log("Detailes sealed")
seal(3);
//Try to delete
employeedb[3].salary=100000
console.log("After sealing:")
console.log(getemployee(3))

