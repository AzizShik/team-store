import '../shared/layout';
import { findBook, formatBookMeta, getBookId, getSpecRows } from '../book/book-view';
import { createCartControl } from '../cart/cart-control';
import { BOOKS, CATEGORY_LABELS, coverUrl, type Book } from '../data/books';
import { formatPrice } from '../shared/format';
import { createElement } from '../utils/DOM';

const CATALOG_URL = './catalog.html';

// Хлебные крошки: «Каталог» — ссылка, остальные пункты — текст, последний — текущая страница
function createBreadcrumbs(items: string[]): HTMLElement {
  const list = createElement('ol', { className: 'breadcrumbs__list' }, [
    createElement('li', { className: 'breadcrumbs__item' }, [
      createElement('a', {
        className: 'breadcrumbs__link',
        text: 'Каталог',
        attrs: { href: CATALOG_URL },
      }),
    ]),
    ...items.map((text, index) =>
      createElement('li', {
        className: 'breadcrumbs__item',
        text,
        attrs: { 'aria-current': index === items.length - 1 ? 'page' : undefined },
      }),
    ),
  ]);

  return createElement('nav', { className: 'breadcrumbs', attrs: { 'aria-label': 'Вы здесь' } }, [
    list,
  ]);
}

function createSection(title: string, content: HTMLElement): HTMLElement {
  return createElement('section', { className: 'book-section' }, [
    createElement('h2', { className: 'book-section__title', text: title }),
    content,
  ]);
}

function createSpecs(book: Book): HTMLElement {
  return createElement(
    'dl',
    { className: 'book-specs' },
    getSpecRows(book).map(({ label, value }) =>
      createElement('div', { className: 'book-specs__row' }, [
        createElement('dt', { className: 'book-specs__label', text: label }),
        createElement('dd', { className: 'book-specs__value', text: value }),
      ]),
    ),
  );
}

function createBook(book: Book): HTMLElement[] {
  const category = CATEGORY_LABELS[book.category];

  const cover = createElement('img', {
    className: 'book__cover',
    attrs: { src: coverUrl(book), alt: `Обложка книги «${book.title}»`, width: 360, height: 540 },
  });

  const info = createElement('div', { className: 'book__info' }, [
    createElement('p', { className: 'book__badge', text: category }),
    createElement('h1', { className: 'book__title', text: book.title }),
    createElement('p', { className: 'book__author', text: book.author }),
  ]);
  if (book.specs) {
    info.append(createElement('p', { className: 'book__meta', text: formatBookMeta(book.specs) }));
  }
  info.append(
    createElement('p', { className: 'book__price', text: formatPrice(book.price) }),
    createElement('p', { className: 'book__stock', text: 'В наличии' }),
    createCartControl(book.id, { size: 'large', className: 'book__cart' }),
  );
  if (book.description) {
    info.append(createElement('p', { className: 'book__description', text: book.description }));
  }

  const sections: HTMLElement[] = [];
  if (book.annotation) {
    sections.push(
      createSection(
        'О книге',
        createElement('p', { className: 'book-section__text', text: book.annotation }),
      ),
    );
  }
  sections.push(createSection('Характеристики', createSpecs(book)));

  return [
    createBreadcrumbs([category, book.title]),
    createElement('article', { className: 'book' }, [cover, info]),
    ...sections,
  ];
}

function createNotFound(): HTMLElement[] {
  return [
    createBreadcrumbs([]),
    createElement('div', { className: 'book-empty' }, [
      createElement('h1', { className: 'book-empty__title', text: 'Книга не найдена' }),
      createElement('p', { className: 'book-empty__text', text: 'Возможно, ссылка устарела.' }),
      createElement('a', {
        className: 'book-empty__link',
        text: 'Перейти в каталог',
        attrs: { href: CATALOG_URL },
      }),
    ]),
  ];
}

const app = document.querySelector<HTMLElement>('#app');
if (app) {
  const book = findBook(getBookId(location.search), BOOKS);
  app.append(
    createElement(
      'div',
      { className: 'container book-page' },
      book ? createBook(book) : createNotFound(),
    ),
  );
}
