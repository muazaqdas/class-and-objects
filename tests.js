// Test Suite for Automatic Grading
class AssignmentTester {
    constructor() {
        this.totalPoints = 0;
        this.maxPoints = 100;
        this.testResults = [];
    }

    test(description, testFunction, points) {
        try {
            const result = testFunction();
            if (result) {
                this.totalPoints += points;
                this.testResults.push(`✅ ${description} (${points} points)`);
            } else {
                this.testResults.push(`❌ ${description} (0 points)`);
            }
        } catch (error) {
            this.testResults.push(`❌ ${description} - Error: ${error.message} (0 points)`);
        }
    }

    runAllTests() {
        // Task 1 Tests
        this.test("StudentManager class exists", () => {
            return typeof StudentManager === 'function';
        }, 5);

        this.test("Can add and retrieve students", () => {
            const manager = new StudentManager();
            manager.addStudent("Test Student", 90, ["Math"]);
            const student = manager.getStudent("Test Student");
            return student && student.name === "Test Student";
        }, 10);

        this.test("getAllStudents returns array", () => {
            const manager = new StudentManager();
            manager.addStudent("Test", 85, ["Math"]);
            return Array.isArray(manager.getAllStudents());
        }, 10);

        // Task 2 Tests
        this.test("filterByGrade works correctly", () => {
            const students = [
                { name: "A", grade: 85 },
                { name: "B", grade: 95 }
            ];
            const filtered = filterByGrade(students, 90);
            return filtered.length === 1 && filtered[0].name === "B";
        }, 8);

        this.test("calculateAverageGrade works correctly", () => {
            const students = [
                { grade: 80 },
                { grade: 90 },
                { grade: 70 }
            ];
            return calculateAverageGrade(students) === 80;
        }, 8);

        this.test("getAllSubjects extracts unique subjects", () => {
            const students = [
                { subjects: ["Math", "Physics"] },
                { subjects: ["Math", "Chemistry"] }
            ];
            const subjects = getAllSubjects(students);
            return subjects.length === 3;
        }, 9);

        // Task 3 Tests
        this.test("ShoppingCart class exists", () => {
            return typeof ShoppingCart === 'function';
        }, 5);

        this.test("Can add items to cart", () => {
            const cart = new ShoppingCart();
            cart.addItem("Apple", 1.5, 3);
            return cart.items.length === 1;
        }, 10);

        this.test("calculateTotal works correctly", () => {
            const cart = new ShoppingCart();
            cart.addItem("Apple", 2, 3);
            return cart.calculateTotal() === 6;
        }, 10);

        // Task 4 Tests
        this.test("mergeStudents removes duplicates", () => {
            const arr1 = [{ name: "John" }];
            const arr2 = [{ name: "John" }, { name: "Jane" }];
            const merged = mergeStudents(arr1, arr2);
            return merged.length === 2;
        }, 8);

        this.test("extractStudentInfo uses destructuring", () => {
            const student = {
                name: "John",
                grade: 85,
                subjects: ["Math", "Physics"]
            };
            const info = extractStudentInfo(student);
            return info.name === "John" && info.firstSubject === "Math";
        }, 8);

        this.test("updateStudentGrade preserves original", () => {
            const original = { name: "John", grade: 85 };
            const updated = updateStudentGrade(original, 95);
            return original.grade === 85 && updated.grade === 95;
        }, 9);

        // Display results
        console.log("\n=== TEST RESULTS ===");
        this.testResults.forEach(result => console.log(result));
        console.log(`\nFinal Score: ${this.totalPoints}/${this.maxPoints} (${Math.round(this.totalPoints/this.maxPoints*100)}%)`);
        
        return {
            score: this.totalPoints,
            maxScore: this.maxPoints,
            percentage: Math.round(this.totalPoints/this.maxPoints*100),
            details: this.testResults
        };
    }
}

// Auto-run tests when file loads
const tester = new AssignmentTester();
tester.runAllTests();