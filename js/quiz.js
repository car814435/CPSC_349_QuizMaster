(function () {
  "use strict";

  const createEl = QuizMaster.createEl;

  const params = new URLSearchParams(window.location.search);
  const topic = QuizMaster.getTopic(params.get("topic"));

  if (!topic) {
    window.location.replace("index.html");
    return;
  }

  const el = {
    topicName: document.getElementById("topic-name"),
    counter: document.getElementById("question-counter"),
    progress: document.getElementById("progress"),
    progressBar: document.getElementById("progress-bar"),
    form: document.getElementById("quiz-form"),
    questionText: document.getElementById("question-text"),
    options: document.getElementById("options"),
    prevBtn: document.getElementById("prev-btn"),
    nextBtn: document.getElementById("next-btn")
  };

  const questions = QuizMaster.shuffle(topic.questions).map(function (q) {
    const correctText = q.options[q.answer];
    const options = QuizMaster.shuffle(q.options);
    return { question: q.question, options: options, answer: options.indexOf(correctText) };
  });

  const answers = new Array(questions.length).fill(null);
  let current = 0;

  document.title = "QuizMaster - " + topic.name;
  el.topicName.textContent = topic.name;
  el.progress.setAttribute("aria-valuemax", questions.length);

  function renderQuestion() {
    const q = questions[current];
    const total = questions.length;

    el.counter.textContent = "Question " + (current + 1) + " of " + total;
    el.progressBar.style.width = ((current + 1) / total) * 100 + "%";
    el.progress.setAttribute("aria-valuenow", current + 1);
    el.questionText.textContent = q.question;

    el.options.querySelectorAll(".option").forEach(function (node) {
      node.remove();
    });

    q.options.forEach(function (text, index) {
      const wrapper = createEl("div", "option");

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.id = "opt-" + index;
      input.value = index;
      input.checked = answers[current] === index;

      const label = createEl("label", "", text);
      label.htmlFor = input.id;

      wrapper.appendChild(input);
      wrapper.appendChild(label);
      el.options.appendChild(wrapper);
    });

    updateButtons();
  }

  function updateButtons() {
    const isLast = current === questions.length - 1;
    el.prevBtn.disabled = current === 0;
    el.nextBtn.disabled = answers[current] === null;
    el.nextBtn.textContent = isLast ? "See Results" : "Next Question";
  }

  function finishQuiz() {
    const correct = questions.reduce(function (sum, q, i) {
      return sum + (answers[i] === q.answer ? 1 : 0);
    }, 0);

    QuizMaster.saveResult({
      topicId: topic.id,
      questions: questions,
      answers: answers,
      correct: correct,
      total: questions.length
    });

    window.location.href = "results.html";
  }

  el.options.addEventListener("change", function (e) {
    if (e.target.name === "answer") {
      answers[current] = Number(e.target.value);
      updateButtons();
    }
  });

  el.form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (answers[current] === null) return;

    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  el.prevBtn.addEventListener("click", function () {
    if (current > 0) {
      current--;
      renderQuestion();
    }
  });

  renderQuestion();
})();
