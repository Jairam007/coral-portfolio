import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function StyleQuiz() {
  const questions = [
    { q: "Which atmosphere feels most like you?", a: ["Warm & organic", "Minimal & calm", "Bold & artistic", "Classic & refined"] },
    {
      q: "A perfect afternoon at home looks like…",
      a: ["A slow lunch with friends", "A good book and quiet", "Music, colour and making", "A long, familiar ritual"],
    },
    { q: "Which finish draws you in?", a: ["Hand-finished timber", "Pale, honed stone", "Colourful glazed ceramic", "Polished wood and brass"] },
    { q: "Choose a landscape.", a: ["A shaded garden", "A quiet coastline", "An artist’s studio", "An old country house"] },
    { q: "What should a room give you?", a: ["A sense of ease", "Room to breathe", "A point of view", "A sense of belonging"] },
  ];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  if (step >= questions.length) {
    const counts = [0, 0, 0, 0];
    answers.forEach((answer) => counts[answer]++);
    const style = ["Modern Organic", "Quiet Minimal", "Expressive Contemporary", "Modern Classic"][counts.indexOf(Math.max(...counts))];
    return (
      <div className="quiz-result">
        <span className="eyebrow">YOUR DESIGN INSTINCT</span>
        <h3>{style}</h3>
        <p>A starting point, not a rulebook. Let’s make it your own.</p>
        <Link to="/consultation" className="text-link">
          Bring it to life <ArrowRight size={15} />
        </Link>
        <button
          className="quiz-reset"
          onClick={() => {
            setAnswers([]);
            setStep(0);
          }}
        >
          Start again
        </button>
      </div>
    );
  }
  const question = questions[step];
  return (
    <div className="quiz-card">
      <div className="quiz-progress">
        <span>
          0{step + 1} / 0{questions.length}
        </span>
        <div>
          <i style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
        </div>
      </div>
      <h3>{question.q}</h3>
      <div className="quiz-answers">
        {question.a.map((answer, index) => (
          <button
            key={answer}
            onClick={() => {
              setAnswers([...answers, index]);
              setStep(step + 1);
            }}
          >
            <span>0{String.fromCharCode(65 + index)}</span>
            {answer}
            <ArrowRight size={15} />
          </button>
        ))}
      </div>
    </div>
  );
}
