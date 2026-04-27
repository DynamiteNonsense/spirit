// Exercises for NLP Path Course
const { useState, useEffect, useRef } = React;

// --- QUIZ ---
const QuizExercise = ({ data, onComplete, alreadyDone }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(alreadyDone || false);
  const q = data.questions[idx];
  const total = data.questions.length;
  const score = Object.values(answers).filter(Boolean).length;

  const handleSelect = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setAnswers(prev => ({ ...prev, [idx]: i === q.correct }));
  };

  const handleNext = () => {
    if (idx < total - 1) { setIdx(idx + 1); setSelected(null); }
    else { setDone(true); if (!alreadyDone) onComplete(); }
  };

  if (done) return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>{score === total ? '🏆' : score >= total / 2 ? '⭐' : '📚'}</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, color: C.cyan, marginBottom: 8 }}>
        {score === total ? 'Превосходно!' : score >= total / 2 ? 'Хороший результат!' : 'Продолжайте практиковать'}
      </div>
      <div style={{ color: C.muted, fontSize: 15, marginBottom: 20 }}>Правильных ответов: {score} из {total}</div>
      {!alreadyDone && <div style={{ color: C.amber, fontSize: 14 }}>✦ Опыт начислен</div>}
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <span style={{ fontSize: 13, color: C.muted }}>Вопрос {idx + 1} из {total}</span>
        <div style={{ display: 'flex', gap: 5 }}>
          {data.questions.map((_, i) => (
            <div key={i} style={{ width: 28, height: 6, borderRadius: 3, background: i < idx ? (answers[i] ? C.cyan : '#ef4444') : i === idx ? 'rgba(0,245,212,0.4)' : 'rgba(255,255,255,0.1)' }} />
          ))}
        </div>
      </div>

      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, color: C.text, lineHeight: 1.4, marginBottom: 22 }}>{q.question}</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {q.options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = i === q.correct;
          let bg = 'rgba(255,255,255,0.04)';
          let border = 'rgba(255,255,255,0.1)';
          let color = C.text;
          if (selected !== null) {
            if (isCorrect) { bg = 'rgba(0,245,212,0.12)'; border = C.cyan; color = C.cyan; }
            else if (isSelected && !isCorrect) { bg = 'rgba(239,68,68,0.12)'; border = '#ef4444'; color = '#ef4444'; }
          }
          return (
            <div key={i} onClick={() => handleSelect(i)} style={{
              padding: '0.85rem 1.1rem', borderRadius: 10,
              border: `1.5px solid ${border}`, background: bg, color,
              cursor: selected !== null ? 'default' : 'pointer',
              transition: 'all 0.2s ease', fontSize: 14, lineHeight: 1.5,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', border: `1.5px solid ${border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0, color }}>
                {selected !== null && isCorrect ? '✓' : selected !== null && isSelected && !isCorrect ? '✗' : String.fromCharCode(65 + i)}
              </span>
              {opt}
            </div>
          );
        })}
      </div>

      {selected !== null && (
        <div style={{ marginTop: 16, padding: '1rem 1.1rem', background: selected === q.correct ? 'rgba(0,245,212,0.07)' : 'rgba(239,68,68,0.07)', borderRadius: 10, border: `1px solid ${selected === q.correct ? 'rgba(0,245,212,0.25)' : 'rgba(239,68,68,0.25)'}`, animation: 'fadeInUp 0.25s ease' }}>
          <div style={{ fontWeight: 700, color: selected === q.correct ? C.cyan : '#ef4444', marginBottom: 5, fontSize: 14 }}>
            {selected === q.correct ? '✓ Верно!' : '✗ Не совсем...'}
          </div>
          <p style={{ color: C.text, fontSize: 14, lineHeight: 1.6 }}>{q.explanation}</p>
          <div style={{ marginTop: 10, textAlign: 'right' }}>
            <Btn onClick={handleNext} variant="primary" small>{idx < total - 1 ? 'Следующий вопрос →' : 'Завершить квиз →'}</Btn>
          </div>
        </div>
      )}
    </div>
  );
};

