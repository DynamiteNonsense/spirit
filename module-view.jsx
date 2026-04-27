// Module View — renders steps based on type
const { useState, useEffect, useRef } = React;

const EXERCISE_COMPONENTS = {
  quiz: QuizExercise,
  metamodel: MetamodelTrainer,
  repSystem: RepSystemExercise,
  guided: GuidedMeditation,
  flashcards: FlashcardsExercise,
  sleightOfMouth: SleightOfMouthTrainer,
  metaProgram: MetaProgramExercise,
  presuppositions: PresuppositionsCards,
  metaQuestioning: MetaQuestioningExercise,
};

// ── Вопрос мастера ──────────────────────────────────────────────
const MasterQuestion = ({ question }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      style={{
        marginTop: 20, padding: '0.6rem 1rem',
        borderLeft: '2px solid rgba(0,245,212,0.35)',
        background: open ? 'rgba(0,245,212,0.06)' : 'transparent',
        borderRadius: '0 8px 8px 0',
        transition: 'all 0.25s ease',
        cursor: 'default',
      }}
    >
      <div style={{ fontSize: 11, color: 'rgba(0,245,212,0.5)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>
        🔍 Вопрос мастера
      </div>
      <div style={{ fontStyle: 'italic', color: open ? 'rgba(0,245,212,0.85)' : 'rgba(0,245,212,0.5)', fontSize: 14, lineHeight: 1.6, transition: 'color 0.25s' }}>
        {question}
      </div>
    </div>
  );
};

// ── Manifesto step ───────────────────────────────────────────────
const ManifestoStep = ({ step, dispatch, moduleId, stepIndex, completedSteps }) => {
  const [lineIdx, setLineIdx] = useState(0);
  const [done, setDone] = useState(false);
  const timerRef = useRef(null);
  const lines = step.lines || [];
  const alreadyDone = !!completedSteps[`${moduleId}_${stepIndex}`];

  useEffect(() => {
    if (alreadyDone) { setLineIdx(lines.length); setDone(true); return; }
    timerRef.current = setInterval(() => {
      setLineIdx(i => {
        if (i >= lines.length - 1) {
          clearInterval(timerRef.current);
          setDone(true);
          dispatch({ type: 'COMPLETE_STEP', moduleId, stepIndex, xp: step.xp || 0 });
          return i;
        }
        return i + 1;
      });
    }, 1400);
    return () => clearInterval(timerRef.current);
  }, []);

  const showAll = () => {
    clearInterval(timerRef.current);
    setLineIdx(lines.length - 1);
    setDone(true);
    if (!alreadyDone) dispatch({ type: 'COMPLETE_STEP', moduleId, stepIndex, xp: step.xp || 0 });
  };

  return (
    <div className="fade-enter">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{ fontSize: 11, padding: '4px 12px', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 20, color: C.amber, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          🔥 Манифест
        </div>
        {!alreadyDone && step.xp && <div style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(245,166,35,0.1)', border: `1px solid ${C.borderAmber}`, borderRadius: 20, color: C.amber }}>+{step.xp} XP</div>}
      </div>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: C.amber, marginBottom: 24 }}>{step.title}</h2>
      <div style={{
        padding: '2rem', borderRadius: 16,
        background: 'linear-gradient(135deg, rgba(30,20,60,0.95), rgba(15,10,35,0.98))',
        border: '1px solid rgba(245,158,11,0.25)',
        boxShadow: '0 0 40px rgba(245,158,11,0.08)',
        minHeight: 280,
      }}>
        {lines.map((line, i) => {
          const visible = i <= lineIdx;
          const isTitle = line.startsWith('**') && line.endsWith('**');
          const isBlank = line === '';
          const text = isTitle ? line.replace(/\*\*/g, '') : line;
          return (
            <div key={i} style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(6px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
              marginBottom: isBlank ? 12 : 4,
            }}>
              {!isBlank && (
                <div style={{
                  fontFamily: isTitle ? 'Cormorant Garamond, serif' : 'Nunito, sans-serif',
                  fontSize: isTitle ? 20 : 15,
                  fontWeight: isTitle ? 700 : 400,
                  color: isTitle ? C.amber : 'rgba(232,230,227,0.88)',
                  lineHeight: 1.7,
                  fontStyle: isTitle ? 'normal' : 'italic',
                }}>
                  {text}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {!done && (
        <div style={{ marginTop: 14, textAlign: 'right' }}>
          <Btn onClick={showAll} variant="ghost" small>Показать всё →</Btn>
        </div>
      )}
    </div>
  );
};

// ── Step renderers ───────────────────────────────────────────────
const TheoryStep = ({ step }) => (
  <div className="fade-enter">
    <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 600, color: C.text, marginBottom: 16, lineHeight: 1.3 }}>
      {step.title}
    </h2>
    <p style={{ color: C.text, fontSize: 15, lineHeight: 1.85, marginBottom: step.highlight ? 0 : 8, opacity: 0.9 }}>
      {step.content}
    </p>
    {step.highlight && <HighlightBox text={step.highlight} />}
    {step.diagram && (
      <div style={{ marginTop: 20 }}>
        <div style={{ fontSize: 11, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Схема</div>
        {React.createElement(DIAGRAMS[step.diagram])}
      </div>
    )}
    {step.masterQuestion && <MasterQuestion question={step.masterQuestion} />}
  </div>
);

const DiagramStep = ({ step }) => {
  const DiagramComp = DIAGRAMS[step.diagramId];
  return (
    <div className="fade-enter">
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600, color: C.text, marginBottom: 6, lineHeight: 1.3 }}>
        {step.title}
      </h2>
      {step.subtitle && <p style={{ fontSize: 13, color: C.muted, marginBottom: 20 }}>{step.subtitle}</p>}
      {DiagramComp ? <DiagramComp /> : <div style={{ color: C.muted }}>Схема не найдена</div>}
    </div>
  );
};

const ExerciseStep = ({ step, onComplete, alreadyDone }) => {
  const ExComp = EXERCISE_COMPONENTS[step.exerciseType];
  const typeLabels = {
    quiz: '📝 Квиз', metamodel: '🔍 Тренажёр метамодели', repSystem: '🧬 Тренажёр систем',
    guided: '🧘 Практика с таймером', flashcards: '🃏 Карточки понятий',
    sleightOfMouth: '🎭 Ловкость речи', metaProgram: '🧩 Метапрограммы',
    presuppositions: '🔥 Предпосылки', metaQuestioning: '🔍 Метавопрошание',
  };
  return (
    <div className="fade-enter">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{ fontSize: 11, padding: '4px 12px', background: 'rgba(0,245,212,0.1)', border: `1px solid ${C.borderCyan}`, borderRadius: 20, color: C.cyan, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {typeLabels[step.exerciseType] || 'Упражнение'}
        </div>
        {!alreadyDone && step.xp && (
          <div style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(245,166,35,0.1)', border: `1px solid ${C.borderAmber}`, borderRadius: 20, color: C.amber }}>
            +{step.xp} XP
          </div>
        )}
        {alreadyDone && <div style={{ fontSize: 11, color: C.cyan }}>✓ Выполнено</div>}
      </div>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: C.text, marginBottom: 20 }}>
        {step.title}
      </h2>
      {ExComp ? (
        <ExComp data={step.data} onComplete={onComplete} alreadyDone={alreadyDone} />
      ) : (
        <div style={{ color: C.muted }}>Компонент не найден: {step.exerciseType}</div>
      )}
    </div>
  );
};

const GuidedStep = ({ step, onComplete, alreadyDone }) => (
  <div className="fade-enter">
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
      <div style={{ fontSize: 11, padding: '4px 12px', background: 'rgba(0,245,212,0.1)', border: `1px solid ${C.borderCyan}`, borderRadius: 20, color: C.cyan, textTransform: 'uppercase', letterSpacing: '0.05em' }}>🧘 Практика с таймером</div>
      {!alreadyDone && step.xp && <div style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(245,166,35,0.1)', border: `1px solid ${C.borderAmber}`, borderRadius: 20, color: C.amber }}>+{step.xp} XP</div>}
      {alreadyDone && <div style={{ fontSize: 11, color: C.cyan }}>✓ Выполнено</div>}
    </div>
    <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: C.text, marginBottom: 20 }}>{step.title}</h2>
    <GuidedMeditation data={step.data} onComplete={onComplete} alreadyDone={alreadyDone} />
  </div>
);

const StubModuleView = ({ module }) => {
  const part = COURSE_DATA.parts.find(p => p.id === module.partId);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 380, textAlign: 'center', padding: '2rem' }}>
      <div style={{ fontSize: 52, marginBottom: 20, opacity: 0.6 }}>{module.emoji}</div>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, color: C.text, marginBottom: 12 }}>{module.title}</h2>
      <p style={{ color: C.muted, fontSize: 15, maxWidth: 420, lineHeight: 1.7, marginBottom: 24 }}>{module.description}</p>
      {part && (
        <div style={{ padding: '0.5rem 1.2rem', background: `${part.color}18`, border: `1px solid ${part.color}44`, borderRadius: 20, fontSize: 12, color: part.color, marginBottom: 24 }}>
          {part.emoji} {part.title}
        </div>
      )}
      <div style={{ padding: '0.8rem 1.5rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: C.muted, fontSize: 14 }}>
        🔒 Этот модуль скоро появится
      </div>
    </div>
  );
};

