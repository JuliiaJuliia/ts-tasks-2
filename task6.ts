// Интерфейс функции
interface ConcatStrings {
    (str1: string, str2: string): string;
}

// Реализация функции
const concatStrings: ConcatStrings = (str1, str2) => {
    return str1 + str2;
};

// Тест
console.log(concatStrings("Hello, ", "World!")); // Hello, World!