// --- METAMODEL TRAINER ---
const MetamodelTrainer = ({ data, onComplete, alreadyDone }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(alreadyDone || false);
  const [score, setScore] = useState(0);
  const p = data.phrases[idx];
  const total = data.phrases.length;

  const handleSelect = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === p.correct) setScore(s => s + 1);
  };
  const handleNext = () => {
    if (idx < total - 1) { setIdx(idx + 1); setSelected(null); }
    else { setDone(true); if (!alreadyDone) onComplete(); }
  };

  if (done) return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>{score >= total * 0.8 ? '🧠' : '📖'}</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: C.cyan, marginBottom: 8 }}>
        {score >= total * 0.8 ? 'Метамодель освоена!' : 'Хорошая практика!'}
      </div>
      <div style={{ color: C.muted, fontSize: 14, marginBottom: 16 }}>Правильно определено: {score} из {total}</div>
      {!alreadyDone && <div style={{ color: C.amber, fontSize: 14 }}>✦ Опыт начислен</div>}
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, fontSize: 13, color: C.muted }}>
        <span>Фраза {idx + 1} из {total}</span>
        <span>Определи тип нарушения</span>
      </div>

      <div style={{ padding: '1.25rem', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: 12, marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: '#8b5cf6', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Высказывание</div>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, color: C.text, fontStyle: 'italic' }}>«{p.phrase}»</div>
      </div>

      <div style={{ fontSize: 13, color: C.muted, marginBottom: 10 }}>Это пример...</div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
        {p.options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = i === p.correct;
          let style = { padding: '0.65rem 1.1rem', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: selected !== null ? 'default' : 'pointer', transition: 'all 0.2s', border: '1.5px solid', fontFamily: 'Nunito' };
          if (selected === null) {
            Object.assign(style, { background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.15)', color: C.text });
          } else if (isCorrect) {
            Object.assign(style, { background: 'rgba(0,245,212,0.15)', borderColor: C.cyan, color: C.cyan });
          } else if (isSelected) {
            Object.assign(style, { background: 'rgba(239,68,68,0.12)', borderColor: '#ef4444', color: '#ef4444' });
          } else {
            Object.assign(style, { background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)', color: C.muted });
          }
          return <button key={i} onClick={() => handleSelect(i)} style={style}>{opt}</button>;
        })}
      </div>

      {selected !== null && (
        <div style={{ animation: 'fadeInUp 0.25s ease' }}>
          <div style={{ padding: '1rem 1.1rem', background: 'rgba(21,26,58,0.8)', borderRadius: 10, border: `1px solid ${selected === p.correct ? 'rgba(0,245,212,0.25)' : 'rgba(239,68,68,0.2)'}`, marginBottom: 12 }}>
            <div style={{ fontWeight: 700, color: selected === p.correct ? C.cyan : '#ef4444', marginBottom: 6 }}>
              {selected === p.correct ? '✓ Верно — ' + p.type : '✗ Это ' + p.type}
            </div>
            <p style={{ color: C.text, fontSize: 14, lineHeight: 1.6, marginBottom: 10 }}>{p.explanation}</p>
            <div style={{ padding: '0.7rem 0.9rem', background: 'rgba(0,245,212,0.06)', borderRadius: 8, border: '1px solid rgba(0,245,212,0.2)' }}>
              <div style={{ fontSize: 11, color: C.cyan, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Уточняющий вопрос</div>
              <div style={{ fontStyle: 'italic', color: C.text, fontSize: 14 }}>«{p.clarifyingQuestion}»</div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <Btn onClick={handleNext} variant="primary" small>{idx < total - 1 ? 'Следующая фраза →' : 'Завершить →'}</Btn>
          </div>
        </div>
      )}
    </div>
  );
};

