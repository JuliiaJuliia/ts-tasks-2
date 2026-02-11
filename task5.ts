// Интерфейс Person
interface Person {
    firstName: string;
    lastName: string;
}

// Интерфейс Student наследует Person
interface Student extends Person {
    grade: number;
}

// Создаем объект student
const student: Student = {
    firstName: "Jane",
    lastName: "Doe",
    grade: 90
};

// Функция вывода
function displayStudentInfo(student: Student): void {
    console.log(`Student: ${student.firstName} ${student.lastName}, Grade: ${student.grade}`);
}

// Тест
displayStudentInfo(student);

