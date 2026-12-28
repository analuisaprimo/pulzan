import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

type QuizOption = {
  label: string;
  points: number;
};

type QuizQuestion = {
  prompt: string;
  options: QuizOption[];
};

const questions: QuizQuestion[] = [
  {
    prompt: "Como você acompanha seu orçamento mensal?",
    options: [
      { label: "Anoto receitas e despesas e reviso com frequência.", points: 0 },
      { label: "Acompanho por alto ou reviso de vez em quando.", points: 1 },
      { label: "Raramente acompanho os valores.", points: 2 },
      { label: "Ainda não sei dizer.", points: 1 },
    ],
  },
  {
    prompt: "Ao pagar suas despesas recorrentes, o que costuma acontecer?",
    options: [
      { label: "Pago no prazo sem apertar outras contas.", points: 0 },
      { label: "Pago no prazo, mas preciso reorganizar o mês.", points: 1 },
      { label: "Às vezes atraso ou recorro a crédito.", points: 2 },
      { label: "Varia bastante de um mês para outro.", points: 1 },
    ],
  },
  {
    prompt: "Como está sua reserva para imprevistos?",
    options: [
      { label: "Tenho uma reserva que cobre alguns meses.", points: 0 },
      { label: "Estou formando minha reserva.", points: 1 },
      { label: "Ainda não tenho uma reserva.", points: 2 },
      { label: "Não sei estimar agora.", points: 1 },
    ],
  },
  {
    prompt: "Em um mês típico, como seus gastos se comparam à sua renda?",
    options: [
      { label: "Gasto menos do que recebo e guardo uma parte.", points: 0 },
      { label: "Os valores ficam próximos.", points: 1 },
      { label: "Às vezes gasto mais do que recebo.", points: 2 },
      { label: "Não acompanho o suficiente para comparar.", points: 1 },
    ],
  },
  {
    prompt: "Como você acompanha seus objetivos financeiros?",
    options: [
      { label: "Tenho metas e acompanho meu progresso.", points: 0 },
      { label: "Tenho metas, mas ainda sem um plano regular.", points: 1 },
      { label: "Ainda estou decidindo por onde começar.", points: 1 },
      { label: "Estou revendo minhas prioridades.", points: 1 },
    ],
  },
];

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Autoavaliação financeira — PULZAN" },
      {
        name: "description",
        content:
          "Responda a cinco perguntas e receba um resumo educativo sobre seus hábitos financeiros.",
      },
    ],
  }),
  component: FinancialQuiz,
});

function FinancialQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | undefined)[]>(() =>
    questions.map(() => undefined),
  );
  const [showResult, setShowResult] = useState(false);
  const currentQuestion = questions[step];
  const selectedOption = answers[step];
  const score = answers.reduce<number>((total, optionIndex, questionIndex) => {
    if (optionIndex === undefined) return total;
    return total + (questions[questionIndex]?.options[optionIndex]?.points ?? 0);
  }, 0);
  const result =
    score <= 3
      ? {
          title: "Você relata alguns hábitos de organização.",
          description:
            "Continue acompanhando o que já funciona e ajuste seu planejamento quando suas circunstâncias mudarem.",
          nextStep: "Uma revisão mensal das despesas pode ajudar a manter essa clareza.",
        }
      : score <= 6
        ? {
            title: "Há pontos que podem ganhar mais clareza.",
            description:
              "Pequenos passos podem ajudar: acompanhar os gastos, planejar as contas ou definir uma meta de reserva.",
            nextStep: "Escolha um desses temas para começar, no ritmo que fizer sentido para você.",
          }
        : {
            title: "Pode valer a pena revisar alguns hábitos financeiros.",
            description:
              "Suas respostas apontam temas que talvez mereçam atenção, como orçamento, contas recorrentes ou reserva para imprevistos.",
            nextStep: "Comece por um ponto de cada vez; você não precisa resolver tudo hoje.",
          };

  function chooseOption(optionIndex: number) {
    setAnswers((previous) =>
      previous.map((answer, answerIndex) => (answerIndex === step ? optionIndex : answer)),
    );
  }

  function restartQuiz() {
    setStep(0);
    setAnswers(questions.map(() => undefined));
    setShowResult(false);
  }

  return (
    <div className="pulzan-site pulzan-quiz-site">
      <header className="pulzan-quiz-header">
        <a className="pulzan-quiz-logo" href="/" aria-label="PULZAN — início">
          <img src="/pulzan-wordmark.png" alt="" />
        </a>
        <a className="pulzan-quiz-back-link" href="/">
          <ArrowLeft size={16} /> Voltar ao site
        </a>
      </header>

      <main className="pulzan-quiz-main">
        <p className="pulzan-section-eyebrow">Autoavaliação financeira</p>
        <h1>Uma pausa para olhar suas finanças com clareza.</h1>
        <p className="pulzan-quiz-intro">
          Responda cinco perguntas sobre organização, contas, reserva e objetivos. No final, você
          recebe um resumo educativo, sem julgamentos.
        </p>

        {showResult ? (
          <section className="pulzan-quiz-card pulzan-quiz-result" aria-live="polite">
            <span className="pulzan-quiz-result-icon" aria-hidden="true">
              <Check size={23} />
            </span>
            <p className="pulzan-quiz-step">Seu resumo</p>
            <h2>{result.title}</h2>
            <p>{result.description}</p>
            <p>{result.nextStep}</p>
            <p className="pulzan-quiz-disclaimer">
              Este resultado considera apenas suas respostas. Não é diagnóstico nem aconselhamento
              financeiro individual. Suas respostas não são salvas.
            </p>
            <a
              className="pulzan-button"
              href="https://pay.kiwify.com.br/NPlJqQq"
              target="_blank"
              rel="noreferrer"
            >
              Conhecer o curso <ArrowRight size={16} />
            </a>
            <button className="pulzan-quiz-restart" type="button" onClick={restartQuiz}>
              Refazer autoavaliação
            </button>
          </section>
        ) : (
          currentQuestion && (
            <section className="pulzan-quiz-card" aria-labelledby="quiz-question">
              <div className="pulzan-quiz-progress-row">
                <span className="pulzan-quiz-step">
                  Pergunta {step + 1} de {questions.length}
                </span>
                <span className="pulzan-quiz-progress-count">
                  {Math.round(((step + 1) / questions.length) * 100)}%
                </span>
              </div>
              <div
                className="pulzan-quiz-progress"
                role="progressbar"
                aria-label="Progresso do quiz"
                aria-valuemin={1}
                aria-valuemax={questions.length}
                aria-valuenow={step + 1}
              >
                <span style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
              </div>
              <h2 id="quiz-question">{currentQuestion.prompt}</h2>
              <fieldset className="pulzan-quiz-options">
                <legend className="sr-only">Escolha uma resposta</legend>
                {currentQuestion.options.map((option, optionIndex) => (
                  <label
                    className={`pulzan-quiz-option${selectedOption === optionIndex ? " is-selected" : ""}`}
                    key={option.label}
                  >
                    <input
                      type="radio"
                      name={`question-${step}`}
                      value={optionIndex}
                      checked={selectedOption === optionIndex}
                      onChange={() => chooseOption(optionIndex)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </fieldset>
              <div className="pulzan-quiz-actions">
                {step > 0 ? (
                  <button
                    className="pulzan-button pulzan-button-outline"
                    type="button"
                    onClick={() => setStep((current) => current - 1)}
                  >
                    <ArrowLeft size={16} /> Voltar
                  </button>
                ) : (
                  <span />
                )}
                <button
                  className="pulzan-button"
                  type="button"
                  disabled={selectedOption === undefined}
                  onClick={() => {
                    if (step === questions.length - 1) {
                      setShowResult(true);
                    } else {
                      setStep((current) => current + 1);
                    }
                  }}
                >
                  {step === questions.length - 1 ? "Ver meu resumo" : "Próxima pergunta"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </section>
          )
        )}

        <p className="pulzan-quiz-privacy">
          Nenhum dado bancário ou pessoal é solicitado. Suas respostas ficam apenas nesta sessão.
        </p>
      </main>
    </div>
  );
}