// --- REP SYSTEM EXERCISE ---
const RepSystemExercise = ({ data, onComplete, alreadyDone }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(alreadyDone || false);
  const [score, setScore] = useState(0);
  const p = data.phrases[idx];
  const total = data.phrases.length;
  const systems = ['V', 'A', 'K', 'Ad'];
  const sysColors = { V: '#0ea5e9', A: '#8b5cf6', K: '#10b981', Ad: '#f5a623' };
  const sysNames = { V: 'Визуальная', A: 'Аудиальная', K: 'Кинестетическая', Ad: 'Ауд.-Дигитальная' };

  const handleSelect = (s) => {
    if (selected) return;
    setSelected(s);
    if (s === p.system) setScore(sc => sc + 1);
  };
  const handleNext = () => {
    if (idx < total - 1) { setIdx(idx + 1); setSelected(null); }
    else { setDone(true); if (!alreadyDone) onComplete(); }
  };

  if (done) return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>{score >= total * 0.8 ? '👁️' : '🎯'}</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: C.cyan, marginBottom: 8 }}>
        {score >= total * 0.8 ? 'Калибровка развита!' : 'Хорошая практика!'}
      </div>
      <div style={{ color: C.muted, fontSize: 14, marginBottom: 16 }}>Правильно: {score} из {total}</div>
      {!alreadyDone && <div style={{ color: C.amber, fontSize: 14 }}>✦ Опыт начислен</div>}
    </div>
  );

  return (
    <div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 14 }}>Фраза {idx + 1} из {total} — определи ведущую репрезентативную систему</div>
      <div style={{ padding: '1.25rem', background: 'rgba(21,26,58,0.7)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, marginBottom: 20 }}>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 21, color: C.text, fontStyle: 'italic' }}>«{p.phrase}»</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
        {systems.map(s => {
          const isSelected = selected === s;
          const isCorrect = s === p.system;
          let bg = 'rgba(255,255,255,0.04)', border = 'rgba(255,255,255,0.12)', color = C.text;
          if (selected) {
            if (isCorrect) { bg = `${sysColors[s]}20`; border = sysColors[s]; color = sysColors[s]; }
            else if (isSelected) { bg = 'rgba(239,68,68,0.1)'; border = '#ef4444'; color = '#ef4444'; }
            else { color = C.muted; }
          }
          return (
            <button key={s} onClick={() => handleSelect(s)} style={{
              padding: '0.85rem', borderRadius: 10, border: `1.5px solid ${border}`,
              background: bg, color, cursor: selected ? 'default' : 'pointer',
              fontFamily: 'Nunito', fontWeight: 700, fontSize: 15, transition: 'all 0.2s',
            }}>
              <div style={{ fontSize: 20, marginBottom: 2 }}>
                {{ V: '👁️', A: '👂', K: '🤲', Ad: '💭' }[s]}
              </div>
              <div style={{ fontSize: 13 }}>{s}</div>
              <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.7 }}>{sysNames[s]}</div>
            </button>
          );
        })}
      </div>
      {selected && (
        <div style={{ padding: '1rem 1.1rem', background: 'rgba(21,26,58,0.85)', borderRadius: 10, border: `1px solid ${selected === p.system ? 'rgba(0,245,212,0.25)' : 'rgba(239,68,68,0.2)'}`, animation: 'fadeInUp 0.25s ease', marginBottom: 12 }}>
          <div style={{ fontWeight: 700, color: selected === p.system ? C.cyan : '#ef4444', marginBottom: 5 }}>
            {selected === p.system ? '✓ Верно!' : `✗ Это ${sysNames[p.system]} (${p.system})`}
          </div>
          <p style={{ color: C.text, fontSize: 14, lineHeight: 1.6 }}>{p.explanation}</p>
          <div style={{ marginTop: 10, textAlign: 'right' }}>
            <Btn onClick={handleNext} variant="primary" small>{idx < total - 1 ? 'Следующая →' : 'Завершить →'}</Btn>
          </div>
        </div>
      )}
    </div>
  );
};

