# FLIN RP | MJU PORTAL

Стартовый проект портала Министерства юстиции FLIN RP. Интерфейс выполнен в тёмном служебном стиле. Организации: LSPD, RCSD, LVPD, FBI.

## Что есть сейчас
- Вход через Discord OAuth2 (не требует прав администратора на Discord-сервере).
- Базовая схема PostgreSQL/Prisma для пользователей, ролей, заявок и аудита.
- Роль MJU_WATCHER может быть назначена через список Discord ID в `MJU_WATCHER_DISCORD_IDS`.
- Главная страница с карточками организаций.

## Важно
Это стартовая версия для публикации и дальнейшей разработки, а не законченный рабочий портал. Формы заявок, кабинеты, управление составом, отчёты, табель, документы, наказания, календарь и жалобы ещё предстоит реализовать. Система повышений намеренно не включена.

## Локальный запуск
Требуется Node.js 20+ и PostgreSQL.

1. Скопируйте `.env.example` в `.env` и заполните значения.
2. `npm install`
3. `npx prisma db push`
4. `npm run dev`

## Discord OAuth2
Создайте Discord Application в Discord Developer Portal и добавьте Redirect URI:
- локально: `http://localhost:3000/api/auth/callback/discord`
- production: `https://ВАШ-ДОМЕН/api/auth/callback/discord`

В `.env`/переменные окружения хостинга добавьте `AUTH_DISCORD_ID` и `AUTH_DISCORD_SECRET`. Никому не отправляйте секреты и не публикуйте `.env`.

## Публикация
Импортируйте репозиторий в Vercel. Перед запуском добавьте все переменные из `.env.example` в настройках проекта Vercel и подключите PostgreSQL. Для production укажите production Redirect URI в Discord Developer Portal.
