// Your implementation should pass these tests:
const manager = new StudentManager();

// Add students
manager.addStudent("John Doe", 85, ["Math", "Physics"]);
manager.addStudent("Jane Smith", 92, ["Chemistry", "Biology"]);

// Should return student object
console.log(manager.getStudent("John Doe"));

// Should return array of all students
console.log(manager.getAllStudents());


// Filter students by minimum grade
function filterByGrade(students, minGrade) {
    // Use filter() method
}

// Calculate average grade of all students
function calculateAverageGrade(students) {
    // Use reduce() method
}

// Get all unique subjects
function getAllSubjects(students) {
    // Use map() and spread operator
}

// Group students by grade range
function groupByGradeRange(students) {
    // Use reduce() to create grade ranges
}