// --- GUIDED MEDITATION ---
const GuidedMeditation = ({ data, onComplete, alreadyDone }) => {
  const [started, setStarted] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(alreadyDone || false);
  const intervalRef = useRef(null);
  const step = data.steps[stepIdx];

  const startStep = (idx) => {
    setStepIdx(idx);
    setTimeLeft(data.steps[idx].duration);
    setRunning(true);
  };

  useEffect(() => {
    if (running && timeLeft > 0) {
      intervalRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (running && timeLeft === 0) {
      setRunning(false);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, timeLeft]);

  const handleNext = () => {
    if (stepIdx < data.steps.length - 1) startStep(stepIdx + 1);
    else { setDone(true); if (!alreadyDone) onComplete(); }
  };

  if (done) return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>🌟</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: C.cyan, marginBottom: 8 }}>Практика завершена</div>
      <p style={{ color: C.muted, fontSize: 14, maxWidth: 340, margin: '0 auto 16px' }}>Запишите свои наблюдения. Что вы заметили? Какие субмодальности оказались наиболее значимыми?</p>
      {!alreadyDone && <div style={{ color: C.amber, fontSize: 14 }}>✦ Опыт начислен</div>}
    </div>
  );

  if (!started) return (
    <div style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
      <div style={{ fontSize: 40, marginBottom: 16 }}>🧘</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, color: C.text, marginBottom: 12 }}>{data.intro}</div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
        {data.steps.map((s, i) => (
          <div key={i} style={{ fontSize: 12, color: C.muted, padding: '4px 10px', background: 'rgba(255,255,255,0.04)', borderRadius: 20, border: '1px solid rgba(255,255,255,0.08)' }}>
            {i + 1}. {s.duration}с
          </div>
        ))}
      </div>
      <Btn onClick={() => { setStarted(true); startStep(0); }} variant="filled">Начать практику</Btn>
    </div>
  );

  const pct = step ? ((step.duration - timeLeft) / step.duration) * 100 : 100;
  const circumference = 2 * Math.PI * 54;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', marginBottom: 20 }}>
        <svg width={128} height={128} viewBox="0 0 128 128">
          <circle cx={64} cy={64} r={54} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={6} />
          <circle cx={64} cy={64} r={54} fill="none" stroke={C.cyan} strokeWidth={6}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (pct / 100) * circumference}
            strokeLinecap="round"
            transform="rotate(-90 64 64)"
            style={{ transition: 'stroke-dashoffset 1s linear', filter: `drop-shadow(0 0 8px ${C.cyan}88)` }}
          />
          <text x={64} y={62} textAnchor="middle" fill={C.cyan} fontSize={28} fontWeight={700} fontFamily="Nunito">{timeLeft}</text>
          <text x={64} y={80} textAnchor="middle" fill={C.muted} fontSize={11} fontFamily="Nunito">секунд</text>
        </svg>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 6 }}>Шаг {stepIdx + 1} из {data.steps.length}</div>
      </div>

      <div style={{ padding: '1.25rem', background: 'rgba(0,245,212,0.06)', border: '1px solid rgba(0,245,212,0.2)', borderRadius: 12, marginBottom: 20, textAlign: 'center' }}>
        <p style={{ color: C.text, fontSize: 16, lineHeight: 1.7, fontStyle: 'italic' }}>{step.instruction}</p>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
        <Btn onClick={() => setRunning(r => !r)} variant="ghost" small>{running ? '⏸ Пауза' : '▶ Продолжить'}</Btn>
        <Btn onClick={handleNext} variant={timeLeft === 0 ? 'filled' : 'primary'} small>
          {stepIdx < data.steps.length - 1 ? 'Следующий шаг →' : 'Завершить ✓'}
        </Btn>
      </div>
    </div>
  );
};

