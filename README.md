# invitation

Сайт-приглашение на романтический вечер из двух этапов:
грузинский ресторан «Мама ТАТА» и фильм про Майкла Джексона.

Чистый HTML + CSS + JS, страницы «слистываются» при прокрутке (scroll-snap).

## Структура

```
index.html        — разметка четырёх страниц
css/style.css      — стили и цветовые гаммы каждой страницы
js/script.js       — навигация, появление блоков, салют на canvas
images/            — фотографии (мы, блюда, Майкл Джексон)
```

## Локальный запуск

Открыть `index.html` в браузере, либо поднять простой сервер:

```bash
python3 -m http.server 8000
# затем открыть http://localhost:8000
```

## Публикация на GitHub Pages

1. Запушить репозиторий на GitHub.
2. Settings → Pages → Build and deployment.
3. Source: **Deploy from a branch**, ветка `main`, папка `/ (root)`.
4. Сайт будет доступен по адресу `https://<username>.github.io/invitation/`.
