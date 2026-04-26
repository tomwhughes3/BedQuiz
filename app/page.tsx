"use client";

import { useState } from "react";

type Question = {
  q: string;
  choices: string[];
  answer: number;
};

const QUESTIONS: Question[] = [
  {
    q: "What stage of sleep is associated with vivid dreaming?",
    choices: ["Stage 1 NREM", "Stage 2 NREM", "Stage 3 NREM (deep sleep)", "REM"],
    answer: 3,
  },
  {
    q: "Roughly how many hours of sleep do most adults need per night?",
    choices: ["3–4", "5–6", "7–9", "10–12"],
    answer: 2,
  },
  {
    q: "Which hormone, released in the evening, signals that it's time to sleep?",
    choices: ["Cortisol", "Melatonin", "Adrenaline", "Insulin"],
    answer: 1,
  },
  {
    q: "What is the recommended bedroom temperature range for good sleep?",
    choices: ["10–13°C", "15–19°C", "22–25°C", "26–30°C"],
    answer: 1,
  },
  {
    q: "Which of these is generally NOT recommended close to bedtime?",
    choices: ["Reading a book", "Dim lighting", "Scrolling on your phone", "A warm shower"],
    answer: 2,
  },
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = QUESTIONS[index];

  function pick(i: number) {
    if (selected !== null) return;
    setSelected(i);
    if (i === current.answer) setScore((s) => s + 1);
  }

  function next() {
    if (index + 1 >= QUESTIONS.length) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  return (
    <main>
      <h1>BedQuiz</h1>
      <p className="tagline">A short quiz about sleep.</p>

      <div className="card">
        {done ? (
          <>
            <p className="score">
              You scored {score} / {QUESTIONS.length}
            </p>
            <button className="primary" onClick={restart}>
              Try again
            </button>
          </>
        ) : (
          <>
            <p className="progress">
              Question {index + 1} of {QUESTIONS.length}
            </p>
            <p className="question">{current.q}</p>
            <div className="choices">
              {current.choices.map((c, i) => {
                let cls = "choice";
                if (selected !== null) {
                  if (i === current.answer) cls += " correct";
                  else if (i === selected) cls += " wrong";
                }
                return (
                  <button
                    key={i}
                    className={cls}
                    onClick={() => pick(i)}
                    disabled={selected !== null}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <button className="primary" onClick={next}>
                {index + 1 >= QUESTIONS.length ? "See result" : "Next"}
              </button>
            )}
          </>
        )}
      </div>
    </main>
  );
}
