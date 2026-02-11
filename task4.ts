// Интерфейс сотрудника
interface Employee {
    name: string;
    salary: number;
}

// Массив сотрудников
const employees: Employee[] = [
    { name: "Alice", salary: 5000 },
    { name: "Bob", salary: 6000 },
    { name: "Charlie", salary: 5500 }
];

// Функция получения массива зарплат
function getSalaries(employees: Employee[]): number[] {
    return employees.map(emp => emp.salary);
}

// Тест
console.log(getSalaries(employees)); // [5000, 6000, 5500]

