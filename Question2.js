const originalPrices = [100, 250, 500, 750, 1000];
const gstPrice = originalPrices.map((num)=>{
    return num+(0.18*num);  // as we are using curly braces we have to use return keyword
});
console.log(gstPrice);



// Question 3
// const students = [
//     { name: "Raj", marks: 85 },
//     { name: "Sita", marks: 92 },
//     { name: "Vikram", marks: 78 },
//     { name: "Meera", marks: 88 }
// ];
// const topStudents = students.filter(student => {
//     return student.marks > 80;
// });
// console.log(topStudents);
