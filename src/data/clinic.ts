// Facts for the homepage. Source of every value: veon/client.json (ids in comments) and the client's own pages
// (/nasz-zespol/, /twoj-problem/, FAQ and reviews on /). Nothing here is invented; prices are «від» from /cennik/.
import type { ImageMetadata } from "astro";

import martaWojcik from "../assets/img/team-marta-wojcik.webp";
import malgorzata from "../assets/img/team-malgorzata-wisniewska-polak.webp";
import anastasiya from "../assets/img/team-anastasiya-maskvichova.webp";
import maciej from "../assets/img/team-maciej-pabisiak.webp";
import jedlecka from "../assets/img/team-aleksandra-jedlecka.webp";
import gliwa from "../assets/img/team-anna-gliwa.webp";
import bazgier from "../assets/img/team-monika-bazgier.webp";
import kowalczuk from "../assets/img/team-aleksandra-kowalczuk.webp";
import rozanska from "../assets/img/team-karolina-rozanska.webp";
import raczynska from "../assets/img/team-maria-raczynska.webp";
import wrobel from "../assets/img/team-kamila-wrobel.webp";
import cholewa from "../assets/img/team-katarzyna-cholewa.webp";
import sanocka from "../assets/img/team-justyna-sanocka.webp";
import chrustowicz from "../assets/img/team-maria-chrustowicz.webp";
import marcik from "../assets/img/team-mariola-marcik.webp";
import jafernik from "../assets/img/team-karolina-jafernik.webp";
import lukasik from "../assets/img/team-anna-lukasik.webp";

export const FUTURE = "Розділ у розробці";

/** company.contacts (phones[0], emails[0], booking[0..1], maps[0]), socials[0] */
export const contacts = {
  phoneDisplay: "+48 880 717 972",
  phoneHref: "tel:+48880717972",
  email: "info@genesis-clinic.com",
  emailHref: "mailto:info@genesis-clinic.com",
  booking: "https://www.znanylekarz.pl/placowki/genesis-clinic",
  bookingFounder: "https://www.znanylekarz.pl/placowki/genesis-clinic-marta-wojcik",
  instagram: "https://www.instagram.com/genesis.clinic.krakow/",
  instagramHandle: "@genesis.clinic.krakow",
  map: "https://maps.app.goo.gl/tsH5JGFoLe2HtL8o9",
} as const;

/** Main lines with prices «від» (products_services[1..3]) */
export const mainLines = [
  {
    title: "Гінекологія",
    pl: "Ginekologia",
    text: "Профілактика й діагностика, ведення вагітності, контрацепція, фертильність. Цитологія LBC — 130 zł, тест HPV — 240 zł, кольпоскопія — 500 zł.",
    from: "110",
  },
  {
    title: "Естетична гінекологія",
    pl: "Ginekologia estetyczna i regeneracyjna",
    text: "Процедури для інтимного комфорту, естетики й функціональності. Худопластика — від 2 500 zł, вагінопластика — від 4 000 zł, лабіопластика — від 6 500 zł.",
    from: "2 500",
  },
  {
    title: "Естетична медицина",
    pl: "Medycyna estetyczna",
    text: "Стан шкіри, ознаки старіння, природна краса. Ботулінотоксин — від 600 zł, PRP — від 1 500 zł, Ellansé — 1 500 zł.",
    from: "500",
  },
] as const;

/** Other lines (business_lines, products_services[0], [4..8]); price only where /cennik/ has it */
export const otherLines: { title: string; price?: string }[] = [
  { title: "Консультації лікарів, також онлайн", price: "від 200 zł" },
  { title: "Косметологія: Cosmelan, SkinPen, ендермологія LPG", price: "від 200 zł" },
  { title: "Лазеротерапія і дерматохірургія", price: "від 300 zł" },
  { title: "Дерматологія і венерологія", price: "від 300 zł" },
  { title: "Проктологія", price: "від 450 zł" },
  { title: "УЗД (радіологія)", price: "300 zł" },
  { title: "Урогінекологічна фізіотерапія", price: "300 zł" },
  { title: "Залізо внутрішньовенно (Ferinject®)", price: "1 200 zł" },
  { title: "Ендокринологія, обезитологія, діабетологія" },
  { title: "Лікування рубців" },
];

/** Patients' own words from /twoj-problem/ (translated) */
export const problems = [
  "Болючі місячні",
  "Сухість, печіння й дискомфорт",
  "Не тримаю сечу",
  "Хочу підібрати контрацепцію",
  "Профілактика раку шийки матки",
  "Не можу завагітніти",
  "Симптоми менопаузи",
  "Мої гормони шаленіють",
  "Болить рубець після пологів",
  "Перші ознаки старіння",
  "Пігментні плями",
  "Целюліт",
];

export interface Doctor {
  name: string;
  role: string;
  langs?: string;
  photo?: ImageMetadata;
}
export interface DoctorGroup { id: string; label: string; doctors: Doctor[] }

