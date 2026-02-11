// Типы
type Admin = {
    name: string;
    permissions: string[];
};

type User = {
    name: string;
    email: string;
};

// Объединяем оба типа
type AdminUser = Admin & User;

// Создаем объект
const adminUser: AdminUser = {
    name: "John Doe",
    email: "john@example.com",
    permissions: ["read", "write", "delete"]
};

console.log(adminUser);

