const QuizMaster = (function () {
  "use strict";

  const RESULT_KEY = "quizmaster-last-result";
  const BEST_KEY = "quizmaster-best-scores";

  function getTopic(id) {
    return QUIZ_DATA.find(function (topic) {
      return topic.id === id;
    });
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function readJSON(storage, key) {
    try {
      return JSON.parse(storage.getItem(key));
    } catch (e) {
      return null;
    }
  }

  function writeJSON(storage, key, value) {
    try {
      storage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function saveResult(result) {
    writeJSON(sessionStorage, RESULT_KEY, result);
  }

  function loadResult() {
    return readJSON(sessionStorage, RESULT_KEY);
  }

  function getBestScores() {
    return readJSON(localStorage, BEST_KEY) || {};
  }

  function updateBestScore(topicId, percent) {
    const scores = getBestScores();
    if (scores[topicId] === undefined || percent > scores[topicId]) {
      scores[topicId] = percent;
      writeJSON(localStorage, BEST_KEY, scores);
      return true;
    }
    return false;
  }

  return {
    getTopic: getTopic,
    shuffle: shuffle,
    createEl: createEl,
    saveResult: saveResult,
    loadResult: loadResult,
    getBestScores: getBestScores,
    updateBestScore: updateBestScore
  };
})();
