const students = [
    { name: "Anu", marks: 85 },
    { name: "Priya", marks: 90 },
    { name: "Rahul", marks: 75 }
];

let total = 0;

students.forEach(student => {
    total += student.marks;
});

const average = total / students.length;

console.log("Average Marks:", average);