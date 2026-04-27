// UI Components for NLP Path
const { useState, useEffect } = React;

const C = {
  bg: '#0a0e27',
  card: 'rgba(21,26,58,0.92)',
  cardSolid: '#151a3a',
  cyan: '#00f5d4',
  amber: '#f5a623',
  purple: '#8b5cf6',
  green: '#10b981',
  text: '#e8e6e3',
  muted: '#7a7f9a',
  borderCyan: 'rgba(0,245,212,0.25)',
  borderAmber: 'rgba(245,166,35,0.3)',
};

const GlowCard = ({ children, style = {}, color = C.cyan, onClick }) => (
  <div onClick={onClick} style={{
    background: C.card,
    border: `1px solid ${color === C.amber ? C.borderAmber : C.borderCyan}`,
    borderRadius: 16,
    padding: '1.5rem',
    backdropFilter: 'blur(12px)',
    boxShadow: `0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)`,
    cursor: onClick ? 'pointer' : 'default',
    transition: 'all 0.25s ease',
    ...style,
  }}>{children}</div>
);

const Btn = ({ children, onClick, variant = 'primary', disabled, style = {}, small }) => {
  const [hov, setHov] = useState(false);
  const base = {
    border: 'none',
    borderRadius: 10,
    fontFamily: 'Nunito, sans-serif',
    fontWeight: 700,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    padding: small ? '0.45rem 1rem' : '0.75rem 1.75rem',
    fontSize: small ? 13 : 15,
    opacity: disabled ? 0.4 : 1,
    ...style,
  };
  const variants = {
    primary: {
      background: hov && !disabled ? `rgba(0,245,212,0.25)` : `rgba(0,245,212,0.12)`,
      color: C.cyan,
      border: `1.5px solid ${C.borderCyan}`,
      boxShadow: hov && !disabled ? `0 0 20px rgba(0,245,212,0.25)` : 'none',
    },
    amber: {
      background: hov && !disabled ? `rgba(245,166,35,0.25)` : `rgba(245,166,35,0.12)`,
      color: C.amber,
      border: `1.5px solid ${C.borderAmber}`,
      boxShadow: hov && !disabled ? `0 0 20px rgba(245,166,35,0.25)` : 'none',
    },
    ghost: {
      background: 'transparent',
      color: C.muted,
      border: `1px solid rgba(255,255,255,0.1)`,
    },
    filled: {
      background: hov && !disabled ? `rgba(0,245,212,0.9)` : C.cyan,
      color: '#0a0e27',
      border: 'none',
      boxShadow: hov && !disabled ? `0 0 30px rgba(0,245,212,0.5)` : `0 0 15px rgba(0,245,212,0.2)`,
    },
  };
  return (
    <button
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ ...base, ...variants[variant] }}
    >{children}</button>
  );
};

const ProgressBar = ({ value, max = 100, color = C.cyan, height = 6, label, style = {} }) => {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div style={style}>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 12, color: C.muted }}>
          <span>{label}</span><span style={{ color }}>{pct}%</span>
        </div>
      )}
      <div style={{ height, background: 'rgba(255,255,255,0.08)', borderRadius: height, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: color === C.amber
            ? `linear-gradient(90deg, ${C.amber}, #f97316)`
            : `linear-gradient(90deg, ${C.cyan}, #818cf8)`,
          borderRadius: height,
          transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
          boxShadow: `0 0 8px ${color}66`,
        }} />
      </div>
    </div>
  );
};

const XPBadge = ({ xp, level }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0.6rem 1rem', background: 'rgba(245,166,35,0.1)', border: `1px solid ${C.borderAmber}`, borderRadius: 12 }}>
    <span style={{ fontSize: 18 }}>✦</span>
    <div>
      <div style={{ fontSize: 11, color: C.muted, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Опыт</div>
      <div style={{ fontSize: 17, fontWeight: 700, color: C.amber, fontFamily: 'Nunito' }}>{xp} XP</div>
    </div>
    <div style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: 10, marginLeft: 2 }}>
      <div style={{ fontSize: 11, color: C.muted, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Уровень</div>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{level.name}</div>
    </div>
  </div>
);

const LevelBar = ({ xp }) => {
  const levels = [
    { name: 'Практик', min: 0, max: 300, color: C.cyan },
    { name: 'Мастер', min: 300, max: 700, color: C.purple },
    { name: 'Тренер', min: 700, max: 1100, color: C.amber },
  ];
  const current = levels.find(l => xp >= l.min && xp < l.max) || levels[levels.length - 1];
  const pct = Math.min(100, ((xp - current.min) / (current.max - current.min)) * 100);
  return (
    <div style={{ padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: current.color }}>{current.name}</span>
        <span style={{ fontSize: 11, color: C.muted }}>{xp} / {current.max} XP</span>
      </div>
      <ProgressBar value={xp - current.min} max={current.max - current.min} color={current.color} height={5} />
    </div>
  );
};

const HighlightBox = ({ text, color = C.cyan }) => (
  <div style={{
    borderLeft: `3px solid ${color}`,
    padding: '0.75rem 1.1rem',
    background: color === C.amber ? 'rgba(245,166,35,0.07)' : 'rgba(0,245,212,0.07)',
    borderRadius: '0 10px 10px 0',
    margin: '1rem 0',
    fontStyle: 'italic',
    color: C.text,
    fontSize: 15,
    lineHeight: 1.6,
  }}>"{text}"</div>
);

const StepNav = ({ step, total, onPrev, onNext, isStepDone }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
    <Btn onClick={onPrev} disabled={step === 0} variant="ghost">← Назад</Btn>
    <div style={{ display: 'flex', gap: 6 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: i === step ? 20 : 8, height: 8,
          borderRadius: 4,
          background: i < step ? C.cyan : i === step ? C.cyan : 'rgba(255,255,255,0.15)',
          transition: 'all 0.3s ease',
          boxShadow: i === step ? `0 0 8px ${C.cyan}` : 'none',
        }} />
      ))}
    </div>
    <Btn onClick={onNext} variant={isStepDone ? 'filled' : 'primary'}>
      {step === total - 1 ? (isStepDone ? '✓ Завершено' : 'Завершить ✓') : 'Далее →'}
    </Btn>
  </div>
);

const XPToast = ({ xp, onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      position: 'fixed', top: 80, right: 24, zIndex: 9999,
      background: 'rgba(21,26,58,0.95)',
      border: `1px solid ${C.borderAmber}`,
      borderRadius: 14, padding: '0.75rem 1.25rem',
      display: 'flex', alignItems: 'center', gap: 10,
      boxShadow: `0 0 30px rgba(245,166,35,0.3)`,
      animation: 'slideInRight 0.35s ease',
    }}>
      <span style={{ fontSize: 22 }}>✦</span>
      <div>
        <div style={{ fontSize: 12, color: C.muted }}>Получено опыта</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: C.amber }}>+{xp} XP</div>
      </div>
    </div>
  );
};

const PartBadge = ({ part }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '0.2rem 0.7rem',
    background: `${part.color}18`,
    border: `1px solid ${part.color}44`,
    borderRadius: 20, fontSize: 11, fontWeight: 700,
    color: part.color, letterSpacing: '0.04em',
    textTransform: 'uppercase',
  }}>
    <span>{part.emoji}</span>
    <span>{part.title.replace('ЧАСТЬ I — ', '').replace('ЧАСТЬ II — ', '').replace('ЧАСТЬ III — ', '')}</span>
  </div>
);

Object.assign(window, { GlowCard, Btn, ProgressBar, XPBadge, LevelBar, HighlightBox, StepNav, XPToast, PartBadge, C });
