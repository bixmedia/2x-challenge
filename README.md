# 2X CHALLENGE — первая версия

Светлая многоцветная платформа для обучения торговым стратегиям, дисциплине и управлению риском.

## Состав
- Адаптивный сайт для телефона и планшета.
- Три языка: каракалпакский (кириллица), русский, узбекский.
- Семь учебных дверей с постепенным открытием.
- Личный кабинет и стартовый капитал.
- Подготовленные файлы Supabase для регистрации и хранения прогресса.
- PWA manifest, service worker и иконка (базовая установка/кэширование).

## 1. Создать GitHub-репозиторий
1. В GitHub нажмите **New repository**.
2. Название: `2x-challenge`.
3. Выберите **Public** и создайте репозиторий.
4. Загрузите все файлы и папки из этого архива в корень репозитория.

## 2. Включить GitHub Pages
1. Откройте репозиторий → **Settings** → **Pages**.
2. В разделе Build and deployment выберите **Deploy from a branch**.
3. Branch: `main`; Folder: `/ (root)`.
4. Нажмите Save. Через некоторое время сайт будет доступен по адресу:
   `https://ВАШ-USERNAME.github.io/2x-challenge/`

## 3. Подключить Supabase
1. Создайте проект в Supabase.
2. Откройте SQL Editor и выполните `supabase/schema.sql`.
3. В Supabase → Project Settings → API скопируйте Project URL и `anon` / publishable key.
4. В `app.js` замените:
   - `YOUR_SUPABASE_PROJECT_URL`
   - `YOUR_SUPABASE_ANON_PUBLIC_KEY`
5. В Supabase → Authentication → URL Configuration добавьте адрес GitHub Pages в Site URL и Redirect URLs.
6. В Authentication → Providers убедитесь, что Email включён.
7. SQL trigger в `schema.sql` автоматически создаёт профиль с username после регистрации.

Публичный anon/publishable key можно размещать в клиентском сайте при включённом RLS. Никогда не помещайте `service_role` key в `app.js` или GitHub.

## 4. Username-вход
Email-вход работает через Supabase Auth после настройки проекта. Для входа по username нужно отдельно развернуть Edge Function из `supabase/functions/username-login` через Supabase CLI и настроить её секреты. Не публикуйте service-role key в браузере. Пока Edge Function не развернута, используйте вход по email.

## 5. Важные ограничения первой версии
- В первой версии отметка о прохождении двери — демонстрационная функция, не настоящий экзамен.
- Экзамены, журнал сделок и Risk Guardian пока не реализованы.
- Нельзя считать целевой рост депозита гарантией. Платформа предназначена для обучения и оценки дисциплины.
- Для реального запуска нужно дополнительно протестировать RLS, подтверждение email, восстановление пароля, ограничение попыток входа и username uniqueness.
