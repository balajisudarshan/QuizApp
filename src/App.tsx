import { quiz } from './questions'
import { useState } from 'react'
const App = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)

  const question = quiz.questions[currentQuestion]

  const handleOption = (isCorrect: boolean, optionScore: number = 0) => {
    if (isCorrect) {
      setScore(prev => prev + optionScore)
    } else if (question.negativeScore) {
      setScore(prev => prev - (question.negativeScore ?? 0))
    }
    setCurrentQuestion(prev => prev + 1)
  }


  if (!question) {
    return <h1>Score : {score}</h1>
  }
  return (
    <div>
      <h1>{quiz.quizName}</h1>
      <h2>{question.title}</h2>
      <h2>{question.negativeScore && `Negative Score : ${question.negativeScore}`}</h2>
      {question.options.map((opt, i) => (
        <button
          key={i}
          onClick={() =>
            handleOption(opt.isCorrect, opt.score)
          }
        >
          {opt.text}
        </button>
      ))}
    </div>
  )
}

export default App