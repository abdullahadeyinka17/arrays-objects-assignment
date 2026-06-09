// ============================================================
//  QUESTION 1 — Create Student Objects
// ============================================================

const students = [
    { id: 1, name: "Alice Johnson",  age: 20, grades: [85, 92, 78] },
    { id: 2, name: "Brian Smith",    age: 22, grades: [55, 60, 48] },
    { id: 3, name: "Chloe Davis",    age: 21, grades: [95, 98, 100] },
    { id: 4, name: "Daniel Brown",   age: 23, grades: [40, 35, 50] },
    { id: 5, name: "Eva Martinez",   age: 20, grades: [70, 75, 68] },
];

console.log(students);


// ============================================================
//  QUESTION 2 — Calculate Averages
// ============================================================

function calculateAverage(grades) {
    const total = grades.reduce((sum, grade) => sum + grade, 0);
    return parseFloat((total / grades.length).toFixed(2));
}

const studentsWithAverage = students.map(student => ({
    ...student,
    average: calculateAverage(student.grades)
}));

console.log(studentsWithAverage);


// ============================================================
//  QUESTION 3 — Filter Passing Students
// ============================================================

function getPassingStudents(students) {
    return students.filter(student => student.average >= 60);
}

const passing = getPassingStudents(studentsWithAverage);

console.log(passing);


// ============================================================
//  QUESTION 4 — Functions & Callbacks
// ============================================================


function processStudents(students, callback) {
    return students.map(callback);
}


function addLetterGrade(student) {
    let letterGrade;

    if (student.average >= 90) {
        letterGrade = "A";
    } else if (student.average >= 80) {
        letterGrade = "B";
    } else if (student.average >= 70) {
        letterGrade = "C";
    } else if (student.average >= 60) {
        letterGrade = "D";
    } else {
        letterGrade = "F";
    }

    return {
        ...student, 
        letterGrade  
    };
}


function addStatus(student) {
    return {
        ...student, 
        status: student.average >= 60 ? "Pass" : "Fail"
    };
}


const studentsWithGrades = processStudents(studentsWithAverage, addLetterGrade);


console.log(studentsWithGrades);

const studentsWithStatus = processStudents(studentsWithAverage, addStatus);


console.log(studentsWithStatus);


// ============================================================
//  QUESTION 5 — Find Student by ID
// ============================================================


function findStudentById(students, id) {
    return students.find(student => student.id === id) || null;
}


const foundStudent = findStudentById(students, 3);
console.log("Looking for ID 3:", foundStudent);


const notFound = findStudentById(students, 99);
console.log("Looking for ID 99:", notFound);