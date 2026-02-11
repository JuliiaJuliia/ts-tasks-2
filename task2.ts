// Объект Car
type Car = {
    make: string;
    model: string;
    year?: number; // опциональное поле
    engine: {
        type: string;
        horsepower: number;
    };
};

// Пример объекта
const myCar: Car = {
    make: "Toyota",
    model: "Camry",
    engine: {
        type: "V6",
        horsepower: 301
    },
    year: 2020
};

// Функция вывода информации
function displayCarInfo(car: Car): void {
    console.log(`Car: ${car.make} ${car.model}`);
    if (car.year) console.log(`Year: ${car.year}`);
    console.log(`Engine: ${car.engine.type}, HP: ${car.engine.horsepower}`);
}

// Тест
displayCarInfo(myCar);

