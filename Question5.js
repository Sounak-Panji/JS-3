const employees = [
    { name: "Rajesh", salary: 45000 },
    { name: "Priya", salary: 55000 },
    { name: "Amit", salary: 40000 },
    { name: "Kavya", salary: 60000 }
];
employees.sort((a,b)=>b.salary-a.salary);
console.log(employees);
