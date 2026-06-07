import { useState } from "react";
import {
  FaBrain,
  FaRandom,
  FaCheckCircle,
  FaTimesCircle,
  FaRedo,
  FaTrophy,
} from "react-icons/fa";
import { QUESTIONS } from "./questions.js";
import "./App.css";

// Massivni tasodifiy aralashtirib, dastlabki `count` ta savolni qaytaradi
function pickRandomQuestions(allQuestions, count) {
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

const QUIZ_SIZE = 5;

export default function App() {
  // started: test boshlanganmi, quiz: tanlangan 5 ta savol
  const [started, setStarted] = useState(false);
  const [quiz, setQuiz] = useState([]);
  // answers: { [savol indeksi]: tanlangan variant }
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  function generateQuiz() {
    setQuiz(pickRandomQuestions(QUESTIONS, QUIZ_SIZE));
    setAnswers({});
    setFinished(false);
    setStarted(true);
  }

  function selectAnswer(qIndex, option) {
    if (finished) return; // tugagandan keyin o'zgartirib bo'lmaydi
    setAnswers((prev) => ({ ...prev, [qIndex]: option }));
  }

  // Score system: to'g'ri javoblar sonini hisoblaymiz
  const score = quiz.reduce(
    (total, q, i) => (answers[i] === q.correct ? total + 1 : total),
    0
  );

  const allAnswered =
    quiz.length > 0 && Object.keys(answers).length === quiz.length;

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <FaBrain className="header__icon" />
          <h1 className="header__title">Quiz Generator</h1>
          <p className="header__subtitle">
            Har safar {QUIZ_SIZE} ta tasodifiy savol
          </p>
        </header>

        {!started && (
          <div className="intro">
            <p className="intro__text">
              Bilimingizni sinab ko'ring! Tugmani bosing va {QUIZ_SIZE} ta
              tasodifiy savolga javob bering.
            </p>
            <button className="btn btn--primary" onClick={generateQuiz}>
              <FaRandom /> Generate Quiz
            </button>
          </div>
        )}

        {started && (
          <>
            {finished && (
              <div className="result">
                <FaTrophy className="result__icon" />
                <p className="result__score">
                  Natija: <strong>{score}</strong> / {quiz.length}
                </p>
                <p className="result__msg">
                  {score === quiz.length
                    ? "Ajoyib! Hammasi to'g'ri 🎉"
                    : score >= quiz.length / 2
                    ? "Yaxshi natija! 👍"
                    : "Yana harakat qiling! 💪"}
                </p>
              </div>
            )}

            <ol className="questions">
              {quiz.map((q, qIndex) => (
                <li key={qIndex} className="question">
                  <h3 className="question__text">{q.question}</h3>
                  <div className="options">
                    {q.options.map((option) => {
                      const selected = answers[qIndex] === option;
                      const isCorrect = option === q.correct;

                      let cls = "option";
                      if (finished) {
                        if (isCorrect) cls += " option--correct";
                        else if (selected) cls += " option--wrong";
                      } else if (selected) {
                        cls += " option--selected";
                      }

                      return (
                        <button
                          key={option}
                          className={cls}
                          onClick={() => selectAnswer(qIndex, option)}
                          disabled={finished}
                        >
                          <span>{option}</span>
                          {finished && isCorrect && <FaCheckCircle />}
                          {finished && selected && !isCorrect && (
                            <FaTimesCircle />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ol>

            <div className="actions">
              {!finished ? (
                <button
                  className="btn btn--primary"
                  onClick={() => setFinished(true)}
                  disabled={!allAnswered}
                >
                  {allAnswered
                    ? "Natijani ko'rish"
                    : `Barcha savollarga javob bering (${
                        Object.keys(answers).length
                      }/${quiz.length})`}
                </button>
              ) : (
                <button className="btn btn--secondary" onClick={generateQuiz}>
                  <FaRedo /> Yangi test
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
