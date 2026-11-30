import { describe, expect, it } from 'vitest';
import { Book } from '../data/books';
import { filterBooks, Filters } from './filter';

const makeBook = (overrides: Partial<Book> = {}): Book => ({
  id: '1',
  title: '1984',
  author: 'Джордж Оруэлл',
  category: 'fiction',
  price: 690,
  ...overrides,
});

const BOOKS: Book[] = [
  makeBook(),
  makeBook({ id: '2', title: 'Дюна', author: 'Фрэнк Герберт', price: 1190 }),
  makeBook({ id: '3', title: 'Sapiens', category: 'nonfiction', price: 1490 }),
  makeBook({ id: '4', title: 'Цветы зла', category: 'poetry', price: 790 }),
];

const filters = (overrides: Partial<Filters> = {}): Filters => ({
  query: '',
  category: '',
  minPrice: null,
  maxPrice: null,
  sort: 'default',
  ...overrides,
});

describe('filterBooks', () => {
  it('при пустых фильтрах возвращает все книги', () => {
    expect(filterBooks(BOOKS, filters())).toEqual(BOOKS);
  });

  it('без учета регистра', () => {
    expect(filterBooks(BOOKS, filters({ query: 'ДЮНА' }))).toEqual([BOOKS[1]]);
  });

  it('фильтрует по категории', () => {
    expect(filterBooks(BOOKS, filters({ category: 'poetry' }))).toEqual([BOOKS[3]]);
  });

  it('фильтрует по цене включительно', () => {
    const result = filterBooks(BOOKS, filters({ minPrice: 690, maxPrice: 790 }));
    expect(result.map((item) => item.price)).toEqual([690, 790]);
  });

  it('возвращает пустой массив если ничего не найдено', () => {
    expect(filterBooks(BOOKS, filters({ query: 'Nothinasdfa' }))).toEqual([]);
  });

  it('сортирова по цене', () => {
    const result = filterBooks(BOOKS, filters({ sort: 'price-asc' }));
    expect(result.map((item) => item.price)).toEqual([690, 790, 1190, 1490]);
  });

  it('находит совпадение в середине названия', () => {
    const result = filterBooks(BOOKS, filters({ query: 'юн' }));
    expect(result.map((book) => book.title)).toEqual(['Дюна']);
  });

  it('игнорирует запрос из одних пробелов', () => {
    expect(filterBooks(BOOKS, filters({ query: '   ' }))).toEqual(BOOKS);
  });

  it('возвращает пустой массив для пустого списка книг', () => {
    expect(filterBooks([], filters())).toEqual([]);
  });

  it('возвращает пустой массив для неизвестной категории', () => {
    expect(filterBooks(BOOKS, filters({ category: 'comics' }))).toEqual([]);
  });

  it('включает книгу, если границы совпадают с её ценой', () => {
    const result = filterBooks(BOOKS, filters({ minPrice: 690, maxPrice: 690 }));
    expect(result.map((book) => book.title)).toEqual(['1984']);
  });

  it('возвращает пустой массив при перевёрнутом диапазоне', () => {
    expect(filterBooks(BOOKS, filters({ minPrice: 1190, maxPrice: 690 }))).toEqual([]);
  });
});
