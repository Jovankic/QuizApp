async function loadQuiz() {
  try {
    const response = await fetch("quiz.json");
    const data = await response.json();

    if (!data.quiz || typeof data.quiz !== 'object') {
      throw new Error("JSON fajl ne sadrži validan objekat sa kviz pitanjima.");
    }

    // Pretvori objekat u niz pitanja
    const questions = Object.values(data.quiz);
    generateQuiz(questions);
  } catch (error) {
    document.getElementById("quiz").innerHTML = `<p style="color: red;">Greška: ${error.message}</p>`;
  }
}

function generateQuiz(questions) {
  const quizContainer = document.getElementById("quiz");
  quizContainer.innerHTML = "";

  const savedAnswers = JSON.parse(localStorage.getItem("quiz-answers")) || {};

  questions.forEach((question, qIndex) => {
    const questionDiv = document.createElement("div");
    questionDiv.className = "question";

    const title = document.createElement("h3");
    title.textContent = `${qIndex + 1}. ${question.question}`;
    questionDiv.appendChild(title);

    const answersDiv = document.createElement("div");
    answersDiv.className = "answers";

    question.options.forEach((option, aIndex) => {
      const id = `q${qIndex}_a${aIndex}`;
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `question${qIndex}`;
      input.value = option;
      input.id = id;

      // Proveri da li je korisnik ranije izabrao ovaj odgovor
      if (savedAnswers[qIndex] === option) {
        input.checked = true;

        if (option === question.answer) {
          label.classList.add("correct");
        } else {
          label.classList.add("incorrect");
        }
      }

      // Event: snimi odgovor u localStorage i osveži prikaz boja
      input.addEventListener("change", () => {
        savedAnswers[qIndex] = option;
        localStorage.setItem("quiz-answers", JSON.stringify(savedAnswers));
        generateQuiz(questions);
      });

      label.appendChild(input);
      label.append(` ${option}`);
      answersDiv.appendChild(label);
    });

    questionDiv.appendChild(answersDiv);
    quizContainer.appendChild(questionDiv);
  });
}

function resetAnswers() {
  localStorage.removeItem("quiz-answers");
  location.reload();
}

window.onload = loadQuiz;