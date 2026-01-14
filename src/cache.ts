/**
 * Интерфейс для элемента кэша
 * T — тип данных, которые хранятся в кэше
 */
interface CacheItem<T> {
  key: string;          // Ключ для доступа
  value: T;             // Значение любого типа
  expiresAt: number;    // Timestamp истечения срока
  createdAt: number;    // Timestamp создания
}

/**
 * Интерфейс для кэша
 * T — тип данных в кэше
 */
interface Cache<T> {
  set(key: string, value: T, ttl?: number): void;
  get(key: string): T | undefined;
  has(key: string): boolean;
  delete(key: string): boolean;
  clear(): void;
  size(): number;
}

export type { CacheItem, Cache };

/**
 * Реализация кэша с поддержкой TTL (Time To Live)
 * T — тип данных, которые будут храниться
 */
class SimpleCache<T> implements Cache<T> {
  private items: Map<string, CacheItem<T>> = new Map();
  private defaultTTL: number;

/**
 * @param defaultTTL - время жизни по умолчанию в миллисекундах
 */
constructor(defaultTTL: number = 60000) {
  this.defaultTTL = defaultTTL;
}

/**
 * Добавить элемент в кэш
 * @param key - ключ
 * @param value - значение
 * @param ttl - время жизни (необязательно)
 */
set(key: string, value: T, ttl?: number): void {
  const timeToLive = ttl ?? this.defaultTTL;
  const now = Date.now();

  const item: CacheItem<T> = {
    key,
    value,
    expiresAt: now + timeToLive,
    createdAt: now
  };
  this.items.set(key, item);
}

/**
 * Получить элемент из кэша
 * @param key - ключ
 * @retutns  значение или undefined если не найдено или истекло
 */
get(key: string): T | undefined {
  const item = this.items.get(key);

  if(!item) {
    return undefined;
  }

  // Проверяем, не истек ли срок
  if(Date.now() > item.expiresAt) {
    this.items.delete(key);
    return undefined;
  }
  return item.value;
}

/**
 * Проверить наличие элемента
 */

has(key: string): boolean {
  return this.get(key) !== undefined;
}

/**
 * Удалить элемент
 */
delete(key: string): boolean {
  return this.items.delete(key);  
}

/**
 * Очистить весь кэш
 */
clear(): void {
  this.items.clear();
}

/**
 * Получить количество элементов
 */
size(): number {
  //Очищаем истекшие элементы перед подсчетов
  this.cleanExpired();
  return this.items.size;
}

/**
 * Удалить все истекшие элементы
 */
private cleanExpired(): void {
  const now = Date.now();

  for(const [key, item] of this.items.entries()) {
    if(now > item.expiresAt) {
      this.items.delete(key);
    }
  }
}
/**
 * Получить все ключи
 */
keys(): string[] {
  this.cleanExpired();
  return Array.from(this.items.keys());
}

/**
 * Получить все значения
 */
values(): T[] {
  this.cleanExpired();
  return Array.from(this.items.values()).map(item => item.value);
}
}

export type { SimpleCache };