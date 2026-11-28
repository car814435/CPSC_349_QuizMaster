(function () {
  "use strict";

  const createEl = QuizMaster.createEl;
  const result = QuizMaster.loadResult();
  const topic = result ? QuizMaster.getTopic(result.topicId) : null;

  const el = {
    summary: document.getElementById("score-summary"),
    topicName: document.getElementById("results-topic"),
    score: document.getElementById("score"),
    percent: document.getElementById("percent"),
    message: document.getElementById("score-message"),
    best: document.getElementById("best-score"),
    reviewHeading: document.getElementById("review-heading"),
    reviewList: document.getElementById("review-list"),
    restartBtn: document.getElementById("restart-btn")
  };

  if (!result || !topic) {
    el.summary.innerHTML = "";
    el.summary.appendChild(createEl("h1", "", "No results yet"));
    el.summary.appendChild(createEl("p", "subtitle", "Pick a topic and finish a quiz to see your score here."));
    el.reviewHeading.hidden = true;
    el.reviewList.hidden = true;
    el.restartBtn.hidden = true;
    return;
  }

  const percent = Math.round((result.correct / result.total) * 100);

  function getMessage(p) {
    if (p === 100) return "Perfect score! You nailed it.";
    if (p >= 80) return "Great job! Review your answers below.";
    if (p >= 60) return "Nice work. Check the answers you missed below.";
    if (p >= 40) return "Not bad. Review your answers and try again.";
    return "Keep practicing. The review below shows the right answers.";
  }

  document.title = "QuizMaster - Results: " + topic.name;
  el.topicName.textContent = "Topic: " + topic.name;
  el.score.textContent = result.correct + " / " + result.total;
  el.percent.textContent = percent + "%";
  el.message.textContent = getMessage(percent);

  if (!result.recorded) {
    const isNewBest = QuizMaster.updateBestScore(topic.id, percent);
    result.recorded = true;
    result.wasNewBest = isNewBest;
    QuizMaster.saveResult(result);
  }
  el.best.textContent = result.wasNewBest
    ? "New best score for " + topic.name + "!"
    : "Your best for " + topic.name + ": " + QuizMaster.getBestScores()[topic.id] + "%";

  el.reviewList.innerHTML = "";

  result.questions.forEach(function (q, i) {
    const userAnswer = result.answers[i];
    const isCorrect = userAnswer === q.answer;

    const item = createEl("li", "review-item " + (isCorrect ? "correct" : "incorrect"));
    item.appendChild(createEl("p", "q", i + 1 + ". " + q.question));

    const yours = createEl("p", "answer");
    yours.appendChild(createEl("span", "badge", isCorrect ? "Correct" : "Incorrect"));
    yours.appendChild(document.createTextNode("Your answer: " + q.options[userAnswer]));
    item.appendChild(yours);

    if (!isCorrect) {
      const right = createEl("p", "answer");
      right.appendChild(createEl("strong", "", "Correct answer:"));
      right.appendChild(document.createTextNode(" " + q.options[q.answer]));
      item.appendChild(right);
    }

    el.reviewList.appendChild(item);
  });

  el.restartBtn.href = "quiz.html?topic=" + encodeURIComponent(topic.id);
})();