/** /nasz-zespol/ (C-001; K. Wróbel — as on /nasz-zespol/, C-002); languages only where the site states them */
export const doctorGroups: DoctorGroup[] = [
  {
    id: "gin",
    label: "Гінекологія",
    doctors: [
      { name: "lek. Marta Wójcik", role: "Гінекологиня, лікарка естетичної медицини", langs: "польська, англійська, німецька", photo: martaWojcik },
      { name: "lek. Małgorzata Wiśniewska-Polak", role: "Гінекологиня, акушерка", langs: "польська, англійська", photo: malgorzata },
      { name: "lek. Anastasiya Maskvichova", role: "Гінекологиня", langs: "польська, українська, англійська", photo: anastasiya },
      { name: "lek. Maciej Pabisiak", role: "Гінеколог", photo: maciej },
      { name: "dr n. med. Patrycja Radosz", role: "Гінекологиня" },
    ],
  },
  {
    id: "est",
    label: "Естетична медицина",
    doctors: [
      { name: "lek. Aleksandra Jedlecka", role: "Лікарка естетичної медицини", photo: jedlecka },
      { name: "lek. Anna Gliwa", role: "Лікарка естетичної медицини", photo: gliwa },
      { name: "lek. Monika Bazgier", role: "Естетична медицина, обезитологія, діабетологія", photo: bazgier },
      { name: "lek. Aleksandra Kowalczuk", role: "Лікарка естетичної медицини", photo: kowalczuk },
    ],
  },
  {
    id: "derm",
    label: "Дерматологія",
    doctors: [
      { name: "lek. Karolina Różańska", role: "Дерматологиня", photo: rozanska },
      { name: "lek. Maria Raczyńska", role: "Дерматологиня", photo: raczynska },
      { name: "Kamila Wróbel", role: "Дерматологія", photo: wrobel },
    ],
  },
  {
    id: "inni",
    label: "Інші спеціалісти",
    doctors: [
      { name: "lek. Katarzyna Cholewa", role: "Хірургиня, проктологиня", photo: cholewa },
      { name: "lek. Justyna Sanocka", role: "Ендокринологиня", photo: sanocka },
      { name: "lek. Maria Chrustowicz", role: "Радіологиня, УЗД", photo: chrustowicz },
      { name: "Mariola Marcik", role: "Косметологиня", photo: marcik },
      { name: "dr n. farm. Karolina Jafernik", role: "Косметологиня", photo: jafernik },
      { name: "Anna Łukasik", role: "Урогінекологічна фізіотерапевтка", photo: lukasik },
    ],
  },
];

/** FAQ on / (C-008, addresses[0], booking, geography[1]) */
export const faq = [
  {
    q: "Де вхід до клініки?",
    a: "Вулиця Długa 24, центр Кракова, недалеко від Ринку. Вхід через пасаж Pasaż Długa 24, поруч із салоном весільних суконь, приміщення LU4.",
  },
  {
    q: "Як доїхати?",
    a: "Трамваями 2, 4, 18, 20, 24, 50 або автобусами 124, 152, 352, 424 до зупинки «Stary Kleparz». Від вокзалу Kraków Główny — близько 15 хвилин пішки.",
  },
  {
    q: "Чи є паркінг?",
    a: "Власного паркінгу немає. Авто можна залишити в платній зоні A, на охоронюваних парковках (вул. Długa, św. Filipa) або в Galeria Krakowska.",
  },
  {
    q: "Як записатися?",
    a: "До лікарів — онлайн на ZnanyLekarz, телефоном або e-mail. До косметологів — телефоном або через Booksy.",
  },
  {
    q: "Чи можна проконсультуватися онлайн?",
    a: "Так, кожен лікар клініки консультує також онлайн.",
  },
  {
    q: "Як оплатити?",
    a: "Готівкою, карткою або BLIK. Більші процедури можна розкласти на зручні платежі, наприклад через MediRaty.",
  },
] as const;

/** «Mówią o nas» on / — verbatim, with translation */
export const reviews = [
  {
    pl: "Byłam pierwszy raz i był stres, ale przy Pani Marcie znikł, bardzo miła Pani, czułam się komfortowo, wszystko zrobione delikatnie i omawiane. Polecam bardzo.",
    uk: "Я була вперше й хвилювалася, але з пані Мартою стрес зник. Дуже мила, мені було комфортно, усе зроблено делікатно й пояснено. Дуже рекомендую.",
    author: "Magda",
  },
  {
    pl: "Świetna lokalizacja, pani doktor kompetentna, słucha i szuka rozwiązań. Polecam.",
    uk: "Чудове розташування, лікарка компетентна, слухає й шукає рішення. Рекомендую.",
    author: "Iza",
  },
  {
    pl: "Najlepsza Pani Doktor u jakiej kiedykolwiek w życiu byłam. Nie wyobrażam sobie innego już lekarza.",
    uk: "Найкраща лікарка, у якої я будь-коли була. Іншого лікаря вже не уявляю.",
    author: "Monika Zdanewicz",
  },
] as const;
