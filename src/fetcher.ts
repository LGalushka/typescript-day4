/**
 * Generic-функция для получения данных
 * T — это "заполнитель" для типа, который мы укажем при вызове
 */
async function fetchData<T>(url: string): Promise<T> {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Ошибка сети: ${response.status}`);
  }

  // Мы говорим TS, что результат будет типа T
  return response.json() as Promise<T>;
}

// --- ПРИМЕР ИСПОЛЬЗОВАНИЯ ---

interface User {
  id: number;
  username: string;
  email: string;
}

interface Post {
  id: number;
  title: string;
  body: string;
}

async function demo() {
  // 1. Вызываем для получения пользователя
  // TS теперь знает, что user1 имеет тип User
  const user1 = await fetchData<User>('https://jsonplaceholder.typicode.com/users/1');
  console.log(`Пользователь: ${user1.username}`);
  console.log(user1.email);
  

  // 2. Вызываем для получения списка постов
  // TS понимает, что это массив Post[]
  const posts = await fetchData<Post[]>('https://jsonplaceholder.typicode.com/posts');
  console.log(`Количество постов: ${posts.length}`);
}



function wrapInObject<T>(value: T) {
  return {
    data: value
  }
}

interface User {
  id: number;
  name: string;
  email: string;
}

function updateUserData<T>(newData: Partial<T>) {
  console.log("Обновляем данные:", newData);
  
}

updateUserData({ name: "Alex" })
updateUserData({ email: "test@test.com"})

const result = wrapInObject("Привет")
console.log(result);
console.log(result.data);

function getFirst<T>(list: T[]) {
  return list[0]
}

const firstNum = getFirst([10, 20, 30]);
const firstWord = getFirst(["Apple", "Banana"])

function freezeConfig<T>(config: T): Readonly<T> {
  return config;
}

interface Config {
  apiUrl: string;
  port: number;
}

const myConfig = freezeConfig<Config>({
  apiUrl: "https://api.com",
  port: 3000
});

function makePair<K, V>(key: K, value: V) {
  return {key, value}
}

const pain = makePair("id", 42);
/*
interface Notification {
  id: number;
  title: string;
  message: string;
  priority: "low" | "high"
};

function createNotification<T>(baseData: T, oserrides: Partial<T>) {
  return { ...baseData, ...oserrides}
}

const base: Notification = {
  id: 1,
  title: "New Message",
  message: "Hello!",
  priority: "low"
};

const urgentNote = createNotification<Notification>(base, {priority: "high"})
console.log(urgentNote);
*/

interface Notification {
  id: number;
  title: string;
  message: string;
  priority: "low" | "high";
};

function createNotification<T>(baseData: T, overrides: Partial<T>) {
  return { ...baseData, ...overrides };
}

const base: Notification = {
  id: 1, 
  title: "New Message",
  message: "Hello!",
  priority: "low"
};

const urgentNote = createNotification<Notification>(base, {priority: "high"})
console.log(urgentNote);






