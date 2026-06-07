// Oldindan tayyor savollar array (pre-prepared questions array)
// Har bir savol: matn (question), variantlar (options), to'g'ri javob (correct)

export const QUESTIONS = [
  {
    question: "React qaysi til/kutubxonada yozilgan?",
    options: ["JavaScript", "Python", "Java", "C++"],
    correct: "JavaScript",
  },
  {
    question: "React komponentida ma'lumotni saqlash uchun nima ishlatiladi?",
    options: ["useState", "useColor", "useData", "useBox"],
    correct: "useState",
  },
  {
    question: "JSX nima?",
    options: [
      "JavaScript ichida HTMLga o'xshash sintaksis",
      "Yangi dasturlash tili",
      "CSS framework",
      "Ma'lumotlar bazasi",
    ],
    correct: "JavaScript ichida HTMLga o'xshash sintaksis",
  },
  {
    question: "Massivdan tasodifiy element olish uchun qaysi metod kerak?",
    options: ["Math.random()", "Math.round()", "Array.sort()", "console.log()"],
    correct: "Math.random()",
  },
  {
    question: "Komponentga ma'lumot uzatish uchun nima ishlatiladi?",
    options: ["props", "state", "hooks", "css"],
    correct: "props",
  },
  {
    question: "useEffect hook qachon ishlaydi?",
    options: [
      "Komponent render bo'lgandan keyin",
      "Faqat bosilganda",
      "Hech qachon",
      "Sahifa yopilganda",
    ],
    correct: "Komponent render bo'lgandan keyin",
  },
  {
    question: "React loyihasini yaratish uchun mashhur vosita qaysi?",
    options: ["Vite", "Photoshop", "Excel", "Word"],
    correct: "Vite",
  },
  {
    question: "Massiv elementlarini ekranga chiqarish uchun qaysi metod?",
    options: [".map()", ".pop()", ".push()", ".shift()"],
    correct: ".map()",
  },
  {
    question: "npm nima uchun ishlatiladi?",
    options: [
      "Paketlarni o'rnatish uchun",
      "Rasm chizish uchun",
      "Video tahrirlash uchun",
      "Musiqa tinglash uchun",
    ],
    correct: "Paketlarni o'rnatish uchun",
  },
  {
    question: "Har bir ro'yxat (list) elementiga nima berish kerak?",
    options: ["key", "id raqami shart emas", "color", "size"],
    correct: "key",
  },
  {
    question: "Quyidagilardan qaysi biri React hook EMAS?",
    options: ["useWindow", "useState", "useEffect", "useRef"],
    correct: "useWindow",
  },
  {
    question: "HTML elementga bosilganda hodisani ushlash uchun qaysi atribut?",
    options: ["onClick", "onPush", "onTouchPress", "clickHandler"],
    correct: "onClick",
  },
];
