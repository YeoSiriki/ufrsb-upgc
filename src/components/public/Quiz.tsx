"use client";
import { useState } from "react";
import type { QuestionQuiz } from "@/content/quiz";

export function Quiz({ questions }: { questions: QuestionQuiz[] }) {
  const [i, setI] = useState(0);
  const [choix, setChoix] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const fini = i >= questions.length;
  const q = questions[i];

  if (fini) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="rounded-3xl border-2 border-bleu p-8 text-center" role="status">
        <p className="text-sm font-semibold text-slate-600">Votre score</p>
        <p className="text-6xl font-black text-rouge mt-2">{`${score} / ${questions.length}`}</p>
        <p className="mt-3 text-lg">{pct >= 80 ? "Excellent ! Partagez vos connaissances autour de vous." : pct >= 50 ? "Bien ! Quelques notions à revoir dans nos rubriques." : "Continuez à vous informer : nos rubriques sont là pour vous aider."}</p>
        <button type="button" onClick={() => { setI(0); setScore(0); setChoix(null); }} className="mt-6 rounded-full bg-bleu text-white px-6 py-3 font-bold">Recommencer le quiz</button>
      </div>
    );
  }
  return (
    <div className="rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
      {/* Textes en une seule chaîne : une page traduite par Google ne se mettrait plus à jour sinon */}
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>{`Question ${i + 1} / ${questions.length} · ${q.type === "qcm" ? "Choix multiple" : "Vrai ou faux"}`}</span>
        <span>{`Score : ${score}`}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-slate-100" aria-hidden="true"><div className="h-2 rounded-full bg-rouge transition-all" style={{ width: `${(i / questions.length) * 100}%` }} /></div>
      <h2 className="mt-6 text-2xl font-extrabold text-bleu-fonce">{q.question}</h2>
      <div className="mt-6 grid gap-3">
        {q.choix.map((c, k) => {
          const etat = choix === null ? "" : k === q.bonne ? "border-vert bg-vert-clair" : k === choix ? "border-rouge bg-rouge-clair" : "opacity-60";
          return (
            <button key={k} type="button" disabled={choix !== null} onClick={() => { setChoix(k); if (k === q.bonne) setScore(score + 1); }}
              className={`text-left min-h-12 rounded-xl border-2 border-slate-200 px-4 py-3 font-semibold hover:border-bleu ${etat}`}>{c}</button>
          );
        })}
      </div>
      {choix !== null && (
        <div className="mt-6" role="status">
          <p className={`font-extrabold ${choix === q.bonne ? "text-vert-fonce" : "text-rouge"}`}>{choix === q.bonne ? "Bonne réponse !" : "Mauvaise réponse."}</p>
          <p className="mt-1">{q.explication}</p>
          <button type="button" onClick={() => { setI(i + 1); setChoix(null); }} className="mt-4 rounded-full bg-bleu text-white px-6 py-3 font-bold">{i + 1 < questions.length ? "Question suivante →" : "Voir mon score"}</button>
        </div>
      )}
    </div>
  );
}
