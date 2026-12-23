const students = [
    {name: 'Ali' , marks: 85},
    {name: 'Saif' , marks: 65},
    {name: 'Umer' , marks: 35}
];
console.log(students.length);

function getstatus(marks){
    if(marks >= 50){
        return "Pass";
    }
    else{
        return "Fail";
    }
};

console.log(getstatus(85));

let total = 0;

for(const student of students) {
    console.log(student.name, getstatus(student.marks));
    total += student.marks;
    
}

const avg = total / students.length;
console.log("Average:" , avg.toFixed(2));