// ── ModuleView ────────────────────────────────────────────────────
const ModuleView = ({ module, completedSteps, dispatch }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [toast, setToast] = useState(null);

  const steps = (module.isStub || !module.steps || module.steps.length === 0) ? [] : module.steps;

  useEffect(() => { setStepIdx(0); }, [module.id]);

  // Auto-complete theory/diagram steps
  useEffect(() => {
    const s = steps[stepIdx];
    if (!s) return;
    const key = `${module.id}_${stepIdx}`;
    if ((s.type === 'theory' || s.type === 'diagram') && !completedSteps[key]) {
      const t = setTimeout(() => {
        dispatch({ type: 'COMPLETE_STEP', moduleId: module.id, stepIndex: stepIdx, xp: 0 });
      }, 1200);
      return () => clearTimeout(t);
    }
  }, [stepIdx, module.id]);

  if (module.isStub || !module.steps || module.steps.length === 0) {
    return <StubModuleView module={module} />;
  }
  const step = steps[stepIdx];
  const stepKey = `${module.id}_${stepIdx}`;
  const alreadyDone = !!completedSteps[stepKey];

  const handleComplete = () => {
    if (!alreadyDone && step.xp) {
      dispatch({ type: 'COMPLETE_STEP', moduleId: module.id, stepIndex: stepIdx, xp: step.xp });
      setToast(step.xp);
      setTimeout(() => setToast(null), 2200);
    }
  };

  const goNext = () => {
    if (!alreadyDone && (step.type === 'theory' || step.type === 'diagram')) {
      dispatch({ type: 'COMPLETE_STEP', moduleId: module.id, stepIndex: stepIdx, xp: 0 });
    }
    if (stepIdx < steps.length - 1) setStepIdx(stepIdx + 1);
  };

  const goPrev = () => { if (stepIdx > 0) setStepIdx(stepIdx - 1); };

  const completedCount = steps.filter((_, i) => completedSteps[`${module.id}_${i}`]).length;

  const part = COURSE_DATA.parts.find(p => p.id === module.partId);
  const isSpirit = module.partId === 0;

  return (
    <div className="fade-enter" style={{ maxWidth: 720, margin: '0 auto' }}>
      {toast && <XPToast xp={toast} onDone={() => setToast(null)} />}

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        {part && <PartBadge part={part} />}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginTop: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 36 }}>{module.emoji}</span>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, fontWeight: 700,
            color: isSpirit ? C.amber : C.text, lineHeight: 1.1,
            textShadow: isSpirit ? '0 0 30px rgba(245,158,11,0.4)' : 'none',
          }}>{module.title}</h1>
        </div>
        <ProgressBar value={completedCount} max={steps.length} label="Прогресс модуля" color={isSpirit ? C.amber : C.cyan} />
      </div>

      {/* Step content */}
      <GlowCard style={{ minHeight: 340 }} color={isSpirit ? C.amber : C.cyan}>
        {step.type === 'theory' && <TheoryStep step={step} />}
        {step.type === 'diagram' && <DiagramStep step={step} />}
        {step.type === 'exercise' && (
          <ExerciseStep step={step} onComplete={handleComplete} alreadyDone={alreadyDone} />
        )}
        {step.type === 'guided' && (
          <GuidedStep step={step} onComplete={handleComplete} alreadyDone={alreadyDone} />
        )}
        {step.type === 'manifesto' && (
          <ManifestoStep step={step} dispatch={dispatch} moduleId={module.id} stepIndex={stepIdx} completedSteps={completedSteps} />
        )}
        <StepNav
          step={stepIdx} total={steps.length}
          onPrev={goPrev} onNext={goNext}
          isStepDone={alreadyDone || step.type === 'theory' || step.type === 'diagram'}
        />
      </GlowCard>

      {/* Step pills */}
      <div style={{ marginTop: 20, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {steps.map((s, i) => {
          const isDone = !!completedSteps[`${module.id}_${i}`];
          const isCurrent = i === stepIdx;
          const typeEmoji = { theory: '📖', diagram: '🔮', exercise: '✏️', guided: '🧘', manifesto: '🔥' };
          const col = isSpirit ? C.amber : C.cyan;
          return (
            <button key={i} onClick={() => setStepIdx(i)} style={{
              padding: '5px 12px', borderRadius: 20,
              border: `1px solid ${isCurrent ? col : isDone ? col + '60' : 'rgba(255,255,255,0.1)'}`,
              background: isCurrent ? col + '20' : isDone ? col + '10' : 'transparent',
              color: isCurrent ? col : isDone ? col + 'bb' : C.muted,
              fontSize: 12, cursor: 'pointer', fontFamily: 'Nunito', transition: 'all 0.2s',
            }}>
              {typeEmoji[s.type] || '•'} {i + 1}{isDone && ' ✓'}
            </button>
          );
        })}
      </div>
    </div>
  );
};

Object.assign(window, { ModuleView });
