// Sidebar navigation
const { useState } = React;

const Sidebar = ({ currentModuleId, dispatch, completedSteps, xp, level }) => {
  const getModuleProgress = (mod) => {
    if (!mod.steps || mod.steps.length === 0) return 0;
    const done = mod.steps.filter((_, i) => completedSteps[`${mod.id}_${i}`]).length;
    return Math.round((done / mod.steps.length) * 100);
  };

  // Spirit module (partId 0) rendered separately
  const spiritModule = COURSE_DATA.modules.find(m => m.partId === 0);
  const spiritPart = COURSE_DATA.parts.find(p => p.id === 0);
  const mainParts = COURSE_DATA.parts.filter(p => p.id !== 0);

  const ModuleBtn = ({ mod, part }) => {
    const isActive = mod.id === currentModuleId;
    const pct = getModuleProgress(mod);
    const isStub = mod.isStub || (!mod.steps || mod.steps.length === 0);
    const color = part ? part.color : '#f59e0b';
    return (
      <button
        onClick={() => dispatch({ type: 'SET_MODULE', moduleId: mod.id })}
        style={{
          width: '100%', padding: '0.6rem 1.1rem', textAlign: 'left',
          background: isActive ? `${color}18` : 'transparent',
          border: 'none',
          borderLeft: `3px solid ${isActive ? color : 'transparent'}`,
          cursor: 'pointer', transition: 'all 0.15s ease',
          display: 'flex', alignItems: 'center', gap: 9,
        }}>
        <span style={{ fontSize: 15, flexShrink: 0, opacity: isStub ? 0.4 : 1 }}>{mod.emoji}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 13, fontWeight: isActive ? 700 : 500,
            color: isActive ? C.text : isStub ? C.muted : 'rgba(232,230,227,0.75)',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontFamily: 'Nunito',
          }}>
            {mod.id === 0 ? mod.title : `${mod.id}. ${mod.title}`}
          </div>
          {!isStub && mod.steps && mod.steps.length > 0 && (
            <div style={{ marginTop: 4, height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${pct}%`, background: color, transition: 'width 0.5s ease', opacity: 0.8 }} />
            </div>
          )}
        </div>
        {isStub && <span style={{ fontSize: 10, color: C.muted, flexShrink: 0 }}>🔒</span>}
        {!isStub && pct === 100 && <span style={{ fontSize: 11, color, flexShrink: 0 }}>✓</span>}
      </button>
    );
  };

  return (
    <div style={{
      width: 260, flexShrink: 0,
      background: 'rgba(10,12,32,0.96)',
      borderRight: '1px solid rgba(255,255,255,0.07)',
      display: 'flex', flexDirection: 'column',
      height: '100vh', overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{ padding: '1.4rem 1.25rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, color: C.text, lineHeight: 1.2, marginBottom: 3 }}>Путь НЛП</div>
        <div style={{ fontSize: 11, color: C.muted, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Интерактивный курс</div>
      </div>

      {/* XP */}
      <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span style={{ color: C.amber, fontSize: 14 }}>✦</span>
            <span style={{ fontWeight: 700, color: C.amber, fontSize: 15 }}>{xp} XP</span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: level.color, padding: '2px 8px', background: `${level.color}18`, borderRadius: 10, border: `1px solid ${level.color}44` }}>
            {level.name}
          </div>
        </div>
        <LevelBar xp={xp} />
      </div>

      {/* Module list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem 0' }}>

        {/* Spirit module — special first entry */}
        {spiritModule && (
          <div style={{ marginBottom: 4 }}>
            <div style={{ padding: '0.6rem 1.1rem 0.4rem', fontSize: 10, fontWeight: 700, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.9 }}>
              🔥 ВВЕДЕНИЕ
            </div>
            <ModuleBtn mod={spiritModule} part={spiritPart || { color: '#f59e0b' }} />
          </div>
        )}

        {/* Main parts */}
        {mainParts.map(part => {
          const partMods = COURSE_DATA.modules.filter(m => m.partId === part.id);
          return (
            <div key={part.id} style={{ marginBottom: 4 }}>
              <div style={{ padding: '0.6rem 1.1rem 0.4rem', fontSize: 10, fontWeight: 700, color: part.color, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.9 }}>
                {part.emoji} {part.title.replace('ЧАСТЬ I — ', 'Ч.I — ').replace('ЧАСТЬ II — ', 'Ч.II — ').replace('ЧАСТЬ III — ', 'Ч.III — ')}
              </div>
              {partMods.map(mod => <ModuleBtn key={mod.id} mod={mod} part={part} />)}
            </div>
          );
        })}

        {/* Appendix */}
        <div style={{ marginBottom: 4 }}>
          <div style={{ padding: '0.6rem 1.1rem 0.4rem', fontSize: 10, fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.9 }}>
            ♾️ ПРИЛОЖЕНИЕ
          </div>
          <button
            onClick={() => dispatch({ type: 'SET_MODULE', moduleId: 'appendix' })}
            style={{
              width: '100%', padding: '0.6rem 1.1rem', textAlign: 'left',
              background: currentModuleId === 'appendix' ? 'rgba(167,139,250,0.12)' : 'transparent',
              border: 'none',
              borderLeft: `3px solid ${currentModuleId === 'appendix' ? '#a78bfa' : 'transparent'}`,
              cursor: 'pointer', transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', gap: 9,
            }}>
            <span style={{ fontSize: 15 }}>♾️</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: currentModuleId === 'appendix' ? C.text : C.muted, fontFamily: 'Nunito' }}>
                {COURSE_DATA.appendix.title}
              </div>
              {COURSE_DATA.appendix.steps && COURSE_DATA.appendix.steps.length > 0 && (() => {
                const pct = Math.round(COURSE_DATA.appendix.steps.filter((_, i) => completedSteps[`appendix_${i}`]).length / COURSE_DATA.appendix.steps.length * 100);
                return (
                  <div style={{ marginTop: 4, height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: '#a78bfa', opacity: 0.8 }} />
                  </div>
                );
              })()}
            </div>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: '0.85rem 1.1rem', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: C.muted }}>
          <span>Модулей: {COURSE_DATA.modules.filter(m => !m.isStub && m.steps && m.steps.length > 0).length}/{COURSE_DATA.modules.length}</span>
          <span>Л.М. Холл</span>
        </div>
      </div>
    </div>
  );
};

const MobileBar = ({ currentModule, dispatch, sidebarOpen }) => (
  <div style={{
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    background: 'rgba(10,12,32,0.97)',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    padding: '0.75rem 1rem',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    backdropFilter: 'blur(12px)',
  }}>
    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 16, color: C.text }}>Путь НЛП</div>
    {currentModule && (
      <div style={{ fontSize: 13, color: C.muted, flex: 1, textAlign: 'center', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', padding: '0 0.5rem' }}>
        {currentModule.emoji} {currentModule.title}
      </div>
    )}
    <button onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })} style={{ background: 'none', border: 'none', color: C.text, cursor: 'pointer', fontSize: 20, padding: '4px 6px' }}>
      {sidebarOpen ? '✕' : '☰'}
    </button>
  </div>
);

Object.assign(window, { Sidebar, MobileBar });
