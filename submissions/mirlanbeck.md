# Сдача: командный проект и интервью — mirlanbeck

## Команда

- Я: [mirlanbeck](https://github.com/mirlanbeck)
- Напарник: [AzizShik](https://github.com/AzizShik)

## Интервью (я — кандидат)

🎥 [Запись интервью (Google Диск)](https://drive.google.com/file/d/15JPyJ1pQFKSasesXnfyiiNLdILhDjkhn/view?usp=drive_link)

## Ссылки

- Приложение: https://azizshik.github.io/team-store/
- Репозиторий: https://github.com/AzizShik/team-store
- Доска задач: https://github.com/users/AzizShik/projects/1/views/1

## О приложении

«Переплёт» — небольшой книжный интернет-магазин. Стартовая страница «О нас» рассказывает о магазине и команде.
В каталоге есть поиск, фильтр по категории и цене и сортировка. У каждой книги своя страница
с характеристиками. В корзине можно менять количество и удалять товары, она считает итог и применяет
промокод `SALE10` (скидка 10%) и сохраняется в `localStorage`.

Стек: TypeScript, Vite, Vitest, ESLint, Prettier, GitHub Actions (CI и деплой на GitHub Pages).

## Мой вклад

- **Логика корзины** ([#16](https://github.com/AzizShik/team-store/issues/16)): чистые функции без DOM
  (`calcCart`, `addItem`, `changeQty`, `removeItem`), хранение в `localStorage` с проверкой данных,
  синхронизация между вкладками — PR [#24](https://github.com/AzizShik/team-store/pull/24).
- **Кнопка «В корзину» со степпером** и **счётчик товаров в шапке** — общий компонент, его же
  использует каталог напарника — PR #24.
- **Страница корзины** по макетам для 1440/768/380: строки, количество, удаление, промокод, итог,
  пустое состояние — PR [#25](https://github.com/AzizShik/team-store/pull/25).
- **Unit-тесты `calcCart`** ([#9](https://github.com/AzizShik/team-store/issues/9)): граничные
  случаи и повторный промокод — PR [#26](https://github.com/AzizShik/team-store/pull/26).
- **Страница «О товаре»** ([#18](https://github.com/AzizShik/team-store/issues/18)): данные по `id`
  из URL, характеристики, состояние «Книга не найдена» — PR [#28](https://github.com/AzizShik/team-store/pull/28).
- **Ревью** PR напарника на GitHub.

## Как мы работали

- Задачи на доске GitHub Projects: Todo → In Progress → In Review → Done, у каждой задачи — ответственный.
- Одна задача — одна ветка (`feature/*`, `test/*`, `chore/*`), коммиты в стиле Conventional Commits.
- Каждый PR проверял напарник, CI запускал lint, build и тесты.
- На live coding я писал unit-тесты для `calcCart`.
