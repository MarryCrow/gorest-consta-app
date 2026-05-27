# GoREST Consta App

SPA-приложение на React + TypeScript + Consta UI для просмотра пользователей и постов из GoREST.

## Что реализовано

- Поле ввода access token с валидацией на пустое значение.
- Переключение режимов: пользователи / посты.
- Таблица пользователей: имя, фамилия, email, статус.
- Таблица постов: ID, заголовок.
- Пагинация: номера страниц, кнопки «Предыдущая» / «Следующая», выбор 10 / 25 / 50 элементов.
- Переход по клику на строку таблицы.
- Карточка пользователя.
- Карточка поста с загрузкой всех комментариев.
- Возврат к списку и кнопка «Назад».
- Адаптивная ширина интерфейса под разрешения от 1024 до 1920 px.

## Стек

- React 18
- TypeScript
- Vite
- React Router
- Consta UI (`@consta/uikit`)
- GoREST API: `https://gorest.co.in/public/v2`

## Запуск локально

```bash
npm install
npm run dev
```

После запуска откройте адрес из консоли, обычно:

```bash
http://localhost:5173
```

## Сборка

```bash
npm run build
```

Проверка production-сборки локально:

```bash
npm run preview
```

## Access token GoREST

1. Откройте сайт GoREST.
2. Авторизуйтесь.
3. Создайте персональный access token.
4. Вставьте токен в поле `Access token` в приложении.

Токен можно вставлять как обычную строку или в формате `Bearer <token>` — приложение само нормализует значение перед запросом.

## Деплой

### Vercel

1. Загрузите код в GitHub или GitLab.
2. Создайте новый проект на Vercel.
3. Выберите репозиторий.
4. Build command: `npm run build`.
5. Output directory: `dist`.

Файл `vercel.json` уже добавлен, чтобы прямые ссылки вида `/users/123` и `/posts/123` корректно открывались как SPA.

### Netlify

1. Загрузите код в GitHub или GitLab.
2. Создайте новый сайт на Netlify.
3. Build command: `npm run build`.
4. Publish directory: `dist`.

Файлы `netlify.toml` и `public/_redirects` уже добавлены для SPA-роутинга.

## Структура проекта

```text
src/
  api/             Запросы к GoREST
  components/      Переиспользуемые UI-компоненты
  context/         Контекст access token
  hooks/           Хуки загрузки данных
  pages/           Страницы приложения
  utils/           Утилиты
```
