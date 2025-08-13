import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, RotateCcw, Share2 } from "lucide-react"

const QUESTIONS = [
  { q: "Partner traci pracę i ma trudniejszy okres. Co robisz?",
    a: [
      { label: "Szukam kogoś bogatszego.", points: 0 },
      { label: "Pocieszam, ale tnę wspólne plany.", points: 1 },
      { label: "Wspieram i razem szukamy rozwiązań.", points: 2 },
    ],
  },
  { q: "Jak reagujesz na odmienną opinię?",
    a: [
      { label: "Wyzywam i eskaluję kłótnię.", points: 0 },
      { label: "Dyskutuję, ale w emocjach.", points: 1 },
      { label: "Słucham i spokojnie przedstawiam swoją perspektywę.", points: 2 },
    ],
  },
  { q: "Co jest dla Ciebie kluczowe w relacji?",
    a: [
      { label: "Wygląd i kasa.", points: 0 },
      { label: "Komfort i bezpieczeństwo.", points: 1 },
      { label: "Lojalność, szacunek, wsparcie.", points: 2 },
    ],
  },
  { q: "Gdy ktoś Cię krytykuje…",
    a: [
      { label: "Drama i kara ciszą.", points: 0 },
      { label: "Przeżywam, ale analizuję.", points: 1 },
      { label: "Wyciągam wnioski bez napinki.", points: 2 },
    ],
  },
  { q: "Partner zapomina o rocznicy. Twoja reakcja?",
    a: [
      { label: "Trzaskam drzwiami, obrażam się.", points: 0 },
      { label: "Mała drama i odpuszczam.", points: 1 },
      { label: "Mówię o tym spokojnie, bez awantury.", points: 2 },
    ],
  },
  { q: "Sukcesy innych kobiet…",
    a: [
      { label: "Zazdroszczę i podkopuję.", points: 0 },
      { label: "Gryzie mnie to, ale gratuluję.", points: 1 },
      { label: "Szanuję i wspieram.", points: 2 },
    ],
  },
  { q: "Czym jest wierność?",
    a: [
      { label: "Jak nikt nie wie – nie szkodzi.", points: 0 },
      { label: "Zdrady nie, flirty tak.", points: 1 },
      { label: "Zero zdrad i flirtów – pełne oddanie.", points: 2 },
    ],
  },
  { q: "Partner ma pasję zajmującą sporo czasu. Co robisz?",
    a: [
      { label: "Zabrania mu, ma być ze mną.", points: 0 },
      { label: "Toleruję, ale mam pretensje.", points: 1 },
      { label: "Szanuję i wspieram, rozwijam też swoje.", points: 2 },
    ],
  },
  { q: "Pomoc komuś bez korzyści dla Ciebie?",
    a: [
      { label: "Odmawiam, szkoda czasu.", points: 0 },
      { label: "Zależy od humoru.", points: 1 },
      { label: "Pomagam jeśli mogę, bez oczekiwań.", points: 2 },
    ],
  },
  { q: "W relacji pojawia się poważny problem. Co dalej?",
    a: [
      { label: "Znikam lub szukam nowej osoby.", points: 0 },
      { label: "Rozmawiam, ale z wyrzutami.", points: 1 },
      { label: "Szukam rozwiązań i walczę o związek.", points: 2 },
    ],
  },
]

const BANDS = [
  { id: "red", label: "CZERWONA FLAGA", range: [0,7], color: "bg-red-500", text: "Egocentryzm, brak lojalności i słabe kompetencje emocjonalne. To nie rokuje." },
  { id: "yellow", label: "ŻÓŁTA STREFA", range: [8,14], color: "bg-yellow-500", text: "Coś tam jest, ale potrzeba pracy nad dojrzałością i priorytetami." },
  { id: "green", label: "ZIELONA — PARTNERKA NA MEDAL", range: [15,20], color: "bg-emerald-500", text: "Mądra, lojalna, z wartościami. Solidny materiał na długofalowy związek." },
]

