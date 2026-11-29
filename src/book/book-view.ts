import type { Book, BookSpecs } from '../data/books';

export interface SpecRow {
  label: string;
  value: string;
}

/** id книги из строки запроса (`location.search`); нет или пустой — null */
export function getBookId(search: string): string | null {
  const id = new URLSearchParams(search).get('id')?.trim();
  return id || null;
}

export function findBook(id: string | null, books: readonly Book[]): Book | null {
  if (!id) return null;
  return books.find((book) => book.id === id) ?? null;
}

/** «2023 · АСТ · 768 стр.» — под автором на странице товара */
export const formatBookMeta = (specs: BookSpecs): string =>
  `${specs.year} · ${specs.publisher} · ${specs.pages} стр.`;

/** Строки таблицы «Характеристики» в порядке макета; без specs — только автор */
export function getSpecRows(book: Book): SpecRow[] {
  const rows: SpecRow[] = [{ label: 'Автор', value: book.author }];
  const { specs } = book;
  if (!specs) return rows;

  return [
    ...rows,
    { label: 'Серия', value: specs.series },
    { label: 'Раздел', value: specs.section },
    { label: 'Издательство', value: specs.publisher },
    { label: 'ISBN', value: specs.isbn },
    { label: 'Возрастное ограничение', value: specs.ageLimit },
    { label: 'Год издания', value: String(specs.year) },
    { label: 'Количество страниц', value: String(specs.pages) },
    { label: 'Переплёт', value: specs.binding },
    { label: 'Формат', value: specs.format },
    { label: 'Вес', value: specs.weight },
  ];
}