// --- FLASHCARDS ---
const FlashcardsExercise = ({ data, onComplete, alreadyDone }) => {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState(new Set());
  const [done, setDone] = useState(alreadyDone || false);
  const card = data.cards[idx];

  const handleFlip = () => setFlipped(f => !f);
  const handleNext = () => {
    const newSeen = new Set(seen).add(idx);
    setSeen(newSeen);
    if (idx < data.cards.length - 1) { setIdx(idx + 1); setFlipped(false); }
    else if (!alreadyDone) { setDone(true); onComplete(); }
    else { setDone(true); }
  };
  const handlePrev = () => { if (idx > 0) { setIdx(idx - 1); setFlipped(false); } };

  if (done && !alreadyDone) return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>🃏</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, color: C.cyan, marginBottom: 8 }}>Все карточки изучены!</div>
      <div style={{ color: C.muted, fontSize: 14, marginBottom: 16 }}>Просмотрено: {data.cards.length} из {data.cards.length}</div>
      <div style={{ color: C.amber, fontSize: 14 }}>✦ Опыт начислен</div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 12, color: C.muted }}>
        <span>Карточка {idx + 1} из {data.cards.length}</span>
        <span style={{ color: C.cyan }}>{seen.size} изучено</span>
      </div>

      <div onClick={handleFlip} style={{
        minHeight: 180, borderRadius: 14, cursor: 'pointer',
        position: 'relative', overflow: 'hidden',
        background: flipped ? 'rgba(0,245,212,0.08)' : 'rgba(139,92,246,0.1)',
        border: `1.5px solid ${flipped ? 'rgba(0,245,212,0.3)' : 'rgba(139,92,246,0.3)'}`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '1.5rem', textAlign: 'center',
        transition: 'background 0.3s, border-color 0.3s',
        boxShadow: flipped ? `0 0 25px rgba(0,245,212,0.1)` : `0 0 25px rgba(139,92,246,0.1)`,
      }}>
        <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: flipped ? C.cyan : '#8b5cf6', marginBottom: 14 }}>
          {flipped ? '↩ Определение' : '↻ Термин — нажмите, чтобы перевернуть'}
        </div>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: flipped ? 17 : 24, color: C.text, lineHeight: 1.55 }}>
          {flipped ? card.back : card.front}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, alignItems: 'center' }}>
        <Btn onClick={handlePrev} disabled={idx === 0} variant="ghost" small>← Назад</Btn>
        <div style={{ display: 'flex', gap: 5 }}>
          {data.cards.map((_, i) => (
            <div key={i} style={{
              width: 8, height: 8, borderRadius: '50%',
              background: seen.has(i) ? C.cyan : i === idx ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.15)',
            }} />
          ))}
        </div>
        <Btn onClick={handleNext} variant={idx === data.cards.length - 1 ? 'filled' : 'primary'} small>
          {idx === data.cards.length - 1 ? 'Готово ✓' : 'Далее →'}
        </Btn>
      </div>
    </div>
  );
};

// --- SLEIGHT OF MOUTH ---
const SleightOfMouthTrainer = ({ data, onComplete, alreadyDone }) => {
  const [beliefIdx, setBeliefIdx] = useState(0);
  const [active, setActive] = useState(null);
  const [seen, setSeen] = useState(new Set());
  const [done, setDone] = useState(alreadyDone || false);
  const belief = data.beliefs[beliefIdx];
  const total = data.beliefs.length;

  const handlePattern = (key) => {
    setActive(key);
    setSeen(prev => new Set(prev).add(`${beliefIdx}-${key}`));
  };

  const handleNext = () => {
    if (beliefIdx < total - 1) { setBeliefIdx(beliefIdx + 1); setActive(null); }
    else { setDone(true); if (!alreadyDone) onComplete(); }
  };

  const allSeen = belief.patterns.every(p => seen.has(`${beliefIdx}-${p.key}`));

  if (done) return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>🎭</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: C.cyan, marginBottom: 8 }}>Ловкость речи освоена!</div>
      <p style={{ color: C.muted, fontSize: 14 }}>Вы изучили все паттерны рефрейминга.</p>
      {!alreadyDone && <div style={{ marginTop: 12, color: C.amber, fontSize: 14 }}>✦ Опыт начислен</div>}
    </div>
  );

  const sel = active ? belief.patterns.find(p => p.key === active) : null;

  return (
    <div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 14 }}>Убеждение {beliefIdx + 1} из {total} — выберите паттерн рефрейминга</div>
      <div style={{ padding: '1.2rem 1.4rem', background: 'rgba(245,166,35,0.08)', border: `1px solid ${C.borderAmber}`, borderRadius: 12, marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: C.amber, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Ограничивающее убеждение</div>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 21, color: C.text, fontStyle: 'italic' }}>«{belief.belief}»</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
        {belief.patterns.map(p => {
          const isSeen = seen.has(`${beliefIdx}-${p.key}`);
          const isActive = active === p.key;
          return (
            <button key={p.key} onClick={() => handlePattern(p.key)} style={{
              padding: '0.75rem 1rem', borderRadius: 10, textAlign: 'left', cursor: 'pointer',
              background: isActive ? 'rgba(139,92,246,0.18)' : isSeen ? 'rgba(0,245,212,0.06)' : 'rgba(255,255,255,0.04)',
              border: `1.5px solid ${isActive ? '#8b5cf6' : isSeen ? 'rgba(0,245,212,0.3)' : 'rgba(255,255,255,0.1)'}`,
              transition: 'all 0.2s', fontFamily: 'Nunito',
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: isActive ? '#8b5cf6' : isSeen ? C.cyan : C.text, marginBottom: 2 }}>{p.name}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{p.desc}</div>
              {isSeen && !isActive && <div style={{ fontSize: 11, color: C.cyan, marginTop: 2 }}>✓ изучено</div>}
            </button>
          );
        })}
      </div>

      {sel && (
        <div style={{ padding: '1rem 1.2rem', background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: 12, marginBottom: 14, animation: 'fadeInUp 0.2s ease' }}>
          <div style={{ fontSize: 11, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>{sel.name}</div>
          <div style={{ fontStyle: 'italic', color: C.text, fontSize: 15, lineHeight: 1.65 }}>«{sel.example}»</div>
        </div>
      )}

      {allSeen && (
        <div style={{ textAlign: 'right' }}>
          <Btn onClick={handleNext} variant="filled" small>
            {beliefIdx < total - 1 ? 'Следующее убеждение →' : 'Завершить →'}
          </Btn>
        </div>
      )}
    </div>
  );
};

