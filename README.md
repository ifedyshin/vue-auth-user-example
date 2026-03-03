# Vue 3 + TypeScript Mock Auth Project

Небольшой демонстрационный проект на **Vue 3 + TypeScript**, реализующий:

- Mock авторизацию
- Классовую структуру (User)
- Pinia store
- Axios ErrorHandler
- AuthGuard (router guard)
- Симуляцию серверных ошибок (403 / 500)

---

## Технологии

- Vue 3 (Composition API)
- TypeScript (strict mode)
- Pinia
- Vue Router
- Axios
- Vite

---

## Установка и запуск
```bash
cd ./app && yarn install && yarn dev
```

либо используя Docker и Makefile:
```bash
cp env.example .env && make dev
```
