// script.js — логика интерактивного теста
const questions = [
  { q: "Главная цель учебы — это…",
    a: ["получить высокую отметку", "получить знания и навыки, которые останутся на всю жизнь", "быстрее закончить учебу", "ничего не делать самостоятельно"], c: 1 },
  { q: "Как правильно относиться к ответу нейросети?",
    a: ["Доверять полностью — ИИ не ошибается", "Проверить факты по учебникам и надежным источникам", "Использовать только цитаты из ответа", "Переписывать ответ слово в слово"], c: 1 },
  { q: "Что из перечисленного — правильное использование ИИ?",
    a: ["Сдать сгенерированный реферат как свою работу", "Скопировать решение задачи без разбора", "Попросить объяснить тему на простых примерах", "Попросить ИИ написать сочинение целиком"], c: 2 },
  { q: "Можно ли сообщать нейросети личные данные (адрес, телефон)?",
    a: ["Можно, если сервис популярный", "Нельзя — это нарушает правило защиты персональных данных", "Можно, если срочно нужно", "Можно, если удалить историю затем"], c: 1 },
  { q: "Что делать, если использование ИИ в работе разрешено?",
    a: ["Ничего не говорить преподавателю", "Честно указать, какие этапы работы выполнены с помощью ИИ", "Указать только половину помощи", "Не сообщать преподавателю о помощи ИИ"], c: 1 }
];

const form = document.getElementById("quiz");
const resultBox = document.getElementById("result");
const checkBtn = document.getElementById("checkBtn");

// Отрисовка вопросов
questions.forEach((item, qi) => {
  const block = document.createElement("div");
  block.className = "q-block";
  block.innerHTML = `<h3>${qi + 1}. ${item.q}</h3>`;
  item.a.forEach((text, ai) => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="radio" name="q${qi}" value="${ai}"> ${text}`;
    block.appendChild(label);
  });
  form.appendChild(block);
});

checkBtn.addEventListener("click", () => {
  let score = 0;
  let answered = true;
  questions.forEach((item, qi) => {
    const chosen = form.querySelector(`input[name="q${qi}"]:checked`);
    if (!chosen) { answered = false; return; }
    if (Number(chosen.value) === item.c) score++;
  });
  if (!answered) {
    resultBox.className = "bad";
    resultBox.style.display = "block";
    resultBox.textContent = "Ответьте, пожалуйста, на все вопросы!";
    return;
  }
  resultBox.style.display = "block";
  if (score === 5) {
    resultBox.className = "good";
    resultBox.textContent = `Отлично! ${score} из 5 — вы уверенно знаете правила использования ИИ.`;
  } else if (score >= 3) {
    resultBox.className = "mid";
    resultBox.textContent = `Неплохо: ${score} из 5. Перечитайте памятку в разделе «Правила».`;
  } else {
    resultBox.className = "bad";
    resultBox.textContent = `${score} из 5. Перечитайте памятку в разделе «Правила».`;
  }
});
