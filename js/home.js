(function () {
  "use strict";

  const grid = document.getElementById("topic-grid");
  const bestScores = QuizMaster.getBestScores();
  const createEl = QuizMaster.createEl;

  grid.innerHTML = "";

  QUIZ_DATA.forEach(function (topic) {
    const card = createEl("a", "topic-card");
    card.href = "quiz.html?topic=" + encodeURIComponent(topic.id);

    card.appendChild(createEl("span", "topic-icon", topic.icon));
    card.appendChild(createEl("h3", "", topic.name));
    card.appendChild(
      createEl("p", "", topic.description + " " + topic.questions.length + " questions.")
    );

    const best = bestScores[topic.id];
    card.appendChild(
      createEl("p", "topic-best", best === undefined ? "Not taken yet" : "Best score: " + best + "%")
    );

    grid.appendChild(card);
  });
})();