// --- METAPROGRAM EXERCISE ---
const MetaProgramExercise = ({ data, onComplete, alreadyDone }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(alreadyDone || false);
  const p = data.phrases[idx];
  const total = data.phrases.length;

  const handleSelect = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === p.correct) setScore(s => s + 1);
  };
  const handleNext = () => {
    if (idx < total - 1) { setIdx(idx + 1); setSelected(null); }
    else { setDone(true); if (!alreadyDone) onComplete(); }
  };

  if (done) return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>🧩</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: C.cyan, marginBottom: 8 }}>
        {score >= total * 0.8 ? 'Метапрограммы освоены!' : 'Хорошая практика!'}
      </div>
      <div style={{ color: C.muted, fontSize: 14, marginBottom: 16 }}>Правильно: {score} из {total}</div>
      {!alreadyDone && <div style={{ color: C.amber, fontSize: 14 }}>✦ Опыт начислен</div>}
    </div>
  );

  return (
    <div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 14 }}>Описание {idx + 1} из {total} — определи метапрограмму</div>
      <div style={{ padding: '1.2rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 12, marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Описание поведения</div>
        <div style={{ color: C.text, fontSize: 15, lineHeight: 1.65 }}>{p.description}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
        {p.options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = i === p.correct;
          let bg = 'rgba(255,255,255,0.04)', border = 'rgba(255,255,255,0.12)', color = C.text;
          if (selected !== null) {
            if (isCorrect) { bg = 'rgba(0,245,212,0.12)'; border = C.cyan; color = C.cyan; }
            else if (isSelected) { bg = 'rgba(239,68,68,0.1)'; border = '#ef4444'; color = '#ef4444'; }
            else { color = C.muted; }
          }
          return (
            <button key={i} onClick={() => handleSelect(i)} style={{
              padding: '0.7rem 1rem', borderRadius: 10, border: `1.5px solid ${border}`,
              background: bg, color, cursor: selected !== null ? 'default' : 'pointer',
              fontFamily: 'Nunito', fontSize: 14, textAlign: 'left', transition: 'all 0.2s',
            }}>{opt}</button>
          );
        })}
      </div>
      {selected !== null && (
        <div style={{ padding: '0.9rem 1.1rem', background: 'rgba(21,26,58,0.85)', borderRadius: 10, border: `1px solid ${selected === p.correct ? 'rgba(0,245,212,0.25)' : 'rgba(239,68,68,0.2)'}`, animation: 'fadeInUp 0.2s ease', marginBottom: 10 }}>
          <div style={{ fontWeight: 700, color: selected === p.correct ? C.cyan : '#ef4444', marginBottom: 5 }}>
            {selected === p.correct ? '✓ Верно!' : `✗ Это: ${p.options[p.correct]}`}
          </div>
          <p style={{ color: C.text, fontSize: 14, lineHeight: 1.6 }}>{p.explanation}</p>
          <div style={{ marginTop: 10, textAlign: 'right' }}>
            <Btn onClick={handleNext} variant="primary" small>{idx < total - 1 ? 'Следующее →' : 'Завершить →'}</Btn>
          </div>
        </div>
      )}
    </div>
  );
};

