# Snake Monopoly

## Architecture

Version: 0.1.0

---

# Цель проекта

Создать современную браузерную игру Snake Monopoly, вдохновлённую классической Monopoly, но с новым игровым полем в виде змейки, красивым интерфейсом и модульной архитектурой.

---

# Технологии

HTML5

CSS3

JavaScript ES6 Modules

SVG

JSON

LocalStorage

---

# Принципы

✔ Без библиотек

✔ Без React

✔ Без jQuery

✔ Без Bootstrap

✔ Без Canvas для игрового поля

SVG является основным рендерером.

---

# Архитектура

Game

↓

Board Engine

↓

UI

---

# Основные модули

Game

Board

Player

Property

Cards

Dice

Camera

Animation

Dialog

Logger

Save

Config

---

# Правила

Каждый модуль отвечает только за одну задачу.

Game никогда не рисует интерфейс.

Board никогда не считает деньги.

UI никогда не хранит игровое состояние.

---

# Игровое состояние

Все игровые данные находятся внутри объекта Game.

HTML не является источником данных.

---

# Board Engine

Board Engine самостоятельно строит игровое поле.

Поле никогда не хранит координаты клеток.

Координаты вычисляются автоматически.

---

# SVG

Поле рисуется исключительно через SVG.

SVG отвечает за:

дорожку

клетки

иконки

подсветку

фишки

дома

отели

---

# Camera

Camera отвечает за

масштабирование

перетаскивание

центрирование

---

# Property

Property отвечает за

покупку

продажу

аренду

строительство домов

строительство отелей

---

# Cards

Chance

Treasury

---

# Logger

Все события проходят через Logger.

Никаких console.log() внутри игровых модулей.

---

# Save

Сохранение осуществляется через LocalStorage.

---

# Версии

v0.1.0

Каркас

v0.2.0

Board Engine

v0.3.0

Camera

v0.4.0

Players

v0.5.0

Dice

v0.6.0

Movement

v0.7.0

Property

v0.8.0

Cards

v0.9.0

Buildings

v1.0.0

Playable Release