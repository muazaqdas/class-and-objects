// Automated Test Suite
// This file tests all your implementations

// Import modules (if in Node.js environment)
let StudentManager, dataProcessing, ShoppingCart, modernJs;

try {
    if (typeof require !== 'undefined') {
        StudentManager = require('./student-manager.js');
        dataProcessing = require('./data-processing.js');
        ShoppingCart = require('./shopping-cart.js');
        modernJs = require('./modern-js.js');
    }
} catch (e) {
    console.log('Running in browser environment');
}

class TestRunner {
    constructor() {
        this.passed = 0;
        this.total = 0;
        this.details = [];
    }

    test(name, fn, points) {
        this.total += points;
        try {
            const result = fn();
            if (result) {
                this.passed += points;
                this.details.push(`✅ ${name} (+${points} points)`);
                return true;
            } else {
                this.details.push(`❌ ${name} (0 points)`);
                return false;
            }
        } catch (error) {
            this.details.push(`❌ ${name} - Error: ${error.message} (0 points)`);
            return false;
        }
    }

    runAllTests() {
        console.log('🚀 Running JavaScript Data Structures Tests...\n');

        // Test Task 1: Student Management System
        console.log('📚 Testing Student Management System...');
        
        this.test('StudentManager class exists', () => {
            return typeof StudentManager === 'function';
        }, 3);

        this.test('Can create StudentManager instance', () => {
            const manager = new StudentManager();
            return manager instanceof StudentManager;
        }, 2);

        this.test('Can add student', () => {
            const manager = new StudentManager();
            manager.addStudent("John Doe", 85, ["Math", "Physics"]);
            const student = manager.getStudent("John Doe");
            return student && student.name === "John Doe" && student.grade === 85;
        }, 8);

        this.test('Can get all students', () => {
            const manager = new StudentManager();
            manager.addStudent("John", 85, ["Math"]);
            manager.addStudent("Jane", 92, ["Science"]);
            const students = manager.getAllStudents();
            return Array.isArray(students) && students.length === 2;
        }, 7);

        this.test('Can remove student', () => {
            const manager = new StudentManager();
            manager.addStudent("John", 85, ["Math"]);
            manager.removeStudent("John");
            return manager.getStudent("John") === null || manager.getStudent("John") === undefined;
        }, 5);

        // Test Task 2: Data Processing
        console.log('\n🔄 Testing Data Processing Functions...');
        
        const testStudents = [
            { name: "Alice", grade: 95, subjects: ["Math", "Physics"] },
            { name: "Bob", grade: 85, subjects: ["Math", "Chemistry"] },
            { name: "Charlie", grade: 75, subjects: ["English", "History"] }
        ];

        this.test('filterByGrade works correctly', () => {
            if (!dataProcessing || !dataProcessing.filterByGrade) return false;
            const filtered = dataProcessing.filterByGrade(testStudents, 80);
            return Array.isArray(filtered) && filtered.length === 2;
        }, 6);

        this.test('calculateAverageGrade works correctly', () => {
            if (!dataProcessing || !dataProcessing.calculateAverageGrade) return false;
            const avg = dataProcessing.calculateAverageGrade(testStudents);
            return Math.abs(avg - 85) < 0.1; // Average should be 85
        }, 6);

        this.test('getAllSubjects works correctly', () => {
            if (!dataProcessing || !dataProcessing.getAllSubjects) return false;
            const subjects = dataProcessing.getAllSubjects(testStudents);
            return Array.isArray(subjects) && subjects.length >= 4;
        }, 6);

        this.test('groupByGradeRange works correctly', () => {
            if (!dataProcessing || !dataProcessing.groupByGradeRange) return false;
            const grouped = dataProcessing.groupByGradeRange(testStudents);
            return typeof grouped === 'object' && grouped !== null;
        }, 4);

        this.test('sortStudentsByGrade works correctly', () => {
            if (!dataProcessing || !dataProcessing.sortStudentsByGrade) return false;
            const sorted = dataProcessing.sortStudentsByGrade(testStudents, false);
            return Array.isArray(sorted) && sorted[0].grade >= sorted[1].grade;
        }, 3);

        // Test Task 3: Shopping Cart
        console.log('\n🛒 Testing Shopping Cart System...');

        this.test('ShoppingCart class exists', () => {
            return typeof ShoppingCart === 'function';
        }, 3);

        this.test('Can create ShoppingCart instance', () => {
            const cart = new ShoppingCart();
            return cart instanceof ShoppingCart;
        }, 2);

        this.test('Can add items to cart', () => {
            const cart = new ShoppingCart();
            cart.addItem("Apple", 1.5, 3);
            return cart.items && cart.items.length === 1;
        }, 6);

        this.test('calculateTotal works correctly', () => {
            const cart = new ShoppingCart();
            cart.addItem("Apple", 2, 3);
            cart.addItem("Banana", 1, 2);
            const total = cart.calculateTotal();
            return Math.abs(total - 8) < 0.01; // Should be 8
        }, 7);

        this.test('Can remove items from cart', () => {
            const cart = new ShoppingCart();
            cart.addItem("Apple", 1, 1);
            cart.removeItem("Apple");
            return cart.items.length === 0;
        }, 4);

        this.test('getCartSummary returns formatted data', () => {
            const cart = new ShoppingCart();
            cart.addItem("Apple", 1, 1);
            const summary = cart.getCartSummary();
            return Array.isArray(summary) || typeof summary === 'string';
        }, 3);

        // Test Task 4: Modern JavaScript Features
        console.log('\n✨ Testing Modern JavaScript Features...');

        this.test('mergeStudents removes duplicates', () => {
            if (!modernJs || !modernJs.mergeStudents) return false;
            const arr1 = [{ name: "John" }];
            const arr2 = [{ name: "John" }, { name: "Jane" }];
            const merged = modernJs.mergeStudents(arr1, arr2);
            return Array.isArray(merged) && merged.length === 2;
        }, 6);

        this.test('extractStudentInfo uses destructuring', () => {
            if (!modernJs || !modernJs.extractStudentInfo) return false;
            const student = {
                name: "John",
                grade: 85,
                subjects: ["Math", "Physics"]
            };
            const info = modernJs.extractStudentInfo(student);
            return info && info.name === "John" && info.firstSubject === "Math";
        }, 6);

        this.test('updateStudentGrade preserves original', () => {
            if (!modernJs || !modernJs.updateStudentGrade) return false;
            const original = { name: "John", grade: 85 };
            const updated = modernJs.updateStudentGrade(original, 95);
            return original.grade === 85 && updated.grade === 95;
        }, 6);

        this.test('createStudentLookup works correctly', () => {
            if (!modernJs || !modernJs.createStudentLookup) return false;
            const lookup = modernJs.createStudentLookup([{ name: "John", grade: 85 }]);
            return lookup && typeof lookup === 'object' && lookup["John"];
        }, 4);

        this.test('getTopStudents works correctly', () => {
            if (!modernJs || !modernJs.getTopStudents) return false;
            const top = modernJs.getTopStudents(testStudents, 2);
            return Array.isArray(top) && top.length === 2;
        }, 3);

        // Display Results
        this.displayResults();
    }

    displayResults() {
        console.log('\n' + '='.repeat(50));
        console.log('📊 TEST RESULTS');
        console.log('='.repeat(50));
        
        this.details.forEach(detail => console.log(detail));
        
        const percentage = Math.round((this.passed / this.total) * 100);
        console.log('\n' + '-'.repeat(50));
        console.log(`🎯 Final Score: ${this.passed}/${this.total} points (${percentage}%)`);
        
        if (percentage >= 90) {
            console.log('🌟 Excellent work! All requirements met.');
        } else if (percentage >= 80) {
            console.log('👍 Good work! Minor improvements needed.');
        } else if (percentage >= 70) {
            console.log('⚠️  Satisfactory. Some requirements missing.');
        } else {
            console.log('❗ Needs improvement. Major requirements missing.');
        }
        
        console.log('-'.repeat(50));
    }
}

// Run tests
const runner = new TestRunner();
runner.runAllTests();