// Task 2: Data Processing Functions (25 points)
// Implement these functions using appropriate array methods

function filterByGrade(students, minGrade) {
    // Filter students with grade >= minGrade
    // Use the filter() method
    // TODO: Implement this function
}

function calculateAverageGrade(students) {
    // Calculate average grade of all students
    // Use the reduce() method
    // TODO: Implement this function
}

function getAllSubjects(students) {
    // Get array of all unique subjects from all students
    // Use map() and spread operator
    // TODO: Implement this function
}

function groupByGradeRange(students) {
    // Group students by grade ranges: A (90+), B (80-89), C (70-79), etc.
    // Return object with grade ranges as keys
    // Use reduce() method
    // TODO: Implement this function
}

function sortStudentsByGrade(students, ascending = true) {
    // Sort students by grade (ascending or descending)
    // Use sort() method
    // TODO: Implement this function
}

// Export for testing (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        filterByGrade,
        calculateAverageGrade,
        getAllSubjects,
        groupByGradeRange,
        sortStudentsByGrade
    };
}