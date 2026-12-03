# Foundation Docs

Foundation Docs contains documentation for the Foundation platform. While Foundation Docs is currently in the early stages of development, our goal is for all concepts and features to be fully documented for our users.

Foundation is a fork of the [hcengineering/platform](https://github.com/hcengineering/platform) project, building upon its robust foundation to create an enhanced collaboration and project management solution.

## Submitting requests and feedback

Requests and feedback may also be submitted by email to [haiodo@gmail.com](haiodo@gmail.com).

Your valuable input will guide which features we prioritize and help us create more thorough documentation for users!

## Заметки о релизах

Положите заметку в `public/release-notes/vX.Y.Z.json`. Поле `version` содержит тот же номер без `v`. Заполняйте нужные разделы `added`, `improved` и `fixed`. Поле `featured: true` открывает окно при обновлении, а для обычного релиза приложение показывает уведомление. Из тех же JSON Astro собирает раздел «Релизы» по адресу `/docs/ru/releases/` и отдельную страницу каждой версии.

В `media` пункта можно добавить изображение (`type: image`, `src`, `alt`, необязательный `thumbnail`) или видео (`type: video`, `src`, необязательные `title` и `poster`). Указывайте пути относительно `/docs/`. Изображения выпуска можно хранить в `public/release-media/vX.Y.Z/`, видео — в существующем `public/videos/` через Git LFS. Тексты и файлы попадают в статическую сборку Astro.
