# QuizMaster
QuizMaster is a web application that lets users test their knowledge on different topics through short quizzes. A user can select a topic, answer a set of questions, and receive a score at the end along a list of correct / incorrect answers. The application solves the problem of quick, low-pressure self-assessment at the user's convenience. The intended users are students or just people who want to practice or learn new material.

**Team:** Austin Hedge & Chris Reyes (CPSC 349)

## How to Run
Open `index.html` in any modern browser. No server or build step needed.

## Milestone #2: Dynamic Behavior (JavaScript + DOM)

| Feature | Where | How it works |
|---|---|---|
| 1. Select a quiz topic | `index.html`, `js/home.js` | Topic cards are built from `js/data.js`; each links to `quiz.html?topic=<id>` and shows your best score |
| 2. Answer multiple-choice questions | `quiz.html`, `js/quiz.js` | One question at a time, progress bar, Previous/Next; Next stays disabled until an answer is picked; question and option order are shuffled |
| 3. Calculate and display the final score | `results.html`, `js/results.js` | Shows score, percentage, a feedback message, and best score (saved in `localStorage`) |
| 4. Review correct and incorrect answers | `results.html`, `js/results.js` | Lists every question with your answer, marks it Correct/Incorrect, and shows the right answer when you missed it |
| 5. Restart or choose a new quiz | `results.html` | "Restart Quiz" reloads the same topic; "Choose a New Quiz" goes home |

### Project Structure
```
index.html      Home / Topic Selection
quiz.html       Quiz Question Page
results.html    Results / Review Page
styles.css      Shared styles
js/data.js      Question bank (6 topics, 5 questions each)
js/common.js    Shared helpers (shuffle, storage, element creation)
js/home.js      Builds the topic cards
js/quiz.js      Runs the quiz
js/results.js   Shows the score and answer review
```

### Adding a Topic
Add an object to `QUIZ_DATA` in `js/data.js`. `answer` is the index of the correct option:
```js
{ id: "music", name: "Music", icon: "🎵", description: "Songs and artists.",
  questions: [{ question: "…", options: ["A", "B", "C", "D"], answer: 0 }] }
```
