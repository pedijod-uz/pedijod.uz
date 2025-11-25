// Форма обратной связи
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("feedbackForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name").value;
        alert(`Спасибо, ${name}! Ваше сообщение отправлено.`);
        form.reset();
      });
    }
  });
  
  // Мини-тест
  function checkAnswer(answer) {
    const result = document.getElementById("quiz-result");
    if (result) {
      if (answer === "a") {
        result.textContent = "✅ Верно! Скрайбинг — это метод визуализации информации.";
        result.style.color = "green";
      } else {
        result.textContent = "❌ Неверно. Попробуйте снова.";
        result.style.color = "red";
      }
    }
  }
  
  function openPDF(name) {
    window.open(name, "_blank");
}

/* -------------------- ТЕСТ -------------------- */

const questions = [
  {q: "Что такое информация?", a: "b", o: ["Фантазия", "Сведения об окружающем мире", "Шифрование"]},
  {q: "Что такое скрайбинг?", a: "a", o: ["Метод визуализации", "Система безопасности", "Анимация в играх"]},
  {q: "Что такое файл?", a: "c", o: ["Только текст", "Только программа", "Единица хранения данных"]},
  {q: "Что такое браузер?", a: "b", o: ["Редактор", "Программа для просмотра сайтов", "Архиватор"]},
  {q: "PDF — это:", a: "c", o: ["Формат видео", "Игровой движок", "Формат документа"]},
  {q: "Что такое облачные технологии?", a: "a", o: ["Хранение данных онлайн", "Сжатие файлов", "Кеш браузера"]},
  {q: "Google Drive — это:", a: "b", o: ["Браузер", "Облачное хранилище", "Язык программирования"]},
  {q: "PowerPoint предназначен для:", a: "a", o: ["Создания презентаций", "Монтажа видео", "Чтения PDF"]},
]
;

// Дублируем вопросы до 50+
while (questions.length < 50) {
    questions.push(...questions);
    questions.length = 50;
}

const quizContainer = document.getElementById("quiz-container");

questions.forEach((item, i) => {
    quizContainer.innerHTML += `
        <div class="question">
            <b>${i+1}. ${item.q}</b><br>
            <label><input type="radio" name="q${i}" value="a"> ${item.o[0]}</label><br>
            <label><input type="radio" name="q${i}" value="b"> ${item.o[1]}</label><br>
            <label><input type="radio" name="q${i}" value="c"> ${item.o[2]}</label>
        </div>
    `;
});

function checkQuiz() {
    let score = 0;

    questions.forEach((q, i) => {
        const ans = document.querySelector(`input[name="q${i}"]:checked`);
        if (ans && ans.value === q.a) score++;
    });

    document.getElementById("quiz-result").textContent =
        `Ваш результат: ${score} из ${questions.length}`;
}
