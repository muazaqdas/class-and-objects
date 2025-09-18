// Task 4: Modern JavaScript Features (25 points)
// Complete these functions using destructuring and spread operator

function mergeStudents(array1, array2) {
    // Merge two student arrays, removing duplicates by name
    // Use spread operator and appropriate method to remove duplicates
    // TODO: Implement this function
}

function extractStudentInfo(student) {
    // Extract name, grade, and first subject using destructuring
    // Return object: { name, grade, firstSubject }
    // Use destructuring assignment
    // TODO: Implement this function
}

function updateStudentGrade(student, newGrade) {
    // Return new student object with updated grade (don't modify original)
    // Use spread operator
    // TODO: Implement this function
}

function createStudentLookup(students) {
    // Convert array of students to object with name as key
    // Use reduce() or Object.fromEntries()
    // TODO: Implement this function
}

function getTopStudents(students, count = 3) {
    // Get top N students by grade using modern JS features
    // Use destructuring, spread, and array methods
    // TODO: Implement this function
}

// Export for testing (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        mergeStudents,
        extractStudentInfo,
        updateStudentGrade,
        createStudentLookup,
        getTopStudents
    };
}