// --- PRESUPPOSITIONS CARDS ---
const PresuppositionsCards = ({ data, onComplete, alreadyDone }) => {
  const [expanded, setExpanded] = useState(null);
  const [seen, setSeen] = useState(new Set());
  const [done, setDone] = useState(alreadyDone || false);

  const handleExpand = (i) => {
    setExpanded(expanded === i ? null : i);
    setSeen(prev => new Set(prev).add(i));
  };

  const allSeen = data.cards.every((_, i) => seen.has(i));

  const handleComplete = () => { setDone(true); if (!alreadyDone) onComplete(); };

  if (done) return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>🔥</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: C.amber, marginBottom: 8 }}>Предпосылки усвоены!</div>
      {!alreadyDone && <div style={{ color: C.amber, fontSize: 14 }}>✦ Опыт начислен</div>}
    </div>
  );

  return (
    <div>
      <p style={{ color: C.muted, fontSize: 14, marginBottom: 18 }}>Нажмите на карточку, чтобы раскрыть предпосылку. Раскройте все, чтобы продолжить.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        {data.cards.map((card, i) => {
          const isOpen = expanded === i;
          const isSeen = seen.has(i);
          return (
            <div key={i} onClick={() => handleExpand(i)} style={{
              borderRadius: 12, cursor: 'pointer', transition: 'all 0.3s ease',
              background: isOpen ? 'rgba(245,158,11,0.1)' : isSeen ? 'rgba(245,158,11,0.05)' : 'rgba(255,255,255,0.03)',
              border: `1.5px solid ${isOpen ? 'rgba(245,158,11,0.5)' : isSeen ? 'rgba(245,158,11,0.25)' : 'rgba(255,255,255,0.1)'}`,
              boxShadow: isOpen ? '0 0 20px rgba(245,158,11,0.12)' : 'none',
              overflow: 'hidden',
            }}>
              <div style={{ padding: '0.9rem 1.1rem', display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>{card.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: isOpen ? C.amber : isSeen ? 'rgba(245,158,11,0.8)' : C.text, fontSize: 15, fontFamily: 'Nunito' }}>{card.title}</div>
                  <div style={{ fontSize: 12, color: C.muted, fontStyle: 'italic', marginTop: 2 }}>{card.quote}</div>
                </div>
                <span style={{ color: C.muted, fontSize: 16, transition: 'transform 0.3s', transform: isOpen ? 'rotate(90deg)' : 'none' }}>›</span>
              </div>
              {isOpen && (
                <div style={{ padding: '0 1.1rem 1rem', animation: 'fadeInUp 0.2s ease' }}>
                  <div style={{ height: 1, background: 'rgba(245,158,11,0.2)', marginBottom: 12 }} />
                  <p style={{ color: C.text, fontSize: 14, lineHeight: 1.7, marginBottom: 10 }}>{card.description}</p>
                  {card.practice && (
                    <div style={{ padding: '0.6rem 0.9rem', background: 'rgba(0,245,212,0.06)', borderRadius: 8, border: '1px solid rgba(0,245,212,0.2)', fontSize: 13, color: C.cyan, fontStyle: 'italic' }}>
                      💭 {card.practice}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {allSeen && (
        <div style={{ textAlign: 'right' }}>
          <Btn onClick={handleComplete} variant="filled">Продолжить ✓</Btn>
        </div>
      )}
    </div>
  );
};

// --- META-QUESTIONING EXERCISE ---
const MetaQuestioningExercise = ({ data, onComplete, alreadyDone }) => {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState(alreadyDone || false);
  const scenario = data.scenarios[idx];

  const toggle = (key) => {
    if (checked) return;
    setAnswers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCheck = () => setChecked(true);

  const handleNext = () => {
    if (idx < data.scenarios.length - 1) {
      setIdx(idx + 1); setAnswers({}); setChecked(false);
    } else {
      setDone(true); if (!alreadyDone) onComplete();
    }
  };

  const hasSelected = Object.values(answers).some(Boolean);

  if (done) return (
    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, color: C.cyan, marginBottom: 8 }}>Метавопрошание освоено!</div>
      {!alreadyDone && <div style={{ color: C.amber, fontSize: 14 }}>✦ Опыт начислен</div>}
    </div>
  );

  return (
    <div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 14 }}>Сценарий {idx + 1} из {data.scenarios.length}</div>
      <div style={{ padding: '1rem 1.2rem', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: 12, marginBottom: 18 }}>
        <div style={{ fontSize: 11, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Ситуация</div>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 19, color: C.text, fontStyle: 'italic' }}>«{scenario.situation}»</div>
      </div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 10 }}>Отметьте вопросы уровня МАСТЕРА (метавопросы):</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
        {scenario.questions.map((q, i) => {
          const key = `q${i}`;
          const isSelected = !!answers[key];
          const isMaster = q.isMaster;
          let border = 'rgba(255,255,255,0.1)', bg = 'rgba(255,255,255,0.03)', color = C.text;
          if (checked) {
            if (isMaster) { border = 'rgba(0,245,212,0.5)'; bg = 'rgba(0,245,212,0.08)'; color = C.cyan; }
            else if (isSelected) { border = 'rgba(239,68,68,0.4)'; bg = 'rgba(239,68,68,0.07)'; color = '#ef4444'; }
            else { color = C.muted; }
          } else if (isSelected) {
            border = 'rgba(245,158,11,0.5)'; bg = 'rgba(245,158,11,0.08)'; color = C.amber;
          }
          return (
            <div key={i} onClick={() => toggle(key)} style={{
              padding: '0.75rem 1rem', borderRadius: 10, border: `1.5px solid ${border}`,
              background: bg, color, cursor: checked ? 'default' : 'pointer',
              display: 'flex', alignItems: 'flex-start', gap: 10, transition: 'all 0.2s', fontSize: 14, lineHeight: 1.5,
            }}>
              <div style={{ width: 18, height: 18, borderRadius: 4, border: `1.5px solid ${border}`, flexShrink: 0, marginTop: 1,
                background: isSelected ? (checked ? (isMaster ? C.cyan : '#ef4444') : C.amber) : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#0a0e27', fontWeight: 700,
              }}>
                {isSelected && (checked ? (isMaster ? '✓' : '✗') : '✓')}
              </div>
              {q.text}
            </div>
          );
        })}
      </div>
      {!checked ? (
        <Btn onClick={handleCheck} disabled={!hasSelected} variant="primary">Проверить →</Btn>
      ) : (
        <div style={{ animation: 'fadeInUp 0.25s ease' }}>
          <div style={{ padding: '0.9rem 1.1rem', background: 'rgba(21,26,58,0.85)', borderRadius: 10, border: '1px solid rgba(0,245,212,0.25)', marginBottom: 12 }}>
            <div style={{ fontWeight: 700, color: C.cyan, marginBottom: 6 }}>Вопросы мастера — это метавопросы</div>
            <p style={{ color: C.text, fontSize: 14, lineHeight: 1.65 }}>{scenario.explanation}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <Btn onClick={handleNext} variant="filled" small>{idx < data.scenarios.length - 1 ? 'Следующий сценарий →' : 'Завершить →'}</Btn>
          </div>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { QuizExercise, MetamodelTrainer, RepSystemExercise, GuidedMeditation, FlashcardsExercise, SleightOfMouthTrainer, MetaProgramExercise, PresuppositionsCards, MetaQuestioningExercise });