export default function App() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(-1))
  const [name, setName] = useState("")
  const score = useMemo(() => answers.reduce((sum, aIdx, i) => aIdx>=0 ? sum + QUESTIONS[i].a[aIdx].points : sum, 0), [answers])
  const band = useMemo(() => BANDS.find(b => score >= b.range[0] && score <= b.range[1]) || BANDS[0], [score])
  const progress = Math.round((Math.min(step, QUESTIONS.length) / QUESTIONS.length) * 100)
  const canNext = step < QUESTIONS.length && answers[step] !== -1

  const handlePick = (qIdx, aIdx) => {
    const next = answers.slice()
    next[qIdx] = aIdx
    setAnswers(next)
  }

  const reset = () => {
    setAnswers(Array(QUESTIONS.length).fill(-1))
    setStep(0)
    setName("")
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6">
      <div className="w-full max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-900/70 backdrop-blur-xl shadow-2xl">
        <div className="p-6 border-b border-zinc-800">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Wartości &gt; Wygląd — Test</h1>
            <span className="text-xs px-2 py-1 rounded-full bg-zinc-800">{progress}%</span>
          </div>
          <p className="text-sm text-zinc-400 mt-2">
            10 pytań. Ostre kryteria. Wynik: <span className="text-zinc-200">Czerwona</span> / <span className="text-zinc-200">Żółta</span> / <span className="text-zinc-200">Zielona</span>.
          </p>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {step < QUESTIONS.length ? (
              <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                {step === 0 && (
                  <div className="flex gap-3 items-center">
                    <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Imię (opcjonalnie)"
                      className="px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-64"/>
                    <div className="text-xs text-zinc-500">Nie zapisujemy odpowiedzi.</div>
                  </div>
                )}
                <div className="space-y-4">
                  <div className="text-lg font-semibold">{step+1}. {QUESTIONS[step].q}</div>
                  <div className="grid gap-3">
                    {QUESTIONS[step].a.map((opt, i) => {
                      const active = answers[step] === i
                      return (
                        <button key={i} onClick={() => handlePick(step, i)}
                          className={`text-left rounded-2xl border px-4 py-3 transition ${active ? "border-emerald-400 bg-emerald-400/10" : "border-zinc-700 hover:border-zinc-500"}`}>
                          <div className="flex items-center gap-2">
                            {active ? <Check className="h-4 w-4" /> : <span className="inline-block h-4 w-4 rounded-full border border-zinc-600" />}
                            <span>{opt.label}</span>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div key="sum" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm uppercase tracking-wider text-zinc-400">Wynik {name ? `dla ${name}` : ""}</div>
                    <div className="text-3xl font-extrabold mt-1">{score} / 20</div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${band.color} text-white`}>{band.label}</span>
                </div>
                <p className="text-zinc-300">{band.text}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="rounded-xl border border-zinc-800 p-3">
                    <div className="font-semibold mb-1">Jak czytać wynik?</div>
                    <ul className="list-disc list-inside text-zinc-400 space-y-1">
                      <li><span className="text-zinc-200">0–7</span> — Czerwona flaga.</li>
                      <li><span className="text-zinc-200">8–14</span> — Żółta strefa.</li>
                      <li><span className="text-zinc-200">15–20</span> — Zielona.</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-zinc-800 p-3">
                    <div className="font-semibold mb-1">Co dalej?</div>
                    <ul className="list-disc list-inside text-zinc-400 space-y-1">
                      <li>Przegadaj wątpliwe odpowiedzi 1:1.</li>
                      <li>Stawiaj wartości nad wyglądem.</li>
                      <li>Bez dramy: rozmawiaj o faktach.</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-zinc-800 p-3">
                    <div className="font-semibold mb-1">Uwaga</div>
                    <div className="text-zinc-400">To szybki filtr, nie wyrok. Decyzje podejmuj po czasie i rozmowie.</div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-6 border-t border-zinc-800 flex items-center justify-between gap-3">
          <div className="text-xs text-zinc-500">Krok {Math.min(step+1, QUESTIONS.length)} z {QUESTIONS.length}</div>
          <div className="flex gap-2">
            {step > 0 && step <= QUESTIONS.length && (
              <button onClick={()=>setStep(s=>Math.max(0, s-1))}
                className="px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 hover:bg-zinc-700">Wstecz</button>
            )}
            {step < QUESTIONS.length && (
              <button onClick={()=>{ if (canNext) setStep(s=>s+1) }} disabled={!canNext}
                className={`px-3 py-2 rounded-xl ${canNext ? "bg-emerald-600 hover:bg-emerald-500" : "bg-zinc-700 cursor-not-allowed"}`}>
                Dalej
              </button>
            )}
            {step === QUESTIONS.length && (
              <>
                <button onClick={reset} className="px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 flex items-center gap-2">
                  <RotateCcw className="h-4 w-4" /> Jeszcze raz
                </button>
                <button onClick={()=>{
                  if (navigator.share) navigator.share({ title: "Wartości > Wygląd — Test", text: "Sprawdź swój wynik", url: window.location.href })
                  else alert("Skopiuj link z paska przeglądarki.")
                }} className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 flex items-center gap-2">
                  <Share2 className="h-4 w-4" /> Udostępnij
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
