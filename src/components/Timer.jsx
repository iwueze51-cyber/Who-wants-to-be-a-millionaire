import React, { useEffect, useState } from "react";
import play from "../assets/play.mp3";


export default function Timer({ setStop, questionNumber }) {
  const [timer, setTimer] = useState(30);
  useEffect(() => {
    if (timer === 0) {
      const timeout = new Audio("/sounds/timeout.mp3");
      timeout.play();
      return setStop(true);
    }
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [setStop, timer]);


  useEffect(() => {
    setTimer(30);
  }, [questionNumber]);
  return timer;
  <div>Timer</div>;
}
