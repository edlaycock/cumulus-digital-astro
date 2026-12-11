import { AnimatePresence, motion } from "framer-motion";

/* "Are you being seen online?": six quick questions shown while ChatGPT
   answers. The keys and answers match the app's public_audit_report.QUIZ;
   the answers go to Cumulus with the report request. */

export type QuizAnswer = "yes" | "no" | "unsure";
export type QuizAnswers = Record<string, QuizAnswer>;

export const QUIZ: { key: string; question: string; service: string; help: string }[] = [
  { key: "maps", question: "Do you show in the top 3 on Google Maps for your main service?",
    service: "Local SEO", help: "Get into the Google Maps top 3 in every town you cover." },
  { key: "website", question: "Is your website less than 3 years old, fast, and easy to use on a phone?",
    service: "Website rebuild", help: "A fast, modern site with a page for every service and town, built for Google and AI search." },
  { key: "enquiries", question: "Does your website bring you enquiries every week?",
    service: "More enquiries", help: "Clear calls to action, quote forms and tracking, so visitors become enquiries." },
  { key: "google_ads", question: "Are you running Google Ads?",
    service: "Google Ads", help: "Local search ads that bring enquiries this month, managed to a budget." },
  { key: "social_ads", question: "Are you advertising on Facebook or Instagram?",
    service: "Facebook & Instagram", help: "Show your finished work to local homeowners before they search." },
  { key: "reviews", question: "Have you had 10 or more new Google reviews in the last year?",
    service: "Reviews", help: "An automatic review request after every job: Google and ChatGPT both weigh reviews." },
];

export const gaps = (answers: QuizAnswers) => QUIZ.filter((q) => answers[q.key] === "no" || answers[q.key] === "unsure");

export default function VisibilityQuiz({ answers, onAnswer }: {
  answers: QuizAnswers; onAnswer: (key: string, answer: QuizAnswer) => void;
}) {
  const next = QUIZ.find((q) => !answers[q.key]);
  const done = QUIZ.length - QUIZ.filter((q) => !answers[q.key]).length;
  const seen = QUIZ.filter((q) => answers[q.key] === "yes").length;

  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <p className="audit-eyebrow">While you wait</p>
      <h3 id="quiz-title">Are you being seen online?</h3>
      <AnimatePresence mode="wait">
        {next ? (
          <motion.div key={next.key} className="quiz__q" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
            <p className="audit-small">Question {done + 1} of {QUIZ.length}</p>
            <p className="quiz__text">{next.question}</p>
            <div className="quiz__buttons">
              <button type="button" className="btn btn--primary" onClick={() => onAnswer(next.key, "yes")}>Yes</button>
              <button type="button" className="btn btn--outline" onClick={() => onAnswer(next.key, "no")}>No</button>
              <button type="button" className="btn btn--outline" onClick={() => onAnswer(next.key, "unsure")}>Not sure</button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="result" className="quiz__result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <p className="audit-score">You're seen in <strong>{seen}</strong> of {QUIZ.length} places customers look</p>
            <QuizHelp answers={answers} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function QuizHelp({ answers }: { answers: QuizAnswers }) {
  const missing = gaps(answers);
  if (!missing.length) {
    return <p className="audit-help">You're covering the basics. Your AI visibility report shows the next step.</p>;
  }
  return (
    <>
      <p className="audit-help">Where Cumulus Digital can help straight away:</p>
      <ul className="quiz__help">
        {missing.map((q) => <li key={q.key}><strong>{q.service}</strong>: {q.help}</li>)}
      </ul>
    </>
  );
}
