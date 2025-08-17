// Exercise:
// 1. Import displayStudentInfoSimulation from 'export.js'.
// 2. Create a student object with properties 'name', 'age', 'gender', and 'grade'.
// 3. Use destructuring to extract the properties from the data returned by the function.
// 4. Use template literals to print the student's information to the console.
import{displayStudentInfoSimulation} from ' ./export.js';
const StudentInfo =  {
    name : 'Theb',
    age : 17,
    gender : 'Male',
    grade: 'B'
}
const { first,second,third,four}  = displayStudentInfoSimulation;
console.log(`student name: ${name}: age: ${age}years old : gender: ${gender} : get grade: ${grade} `
)