import en from "./en.json";
import uz from "./uz.json";
import ru from "./ru.json";
export const languages = { en, uz, ru };
export type Language = keyof typeof languages;
export const email = "sh.muhammad.itn1@gmail.com";
export const github = "https://github.com/Mr-Shodiyorov";
export const socials = {
  GitHub: github,
  Instagram: "https://www.instagram.com/sh_shodiyorovs/",
  Telegram: "https://t.me/inconnune",
};
export const spotify =
  "https://open.spotify.com/playlist/0Cd45hEBnvV2KEJGybPsKm?si=1a9de2fa32ea4f03";
export const repos: Record<number, string> = {
  1: "Positive-project",
  3: "SHOP.CO",
  4: "React-Quiz-App",
  6: "two-command-quiz",
};
export const copy = {
  en: {
    nav: ["Works", "About", "Stack", "Contact"],
    role: "Front-end developer",
    intro: "I build expressive websites and interactive games.",
    view: "View works",
    title: "Selected work",
    stack: "What I build",
    cta: "Let’s build something",
    copied: "Email copied",
    copy: "Copy email",
    close: "Close",
    scroll: "Scroll to explore",
    time: "Tashkent",
    profile: "GitHub profile",
    form: "Write a message",
    services: [
      "Responsive websites",
      "Interactive interfaces",
      "Web games",
      "E-commerce",
    ],
  },
  uz: {
    nav: ["Loyihalar", "Men haqimda", "Texnologiyalar", "Aloqa"],
    role: "Frontend dasturchi",
    intro: "O‘ziga xos saytlar va interaktiv o‘yinlar yarataman.",
    view: "Loyihalarni ko‘rish",
    title: "Tanlangan loyihalar",
    stack: "Nimalar yarataman",
    cta: "Birga loyiha qilaylik",
    copied: "Email nusxalandi",
    copy: "Emailni nusxalash",
    close: "Yopish",
    scroll: "Pastga tushing",
    time: "Toshkent",
    profile: "GitHub profili",
    form: "Xabar yozish",
    services: [
      "Moslashuvchan saytlar",
      "Interaktiv interfeyslar",
      "Veb-o‘yinlar",
      "Onlayn do‘konlar",
    ],
  },
  ru: {
    nav: ["Работы", "Обо мне", "Стек", "Контакты"],
    role: "Фронтенд-разработчик",
    intro: "Создаю выразительные сайты и интерактивные игры.",
    view: "Смотреть работы",
    title: "Избранные работы",
    stack: "Что я создаю",
    cta: "Давайте создадим проект",
    copied: "Почта скопирована",
    copy: "Скопировать почту",
    close: "Закрыть",
    scroll: "Листайте вниз",
    time: "Ташкент",
    profile: "Профиль GitHub",
    form: "Написать сообщение",
    services: [
      "Адаптивные сайты",
      "Интерактивные интерфейсы",
      "Веб-игры",
      "Интернет‑магазины",
    ],
  },
};

export const descriptions = {
  uz: [
    "Ekran torayganda grid va flex maketlarini moslashtirishni mashq qilish uchun Positivus sahifasini HTML va CSS bilan qayta yaratdim.",
    "Airbnb saytining uy qidirish sahifasini qayta yaratdim. Menyu va rasm slayderlarini sof JavaScript’da yozdim.",
    "React’da yaratilgan do‘konni tizimga kirish va ma’lumotlarni saqlash uchun maxsus backendga uladim. Katalogni kichik ekranlarga Tailwind CSS bilan mosladim.",
    "Vaqt tugashidan oldin React savollariga javob bering. Reducer javoblar, vaqt va yakuniy ballni boshqaradi.",
    "Hozirgi ob-havo va prognozni ko‘rish uchun shaharni qidiring. Ilovani HTML, CSS va JavaScript bilan yaratdim.",
    "Ikki o‘yinchi yoki jamoa arqonni chiziqdan o‘tkazish uchun misollar yechadi. React Context va reducer ikkala tomonning o‘yin holatini boshqaradi.",
  ],
  ru: [
    "Я воссоздал страницу Positivus на HTML и CSS, чтобы отработать адаптивную вёрстку с Grid и Flexbox.",
    "Я воссоздал интерфейс поиска жилья Airbnb, включая меню и слайдеры фотографий на чистом JavaScript.",
    "Я подключил витрину на React к серверу, который отвечает за вход в аккаунт и хранение данных. Для адаптивного каталога использовал Tailwind CSS.",
    "Проверка знаний React на время. За ответы, таймер и итоговый счёт отвечает редьюсер.",
    "Найдите город, чтобы увидеть текущую погоду и прогноз. Я создал приложение на HTML, CSS и JavaScript.",
    "Два игрока или две команды решают примеры, чтобы перетянуть канат за черту. Я синхронизировал обе стороны с помощью React Context и редьюсера.",
  ],
};

export const studio = {
  en: {
    menu: "Menu",
    home: "Home",
    place: "Location / local time",
    availability: "Availability",
    status: "Personal projects",
    social: "Socials",
    swap: "Say hello & start ↗",
    fuel: "Coding fuel",
    prev: "Previous",
    next: "Next",
  },
  uz: {
    menu: "Menyu",
    home: "Bosh sahifa",
    place: "Joy / mahalliy vaqt",
    availability: "Hozir",
    status: "Shaxsiy loyihalar",
    social: "Tarmoqlar",
    swap: "Salomdan boshlaylik ↗",
    fuel: "Kod uchun musiqa",
    prev: "Oldingi",
    next: "Keyingi",
  },
  ru: {
    menu: "Меню",
    home: "Главная",
    place: "Город / время",
    availability: "Сейчас",
    status: "Личные проекты",
    social: "Соцсети",
    swap: "Начнём с приветствия ↗",
    fuel: "Музыка для кода",
    prev: "Назад",
    next: "Вперёд",
  },
};

export const projectNotes = {
  en: [
    "A mobile-first recreation of the Positivus agency site built with CSS Grid and Flexbox.",
    "An Airbnb search page recreation with interactive menus and photo sliders.",
    "A clothing storefront with user accounts and a custom backend.",
    "Race the clock to answer React questions and track your score.",
    "Search any city for current conditions and a weather forecast.",
    "Two teams solve equations to pull a virtual rope across the line.",
  ],
  uz: [
    "Positivus saytini mobil ekranlardan boshlab CSS Grid va Flexbox bilan qayta yaratdim.",
    "Interaktiv menyu va suratlar galereyasi bilan qayta yaratilgan Airbnb qidiruv sahifasi.",
    "Shaxsiy kabinet va alohida backendga ega kiyim do‘koni.",
    "Vaqt tugamasidan React savollariga javob bering va natijangizni kuzating.",
    "Shahar nomini kiriting va hozirgi ob-havo hamda prognozni ko‘ring.",
    "Ikki jamoa misollar yechib, virtual arqonni o‘z tomoniga tortadi.",
  ],
  ru: [
    "Копия сайта агентства Positivus на CSS Grid и Flexbox с адаптацией под смартфоны.",
    "Копия страницы поиска Airbnb с интерактивным меню и галереями фотографий.",
    "Магазин одежды с личным кабинетом и собственным сервером.",
    "Отвечайте на вопросы о React на время и следите за счётом.",
    "Узнайте текущую погоду и прогноз по названию города.",
    "Две команды решают примеры, чтобы перетянуть виртуальный канат.",
  ],
};
