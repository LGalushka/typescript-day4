import { SimpleCache } from "./cache.js";

// Интерфейсы для примера
interface User {
  id: number;
  name: string;
  email: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
}

console.log("===== ДЕМОНСТРАЦИЯ GENERIC КЭША =====\n");

// ===== 1. Кэш для пользователей =====
console.log("📦 1. Кэш для пользователей:\n");

const userCache = new SimpleCache<User>(5000); // 5 секунд TTL

const user1: User = {
  id: 1,
  name: "Иван Иванов",
  email: "ivan@example.com"
};

const user2: User = {
  id: 2,
  name: "Мария Петрова",
  email: "maria@example.com"
};

// Сохраняем пользователей
userCache.set("user:1", user1);
userCache.set("user:2", user2, 10000); // user2 живёт 10 секунд

console.log("Сохранены пользователи в кэш");
console.log(`Размер кэша: ${userCache.size()}`);

// Получаем пользователя
const cachedUser = userCache.get("user:1");
console.log(`Получен пользователь: ${cachedUser?.name}`);

// ===== 2. Кэш для товаров =====
console.log("\n📦 2. Кэш для товаров:\n");

const productCache = new SimpleCache<Product>(3000);

const products: Product[] = [
  { id: 1, title: "Ноутбук", price: 50000 },
  { id: 2, title: "Мышь", price: 1000 },
];

products.forEach(product => {
  productCache.set(`product:${product.id}`, product);
});

// ИСПРАВЛЕНО: Добавлены обратные кавычки
console.log(`Сохранено товаров: ${productCache.size()}`);
console.log(`Ключи: ${productCache.keys().join(", ")}`);

// ===== 3. Кэш для примитивов =====
const stringCache = new SimpleCache<string>(2000);
stringCache.set("greeting", "Привет, мир!");
console.log(`Приветствие: ${stringCache.get("greeting")}`);

// ===== 4. Демонстрация истечения срока =====
const tempCache = new SimpleCache<string>(1000);
tempCache.set("temp", "Временное значение");
console.log(`Сразу после сохранения: ${tempCache.get("temp")}`);

setTimeout(() => {
  // ИСПРАВЛЕНО: Добавлены обратные кавычки
  console.log(`Через 1.5 секунды: ${tempCache.get("temp") ?? "undefined (истекло)"}`);
}, 1500);