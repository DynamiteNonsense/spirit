// Main App — NLP Path Course
const { useReducer, useEffect, useState } = React;

const initialState = {
  currentModuleId: 0,
  completedSteps: {},
  xp: 0,
  sidebarOpen: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_MODULE':
      return { ...state, currentModuleId: action.moduleId, sidebarOpen: false };
    case 'COMPLETE_STEP': {
      const key = `${action.moduleId}_${action.stepIndex}`;
      if (state.completedSteps[key] !== undefined) return state;
      return {
        ...state,
        completedSteps: { ...state.completedSteps, [key]: action.xp || 0 },
        xp: state.xp + (action.xp || 0),
      };
    }
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    default:
      return state;
  }
}

function getLevel(xp) {
  if (xp < 300) return { name: 'Практик', color: '#00f5d4', min: 0, max: 300 };
  if (xp < 700) return { name: 'Мастер', color: '#8b5cf6', min: 300, max: 700 };
  return { name: 'Тренер', color: '#f5a623', min: 700, max: 1100 };
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const level = getLevel(state.xp);
  const currentModule = COURSE_DATA.modules.find(m => m.id === state.currentModuleId)
    || (state.currentModuleId === 'appendix' ? { ...COURSE_DATA.appendix, partId: null } : null);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: 'Nunito, sans-serif' }}>
      {/* Desktop sidebar */}
      {!isMobile && (
        <Sidebar
          currentModuleId={state.currentModuleId}
          dispatch={dispatch}
          completedSteps={state.completedSteps}
          xp={state.xp}
          level={level}
        />
      )}

      {/* Mobile overlay sidebar */}
      {isMobile && state.sidebarOpen && (
        <>
          <div onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 98, backdropFilter: 'blur(4px)' }}
          />
          <div style={{ position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 99, overflowY: 'auto' }}>
            <Sidebar
              currentModuleId={state.currentModuleId}
              dispatch={dispatch}
              completedSteps={state.completedSteps}
              xp={state.xp}
              level={level}
            />
          </div>
        </>
      )}

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {isMobile && (
          <MobileBar currentModule={currentModule} dispatch={dispatch} sidebarOpen={state.sidebarOpen} />
        )}

        <main style={{
          flex: 1,
          overflowY: 'auto',
          padding: isMobile ? '4.5rem 1rem 2rem' : '2.5rem 2rem',
        }}>
          {currentModule && (
            <ModuleView
              key={currentModule.id}
              module={currentModule}
              completedSteps={state.completedSteps}
              dispatch={dispatch}
            />
          )}
        </main>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
