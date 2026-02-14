"use client";

import { useState, useCallback } from "react";
import FloatingHearts from "./components/FloatingHearts";
import Quiz from "./components/Quiz";
import ResultReveal from "./components/ResultReveal";

type Stage = "quiz" | "result";

export default function Home() {
  const [stage, setStage] = useState<Stage>("quiz");

  const handleQuizComplete = useCallback(() => {
    setStage("result");
  }, []);

  return (
    <>
      <FloatingHearts />
      <div className="page-container">
        {stage === "quiz" && <Quiz onComplete={handleQuizComplete} />}
        {stage === "result" && <ResultReveal />}
      </div>
    </>
  );
}
