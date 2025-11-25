# Task Management App

Додаток для керування завданнями на Laravel (бекенд) та HTML/CSS/JS (фронтенд).

## Технології

- **Backend:** Laravel 12, MySQL, JWT Authentication
- **Frontend:** HTML/CSS/JavaScript
- **Інфраструктура:** Docker, Docker Compose

## Швидкий старт

```bash
# 1. Клонуйте репозиторій
git clone <repository-url>
cd task-manager

# 2. Запустіть контейнери
docker-compose up -d

# 3. Встановіть залежності
docker-compose exec app composer install

# 4. Налаштуйте Laravel
docker-compose exec app cp .env.example .env
docker-compose exec app php artisan key:generate
docker-compose exec app php artisan jwt:secret

# 5. Запустіть міграції
docker-compose exec app php artisan migrate

# 6. Відкрийте браузер
http://localhost:8000
```

## Використання

1. Відкрийте `http://localhost:8000/login.html`
2. Зареєструйтеся або увійдіть
3. Створюйте проєкти та завдання
4. Призначайте користувачів на завдання

## API Endpoints

**Аутентифікація:**
- `POST /api/register` - Реєстрація
- `POST /api/login` - Вхід
- `POST /api/logout` - Вихід (токен)
- `GET /api/me` - Поточний користувач (токен)

**Проєкти:**
- `GET /api/projects?search=назва` - Список (токен)
- `POST /api/projects` - Створення (токен)
- `GET /api/projects/{id}` - Деталі (токен)
- `PUT /api/projects/{id}` - Оновлення (токен)
- `DELETE /api/projects/{id}` - Видалення (токен)

**Завдання:**
- `GET /api/tasks?search=назва&project_id=1` - Список (токен)
- `POST /api/tasks` - Створення (токен)
- `GET /api/tasks/{id}` - Деталі (токен)
- `PUT /api/tasks/{id}` - Оновлення (токен)
- `DELETE /api/tasks/{id}` - Видалення (токен)

**Авторизація:** `Authorization: Bearer {token}`

## Якість коду

```bash
# Форматування
docker-compose exec app php artisan pint

# Аналіз
docker-compose exec app composer phpmd
```

## Docker команди

```bash
docker-compose up -d          # Запуск
docker-compose down           # Зупинка
docker-compose logs -f        # Логи
docker-compose exec app <cmd> # Виконання команди
```

## База даних

**Підключення:**
- Host: `localhost:3307`
- Database: `task_db`
- User: `task_user`
- Password: `password`
