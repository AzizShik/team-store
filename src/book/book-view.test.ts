import { describe, expect, it } from 'vitest';
import type { Book, BookSpecs } from '../data/books';
import { findBook, formatBookMeta, getBookId, getSpecRows } from './book-view';

const SPECS: BookSpecs = {
  isbn: '978-5-17-151432-7',
  series: 'Дюна',
  section: 'Классическая зарубежная фантастика',
  publisher: 'АСТ',
  ageLimit: '16+',
  year: 2023,
  pages: 768,
  binding: 'Мягкая обложка',
  format: '115×180 мм',
  weight: '0.38 кг',
};

const book = (id: string, specs?: BookSpecs): Book => ({
  id,
  title: `Книга ${id}`,
  author: 'Фрэнк Герберт',
  category: 'fiction',
  price: 1190,
  specs,
});

const BOOKS: Book[] = [book('a', SPECS), book('b')];

describe('getBookId', () => {
  it('берёт id из строки запроса', () => {
    expect(getBookId('?id=9785171189334')).toBe('9785171189334');
  });

  it('без id возвращает null', () => {
    expect(getBookId('')).toBeNull();
    expect(getBookId('?foo=1')).toBeNull();
  });

  it('пустой id или только пробелы — null', () => {
    expect(getBookId('?id=')).toBeNull();
    expect(getBookId('?id=%20%20')).toBeNull();
  });

  it('обрезает пробелы вокруг id', () => {
    expect(getBookId('?id=%20a%20')).toBe('a');
  });
});

describe('findBook', () => {
  it('находит книгу по id', () => {
    expect(findBook('a', BOOKS)).toBe(BOOKS[0]);
  });

  it('неизвестный id — null', () => {
    expect(findBook('unknown', BOOKS)).toBeNull();
  });

  it('id null — null', () => {
    expect(findBook(null, BOOKS)).toBeNull();
  });
});

describe('formatBookMeta', () => {
  it('собирает строку «год · издательство · страницы»', () => {
    expect(formatBookMeta(SPECS)).toBe('2023 · АСТ · 768 стр.');
  });
});

describe('getSpecRows', () => {
  it('возвращает автора и все характеристики в порядке макета', () => {
    expect(getSpecRows(BOOKS[0])).toEqual([
      { label: 'Автор', value: 'Фрэнк Герберт' },
      { label: 'Серия', value: 'Дюна' },
      { label: 'Раздел', value: 'Классическая зарубежная фантастика' },
      { label: 'Издательство', value: 'АСТ' },
      { label: 'ISBN', value: '978-5-17-151432-7' },
      { label: 'Возрастное ограничение', value: '16+' },
      { label: 'Год издания', value: '2023' },
      { label: 'Количество страниц', value: '768' },
      { label: 'Переплёт', value: 'Мягкая обложка' },
      { label: 'Формат', value: '115×180 мм' },
      { label: 'Вес', value: '0.38 кг' },
    ]);
  });

  it('без specs — только автор', () => {
    expect(getSpecRows(BOOKS[1])).toEqual([{ label: 'Автор', value: 'Фрэнк Герберт' }]);
  });
});
