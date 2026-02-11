// Интерфейс продукта
interface Product {
    name: string;
    price: number;
}

// Интерфейс функции
interface CalculateDiscount {
    (product: Product, discount: number): number;
}

// Реализация функции
const calculateDiscount: CalculateDiscount = (product, discount) => {
    return product.price - discount;
};

// Тест
const prod: Product = { name: "Laptop", price: 1000 };
console.log(calculateDiscount(prod, 150)); // 850

