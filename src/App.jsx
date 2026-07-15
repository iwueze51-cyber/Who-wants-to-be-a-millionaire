import { useEffect, useMemo, useState } from "react";

import "./App.css";
import Trivia from "./components/Trivia";
import Timer from "./components/Timer";
import Start from "./components/Start";

function App() {
  const [username, setUsername] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [stop, setStop] = useState(false);
  const [earned, setEarned] = useState("₦ 0");

  const data = [
    {
      id: 1,
      question: "Rolex is a company that specializes in what type of product?",
      answers: [
        { text: "Phones", correct: false },
        { text: "Watches", correct: true },
        { text: "Food", correct: false },
        { text: "Cosmetics", correct: false },
      ],
    },
    {
      id: 2,
      question: "Who is the current President of Nigeria?",
      answers: [
        { text: "Bola Ahmed Tinubu", correct: true },
        { text: "Peter Obi", correct: false },
        { text: "Goodluck Jonathan", correct: false },
        { text: "Umaru Musa Yar'Adua", correct: false },
      ],
    },
    {
      id: 3,
      question: "Which planet is known as the Red Planet?",
      answers: [
        { text: "Earth", correct: false },
        { text: "Mars", correct: true },
        { text: "Venus", correct: false },
        { text: "Jupiter", correct: false },
      ],
    },
    {
      id: 4,
      question: "What is the capital city of Nigeria?",
      answers: [
        { text: "Lagos", correct: false },
        { text: "Abuja", correct: true },
        { text: "Port Harcourt", correct: false },
        { text: "Kano", correct: false },
      ],
    },
    {
      id: 5,
      question: "How many days are there in a leap year?",
      answers: [
        { text: "365", correct: false },
        { text: "366", correct: true },
        { text: "364", correct: false },
        { text: "367", correct: false },
      ],
    },
    {
      id: 6,
      question: "Which programming language is mainly used with React?",
      answers: [
        { text: "Python", correct: false },
        { text: "JavaScript", correct: true },
        { text: "Java", correct: false },
        { text: "C++", correct: false },
      ],
    },
    {
      id: 7,
      question: "Which ocean is the largest in the world?",
      answers: [
        { text: "Atlantic Ocean", correct: false },
        { text: "Indian Ocean", correct: false },
        { text: "Pacific Ocean", correct: true },
        { text: "Arctic Ocean", correct: false },
      ],
    },
    {
      id: 8,
      question: "Which animal is known as the King of the Jungle?",
      answers: [
        { text: "Tiger", correct: false },
        { text: "Lion", correct: true },
        { text: "Elephant", correct: false },
        { text: "Leopard", correct: false },
      ],
    },
    {
      id: 9,
      question: "HTML stands for?",
      answers: [
        { text: "Hyper Text Markup Language", correct: true },
        { text: "High Text Machine Language", correct: false },
        { text: "Hyper Tool Multi Language", correct: false },
        { text: "Home Text Markup Language", correct: false },
      ],
    },
    {
      id: 10,
      question: "Which gas do plants absorb from the atmosphere?",
      answers: [
        { text: "Oxygen", correct: false },
        { text: "Carbon Dioxide", correct: true },
        { text: "Nitrogen", correct: false },
        { text: "Hydrogen", correct: false },
      ],
    },
    {
      id: 11,
      question: "How many continents are there in the world?",
      answers: [
        { text: "5", correct: false },
        { text: "6", correct: false },
        { text: "7", correct: true },
        { text: "8", correct: false },
      ],
    },
    {
      id: 12,
      question: "Which company developed Windows operating system?",
      answers: [
        { text: "Apple", correct: false },
        { text: "Microsoft", correct: true },
        { text: "Google", correct: false },
        { text: "IBM", correct: false },
      ],
    },
    {
      id: 13,
      question: "What is the chemical symbol for Gold?",
      answers: [
        { text: "Ag", correct: false },
        { text: "Au", correct: true },
        { text: "Gd", correct: false },
        { text: "Go", correct: false },
      ],
    },
    {
      id: 14,
      question: "How many players are on a football team on the field?",
      answers: [
        { text: "9", correct: false },
        { text: "10", correct: false },
        { text: "11", correct: true },
        { text: "12", correct: false },
      ],
    },
    {
      id: 15,
      question: "Which HTML tag is used to create a hyperlink?",
      answers: [
        { text: "<link>", correct: false },
        { text: "<a>", correct: true },
        { text: "<href>", correct: false },
        { text: "<url>", correct: false },
      ],
    },
  ];
  const moneyPyramid = useMemo(
    () =>
      [
        { id: 1, amount: "₦ 100" },
        { id: 2, amount: "₦ 200" },
        { id: 3, amount: "₦ 300" },
        { id: 4, amount: "₦ 500" },
        { id: 5, amount: "₦ 1000" },
        { id: 6, amount: "₦ 2000" },
        { id: 7, amount: "₦ 4000" },
        { id: 8, amount: "₦ 8000" },
        { id: 9, amount: "₦ 16000" },
        { id: 10, amount: "₦ 32000" },
        { id: 11, amount: "₦ 64000" },
        { id: 12, amount: "₦ 125000" },
        { id: 13, amount: "₦ 250000" },
        { id: 14, amount: "₦ 500000" },
        { id: 15, amount: "₦ 1000000" },
      ].reverse(),
    []
  );

  useEffect(() => {
    questionNumber > 1 &&
      setEarned(moneyPyramid.find((m) => m.id === questionNumber - 1).amount);
  }, [moneyPyramid, questionNumber]);
  return (
    <div className="app">
      {username ? (
        <>
          <div className="main">
            {stop ? (
              <h1 className="endText">{username}  You earned: {earned}</h1>
            ) : (
              <>
                <div className="top">
                  <div className="timer">
                    <Timer setStop={setStop} questionNumber={questionNumber} />
                  </div>
                </div>

                <div className="bottom">
                  <Trivia
                    data={data}
                    setTimeOut
                    setStop={setStop}
                    questionNumber={questionNumber}
                    setQuestionNumber={setQuestionNumber}
                  />
                </div>
              </>
            )}
          </div>

          <div className="pyramid">
            <ul className="moneyList">
              {moneyPyramid.map((m) => (
                <li
                  key={m.id}
                  className={
                    questionNumber === m.id
                      ? "moneyListItem active"
                      : "moneyListItem"
                  }
                >
                  <span className="moneyListItemNumber">{m.id}</span>
                  <span className="moneyListItemAmount">{m.amount}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <Start setUsername={setUsername} />
      )}
    </div>
  );
}

export default App;
