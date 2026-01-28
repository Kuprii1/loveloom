# Інструкції для деплою на Render

## Налаштування на Render

### 1. Environment Variables (Змінні середовища)

У панелі Render додайте наступні змінні середовища:

**Обов'язкові:**
- `NODE_ENV=production`
- `MONGO_URI=your_mongodb_connection_string`
- `JWT_SECRET=your_jwt_secret_key`
- `CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name`
- `CLOUDINARY_API_KEY=your_cloudinary_api_key`
- `CLOUDINARY_API_SECRET=your_cloudinary_api_secret`

**Опціональні:**
- `CLIENT_URL=https://loveloom.onrender.com` (якщо потрібно)
- `PORT` - Render автоматично встановлює порт

### 2. Build Settings (Налаштування збірки)

- **Build Command:** `npm run build`
- **Start Command:** `npm start`

### 3. Перевірка

Після деплою перевірте:

1. **Логи сервера** - мають показувати:
   - `Server started on port XXXX`
   - `Environment: production`
   - `MongoDB Connected: ...`
   - `Serving static files from: ...`

2. **Відкрийте сайт:** `https://loveloom.onrender.com`

3. **Перевірте API:** `https://loveloom.onrender.com/api/auth/me`

### 4. Можливі проблеми

**Проблема:** Сайт не відкривається
- Перевірте, чи встановлено `NODE_ENV=production`
- Перевірте логи на помилки
- Переконайтеся, що build виконався успішно

**Проблема:** CORS помилки
- Перевірте, чи правильно встановлено змінні середовища
- Переконайтеся, що домен в коді відповідає вашому Render URL

**Проблема:** MongoDB не підключається
- Перевірте `MONGO_URI` - має бути правильний connection string
- Переконайтеся, що MongoDB дозволяє з'єднання з Render IP

**Проблема:** Статичні файли не знайдено
- Переконайтеся, що build команда виконалася успішно
- Перевірте, чи існує папка `client/dist` після build

### 5. Оновлення коду

Після змін у коді:
1. Зробіть commit та push до вашого репозиторію
2. Render автоматично виконає новий build та деплой
3. Перевірте логи для переконання, що все працює

### 6. Google Analytics

Якщо використовуєте Google Analytics:
- Додайте `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` в змінні середовища Render
- Або створіть файл `.env` в папці `client/` (але він не буде в git)

---

**Примітка:** Render може займати кілька хвилин для першого деплою. Будьте терплячі!
