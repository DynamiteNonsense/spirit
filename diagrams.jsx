// Interactive SVG Diagrams
const { useState } = React;

const MotivationDiagram = () => {
  const [active, setActive] = useState(null);
  const info = {
    away: {
      title: 'Мотивация «ОТ» (Away From)',
      color: '#f5a623',
      text: 'Движущая сила — избегание боли, угроз, нежелательных состояний. Работает быстро в кризис, но истощает при длительном использовании. Требует постоянного «страха» для поддержания. Вопрос: «Что произойдёт, если я НЕ сделаю это?»',
      examples: ['«Я делаю это, чтобы не потерять работу»', '«Надо похудеть, иначе будут проблемы со здоровьем»'],
    },
    towards: {
      title: 'Мотивация «К» (Towards)',
      color: '#00f5d4',
      text: 'Движущая сила — влечение к желаемому, ценностям, удовольствию, росту. Создаёт устойчивую долгосрочную мотивацию и позитивные состояния. Вопрос: «Что я получу, когда достигну этого?»',
      examples: ['«Я делаю это, потому что люблю своё дело»', '«Хочу быть здоровым и полным энергии»'],
    },
    action: {
      title: 'Действие',
      color: '#8b5cf6',
      text: 'Любое действие имеет и вектор влечения, и вектор отталкивания. Мастер НЛП осознаёт соотношение этих векторов и умеет усиливать нужный. Идеальная система — когда «К» перевешивает «ОТ».',
      examples: [],
    },
  };
  const sel = active ? info[active] : null;
  return (
    <div>
      <svg viewBox="0 0 760 220" style={{ width: '100%', maxWidth: 680, display: 'block', margin: '0 auto' }}>
        <defs>
          <radialGradient id="gAway" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f5a623" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f5a623" stopOpacity="0.05" />
          </radialGradient>
          <radialGradient id="gTowards" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00f5d4" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#00f5d4" stopOpacity="0.05" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <marker id="arrowR" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L8,3 L0,6 Z" fill="#00f5d4" opacity="0.7" />
          </marker>
          <marker id="arrowL" markerWidth="8" markerHeight="8" refX="2" refY="3" orient="auto">
            <path d="M8,0 L0,3 L8,6 Z" fill="#f5a623" opacity="0.7" />
          </marker>
        </defs>

        {/* Away circle */}
        <g onClick={() => setActive(active === 'away' ? null : 'away')} style={{ cursor: 'pointer' }}>
          <circle cx={140} cy={110} r={90} fill="url(#gAway)"
            stroke={active === 'away' ? '#f5a623' : 'rgba(245,166,35,0.35)'}
            strokeWidth={active === 'away' ? 2 : 1.5}
            filter={active === 'away' ? 'url(#glow)' : undefined}
          />
          <text x={140} y={95} textAnchor="middle" fill="#f5a623" fontSize={13} fontFamily="Nunito" fontWeight={700}>Отталкивание</text>
          <text x={140} y={116} textAnchor="middle" fill="#f5a623" fontSize={22} fontFamily="monospace">•→</text>
          <text x={140} y={138} textAnchor="middle" fill="rgba(245,166,35,0.7)" fontSize={11} fontFamily="Nunito">«Движение ОТ»</text>
          {active !== 'away' && <text x={140} y={158} textAnchor="middle" fill="rgba(245,166,35,0.4)" fontSize={10}>нажмите</text>}
        </g>

        {/* Action center */}
        <g onClick={() => setActive(active === 'action' ? null : 'action')} style={{ cursor: 'pointer' }}>
          <line x1={232} y1={110} x2={528} y2={110}
            stroke="rgba(255,255,255,0.15)" strokeWidth={2} strokeDasharray="6,4"
            markerEnd="url(#arrowR)" markerStart="url(#arrowL)"
          />
          <rect x={318} y={90} width={124} height={40} rx={10}
            fill={active === 'action' ? 'rgba(139,92,246,0.25)' : 'rgba(21,26,58,0.9)'}
            stroke={active === 'action' ? '#8b5cf6' : 'rgba(255,255,255,0.12)'}
            strokeWidth={1.5}
          />
          <text x={380} y={115} textAnchor="middle" fill="#e8e6e3" fontSize={13} fontFamily="Nunito" fontWeight={700}>ДЕЙСТВИЕ</text>
        </g>

        {/* Towards circle */}
        <g onClick={() => setActive(active === 'towards' ? null : 'towards')} style={{ cursor: 'pointer' }}>
          <circle cx={620} cy={110} r={90} fill="url(#gTowards)"
            stroke={active === 'towards' ? '#00f5d4' : 'rgba(0,245,212,0.35)'}
            strokeWidth={active === 'towards' ? 2 : 1.5}
            filter={active === 'towards' ? 'url(#glow)' : undefined}
          />
          <text x={620} y={95} textAnchor="middle" fill="#00f5d4" fontSize={13} fontFamily="Nunito" fontWeight={700}>Влечение</text>
          <text x={620} y={116} textAnchor="middle" fill="#00f5d4" fontSize={22} fontFamily="monospace">→•</text>
          <text x={620} y={138} textAnchor="middle" fill="rgba(0,245,212,0.7)" fontSize={11} fontFamily="Nunito">«Движение К»</text>
          {active !== 'towards' && <text x={620} y={158} textAnchor="middle" fill="rgba(0,245,212,0.4)" fontSize={10}>нажмите</text>}
        </g>
      </svg>

      {sel && (
        <div style={{
          marginTop: 16, padding: '1rem 1.25rem',
          background: 'rgba(21,26,58,0.8)',
          borderRadius: 12, border: `1px solid ${sel.color}44`,
          animation: 'fadeInUp 0.25s ease',
        }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 17, fontWeight: 700, color: sel.color, marginBottom: 8 }}>{sel.title}</div>
          <p style={{ color: '#e8e6e3', fontSize: 14, lineHeight: 1.65, marginBottom: sel.examples.length ? 10 : 0 }}>{sel.text}</p>
          {sel.examples.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {sel.examples.map((e, i) => (
                <div key={i} style={{ fontSize: 13, color: '#7a7f9a', fontStyle: 'italic', paddingLeft: 10, borderLeft: `2px solid ${sel.color}44` }}>{e}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const MetamodelTreeDiagram = () => {
  const [active, setActive] = useState(null);
  const nodes = {
    root: { label: 'Глубинная структура', x: 380, y: 30, color: '#8b5cf6', desc: 'Полный смысл и переживание, лежащее в основе высказывания. Карта опыта до упрощений.' },
    surface: { label: 'Поверхностная структура', x: 380, y: 100, color: '#7a7f9a', desc: 'То, что человек фактически говорит. Всегда беднее глубинной структуры.' },
    omission: { label: 'Опущения', x: 160, y: 190, color: '#0ea5e9', desc: 'Часть информации удалена. Примеры: «мне плохо», «он лучший». Вопросы: кто? что? как? где?' },
    distortion: { label: 'Искажения', x: 380, y: 190, color: '#f5a623', desc: 'Реальность представлена неточно. Чтение мыслей, причина-следствие, пресуппозиции.' },
    generalization: { label: 'Обобщения', x: 600, y: 190, color: '#10b981', desc: 'Один опыт → целый класс явлений. Маркеры: «всегда», «никогда», «все», «никто», «нужно».' },
    minOmit: { label: 'Неспецифические\nглаголы', x: 80, y: 280, color: '#0ea5e9', desc: 'Глаголы без деталей: «он меня обидел» — как именно?' },
    nomOmit: { label: 'Номинализации', x: 240, y: 280, color: '#0ea5e9', desc: 'Процесс → предмет. «Общение», «решение», «отношения» — застывшие процессы.' },
    mindRead: { label: 'Чтение мыслей', x: 320, y: 280, color: '#f5a623', desc: 'Знаю, что думает другой: «он злится», «они не уважают».' },
    causEffect: { label: 'Причина-следствие', x: 440, y: 280, color: '#f5a623', desc: '«Ты заставляешь меня злиться» — снятие ответственности за своё состояние.' },
    univQuant: { label: 'Универсальные\nкванторы', x: 540, y: 280, color: '#10b981', desc: 'Все, никто, всегда, никогда — без исключений. «Все так делают».' },
    modOp: { label: 'Операторы\nнеобходимости', x: 660, y: 280, color: '#10b981', desc: 'Нужно, должен, обязан, нельзя — правила без источника.' },
  };

  const edges = [
    ['root', 'surface'], ['surface', 'omission'], ['surface', 'distortion'], ['surface', 'generalization'],
    ['omission', 'minOmit'], ['omission', 'nomOmit'],
    ['distortion', 'mindRead'], ['distortion', 'causEffect'],
    ['generalization', 'univQuant'], ['generalization', 'modOp'],
  ];

  const sel = active ? nodes[active] : null;

  return (
    <div>
      <svg viewBox="0 0 760 330" style={{ width: '100%', maxWidth: 720, display: 'block', margin: '0 auto' }}>
        {edges.map(([a, b]) => {
          const na = nodes[a], nb = nodes[b];
          return (
            <line key={`${a}-${b}`}
              x1={na.x} y1={na.y + 16} x2={nb.x} y2={nb.y - 16}
              stroke="rgba(255,255,255,0.1)" strokeWidth={1.5}
            />
          );
        })}
        {Object.entries(nodes).map(([key, n]) => {
          const isActive = active === key;
          const lines = n.label.split('\n');
          return (
            <g key={key} onClick={() => setActive(active === key ? null : key)} style={{ cursor: 'pointer' }}>
              <rect
                x={n.x - 62} y={n.y - 16} width={124} height={lines.length > 1 ? 42 : 32} rx={8}
                fill={isActive ? `${n.color}30` : 'rgba(21,26,58,0.9)'}
                stroke={n.color}
                strokeWidth={isActive ? 2 : 1}
                filter={isActive ? 'url(#glow2)' : undefined}
              />
              {lines.map((line, i) => (
                <text key={i} x={n.x} y={n.y + (lines.length > 1 ? -3 + i * 14 : 6)}
                  textAnchor="middle" fill={n.color} fontSize={11} fontFamily="Nunito" fontWeight={600}>
                  {line}
                </text>
              ))}
            </g>
          );
        })}
        <defs>
          <filter id="glow2">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
      </svg>
      {sel && (
        <div style={{ marginTop: 12, padding: '0.9rem 1.1rem', background: 'rgba(21,26,58,0.85)', borderRadius: 10, border: `1px solid ${sel.color}44`, animation: 'fadeInUp 0.2s ease' }}>
          <div style={{ fontWeight: 700, color: sel.color, marginBottom: 5, fontSize: 15 }}>{sel.label.replace('\n', ' ')}</div>
          <p style={{ color: '#e8e6e3', fontSize: 14, lineHeight: 1.6 }}>{sel.desc}</p>
        </div>
      )}
    </div>
  );
};

const VAKDiagram = () => {
  const [active, setActive] = useState(null);
  const systems = [
    {
      key: 'V', label: 'Визуальная', emoji: '👁️', color: '#0ea5e9',
      predicates: ['видеть', 'ясно', 'картина', 'яркий', 'фокус', 'перспектива'],
      example: '«Я вижу ясную картину будущего»',
      desc: 'Мышление образами и картинами. Ведущие предикаты — визуальные слова. Люди V-типа думают образами, говорят быстро, часто смотрят вверх.',
    },
    {
      key: 'A', label: 'Аудиальная', emoji: '👂', color: '#8b5cf6',
      predicates: ['звучит', 'слышать', 'тон', 'ритм', 'говорить', 'тихо'],
      example: '«Это звучит правильно для меня»',
      desc: 'Мышление звуками и речью. Люди A-типа чувствительны к тону голоса, ритму речи. Часто разговаривают с собой, взгляд — по горизонтали.',
    },
    {
      key: 'K', label: 'Кинестетическая', emoji: '🤲', color: '#10b981',
      predicates: ['чувствовать', 'тяжело', 'тепло', 'давление', 'мягкий', 'касаться'],
      example: '«У меня есть ощущение, что это верно»',
      desc: 'Мышление телесными ощущениями. Люди K-типа принимают решения через ощущения, говорят медленно, взгляд — вниз. Важен физический контакт.',
    },
    {
      key: 'Ad', label: 'Ауд.-Дигитальная', emoji: '💭', color: '#f5a623',
      predicates: ['понимать', 'логично', 'думать', 'знать', 'анализировать', 'осознавать'],
      example: '«Это логически вытекает из предпосылок»',
      desc: 'Внутренний диалог, логика, самоговорение. Люди Ad-типа говорят со смешанными предикатами, ориентированы на смысл и структуру.',
    },
  ];

  const cx = 200, cy = 200, r = 130;
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
      <svg viewBox="0 0 400 400" style={{ width: 220, minWidth: 180, flexShrink: 0 }}>
        <defs>
          {systems.map(s => (
            <radialGradient key={s.key} id={`vg${s.key}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={s.color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={s.color} stopOpacity="0.05" />
            </radialGradient>
          ))}
        </defs>
        {/* Center */}
        <circle cx={cx} cy={cy} r={38} fill="rgba(21,26,58,0.95)" stroke="rgba(255,255,255,0.15)" strokeWidth={1} />
        <text x={cx} y={cy - 6} textAnchor="middle" fill="#e8e6e3" fontSize={10} fontFamily="Nunito">Репрезент.</text>
        <text x={cx} y={cy + 8} textAnchor="middle" fill="#e8e6e3" fontSize={10} fontFamily="Nunito">системы</text>

        {systems.map((s, i) => {
          const angle = angles[i];
          const bx = cx + Math.cos(angle) * r;
          const by = cy + Math.sin(angle) * r;
          const isActive = active === s.key;
          return (
            <g key={s.key} onClick={() => setActive(active === s.key ? null : s.key)} style={{ cursor: 'pointer' }}>
              <line x1={cx + Math.cos(angle) * 38} y1={cy + Math.sin(angle) * 38}
                x2={bx - Math.cos(angle) * 52} y2={by - Math.sin(angle) * 52}
                stroke={`${s.color}44`} strokeWidth={1.5} strokeDasharray="4,3"
              />
              <circle cx={bx} cy={by} r={50}
                fill={isActive ? `url(#vg${s.key})` : 'rgba(21,26,58,0.8)'}
                stroke={s.color} strokeWidth={isActive ? 2 : 1.5}
              />
              <text x={bx} y={by - 12} textAnchor="middle" fill={s.color} fontSize={18}>{s.emoji}</text>
              <text x={bx} y={by + 6} textAnchor="middle" fill={s.color} fontSize={11} fontFamily="Nunito" fontWeight={700}>{s.key}</text>
              <text x={bx} y={by + 20} textAnchor="middle" fill="rgba(232,230,227,0.7)" fontSize={9} fontFamily="Nunito">{s.label.split('-')[0]}</text>
            </g>
          );
        })}
      </svg>

      <div style={{ flex: 1, minWidth: 200 }}>
        {active ? (
          <div style={{ animation: 'fadeInUp 0.2s ease' }}>
            {systems.filter(s => s.key === active).map(s => (
              <div key={s.key}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 24 }}>{s.emoji}</span>
                  <div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 700, color: s.color }}>{s.label}</div>
                    <div style={{ fontSize: 12, color: '#7a7f9a' }}>Система: {s.key}</div>
                  </div>
                </div>
                <p style={{ color: '#e8e6e3', fontSize: 14, lineHeight: 1.65, marginBottom: 12 }}>{s.desc}</p>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, color: '#7a7f9a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Предикаты-маркеры</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {s.predicates.map(p => (
                      <span key={p} style={{ padding: '3px 10px', background: `${s.color}15`, border: `1px solid ${s.color}44`, borderRadius: 20, fontSize: 12, color: s.color }}>{p}</span>
                    ))}
                  </div>
                </div>
                <div style={{ padding: '0.6rem 0.9rem', background: 'rgba(255,255,255,0.04)', borderRadius: 8, fontStyle: 'italic', fontSize: 13, color: '#e8e6e3' }}>
                  {s.example}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ color: '#7a7f9a', fontSize: 14, paddingTop: 20 }}>
            <p style={{ marginBottom: 12 }}>Нажмите на систему в схеме, чтобы узнать о ней подробнее.</p>
            <p>Каждый человек использует все четыре системы, но одна — ведущая. Её можно определить по предикатам речи.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const TOTEDiagram = () => {
  const [active, setActive] = useState(null);
  const info = {
    test1: { title: 'ТЕСТ 1 — Сравнение', color: '#0ea5e9', text: 'Сравниваем текущее состояние с желаемым. Есть ли рассогласование? Если нет — выход. Если да — переходим к операции.' },
    operate: { title: 'ОПЕРАЦИЯ', color: '#8b5cf6', text: 'Предпринимаем действие для уменьшения рассогласования между текущим и желаемым состоянием.' },
    test2: { title: 'ТЕСТ 2 — Проверка', color: '#0ea5e9', text: 'Снова сравниваем. Изменилось ли состояние? Уменьшилось ли рассогласование? Если да — выход. Если нет — новая операция.' },
    exit: { title: 'ВЫХОД', color: '#10b981', text: 'Цель достигнута. Текущее состояние совпало с желаемым. Стратегия завершена.' },
    present: { title: 'Текущее состояние', color: '#f5a623', text: 'То, что есть сейчас. Исходная точка стратегии.' },
    desired: { title: 'Желаемое состояние', color: '#f5a623', text: 'То, к чему стремимся. Критерии успеха, заложенные в стратегию.' },
  };
  const sel = active ? info[active] : null;

  const Box = ({ id, x, y, w, h, label, sublabel, color, rx = 10 }) => {
    const isActive = active === id;
    return (
      <g onClick={() => setActive(active === id ? null : id)} style={{ cursor: 'pointer' }}>
        <rect x={x} y={y} width={w} height={h} rx={rx}
          fill={isActive ? `${color}28` : 'rgba(21,26,58,0.9)'}
          stroke={color} strokeWidth={isActive ? 2 : 1.5} />
        <text x={x + w / 2} y={y + h / 2 - (sublabel ? 7 : 0)} textAnchor="middle"
          fill={color} fontSize={12} fontFamily="Nunito" fontWeight={700}>{label}</text>
        {sublabel && <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle"
          fill={color} fontSize={10} fontFamily="Nunito" opacity={0.7}>{sublabel}</text>}
      </g>
    );
  };

  const Arrow = ({ x1, y1, x2, y2, label, color = 'rgba(255,255,255,0.3)' }) => {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / len, uy = dy / len;
    const ex = x2 - ux * 8, ey = y2 - uy * 8;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return (
      <g>
        <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={1.5} strokeDasharray={label ? '5,3' : undefined} />
        <polygon points={`${x2},${y2} ${ex - uy * 5},${ey + ux * 5} ${ex + uy * 5},${ey - ux * 5}`} fill={color} />
        {label && <text x={mx + 5} y={my - 5} fill="rgba(255,255,255,0.5)" fontSize={10} fontFamily="Nunito">{label}</text>}
      </g>
    );
  };

  return (
    <div>
      <svg viewBox="0 0 700 320" style={{ width: '100%', maxWidth: 660, display: 'block', margin: '0 auto' }}>
        <Box id="present" x={20} y={130} w={110} h={50} label="Текущее" sublabel="состояние" color="#f5a623" />
        <Arrow x1={130} y1={155} x2={195} y2={155} color="rgba(245,166,35,0.5)" />
        <Box id="test1" x={195} y={120} w={130} h={70} label="ТЕСТ 1" sublabel="Рассогласование?" color="#0ea5e9" rx={35} />
        <Arrow x1={325} y1={140} x2={385} y2={140} label="Нет" color="#10b981" />
        <Arrow x1={260} y1={190} x2={260} y2={230} label="Да" color="#ef4444" />
        <Box id="desired" x={570} y={130} w={110} h={50} label="Желаемое" sublabel="состояние" color="#f5a623" />
        <Box id="exit" x={385} y={120} w={110} h={70} label="ВЫХОД ✓" color="#10b981" rx={35} />
        <Box id="operate" x={195} y={230} w={130} h={55} label="ОПЕРАЦИЯ" sublabel="Изменение" color="#8b5cf6" rx={10} />
        <Arrow x1={325} y1={257} x2={415} y2={257} color="rgba(255,255,255,0.2)" />
        <Box id="test2" x={415} y={230} w={130} h={55} label="ТЕСТ 2" sublabel="Изменилось?" color="#0ea5e9" rx={10} />
        <Arrow x1={480} y1={230} x2={480} y2={190} label="Да" color="#10b981" />
        <Arrow x1={415} y1={270} x2={330} y2={270} label="Нет" color="#ef4444" />
        <line x1={480} y1={155} x2={570} y2={155} stroke="rgba(16,185,129,0.4)" strokeWidth={1.5} />
      </svg>
      {sel && (
        <div style={{ marginTop: 12, padding: '0.9rem 1.1rem', background: 'rgba(21,26,58,0.85)', borderRadius: 10, border: `1px solid ${sel.color}44`, animation: 'fadeInUp 0.2s ease' }}>
          <div style={{ fontWeight: 700, color: sel.color, marginBottom: 5 }}>{sel.title}</div>
          <p style={{ color: C.text, fontSize: 14, lineHeight: 1.6 }}>{sel.text}</p>
        </div>
      )}
    </div>
  );
};

const TimelineDiagram = () => {
  const [active, setActive] = useState(null);
  const events = [
    { id: 'past2', x: 100, label: 'Прошлый\nопыт', color: '#7a7f9a', desc: 'Воспоминания и усвоенные уроки. Ресурсы прошлого доступны для использования сейчас.' },
    { id: 'past1', x: 200, label: 'Недавнее\nпрошлое', color: '#8b5cf6', desc: 'Близкое прошлое — ещё живые переживания, которые влияют на настоящее.' },
    { id: 'now', x: 340, label: 'СЕЙЧАС', color: '#00f5d4', desc: 'Точка силы. Единственный момент, где возможны реальные изменения и выборы.' },
    { id: 'future1', x: 480, label: 'Ближайшее\nбудущее', color: '#f5a623', desc: 'Конкретные цели и намерения. Место для «задания будущего» в технике линии времени.' },
    { id: 'future2', x: 580, label: 'Далёкое\nбудущее', color: '#10b981', desc: 'Долгосрочное видение. Ощущение направления и смысла жизни.' },
  ];
  const sel = active ? events.find(e => e.id === active) : null;

  return (
    <div>
      <svg viewBox="0 0 680 200" style={{ width: '100%', maxWidth: 660, display: 'block', margin: '0 auto' }}>
        <defs>
          <linearGradient id="timelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7a7f9a" stopOpacity="0.4" />
            <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#00f5d4" stopOpacity="1" />
            <stop offset="65%" stopColor="#f5a623" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <text x={30} y={108} fill="rgba(122,127,154,0.7)" fontSize={11} fontFamily="Nunito">ПРОШЛОЕ ←</text>
        <line x1={105} y1={104} x2={575} y2={104} stroke="url(#timelineGrad)" strokeWidth={3} />
        <polygon points="575,99 590,104 575,109" fill="rgba(16,185,129,0.6)" />
        <text x={596} y={108} fill="rgba(16,185,129,0.7)" fontSize={11} fontFamily="Nunito">→ БУДУЩЕЕ</text>

        {events.map(e => {
          const isActive = active === e.id;
          const isNow = e.id === 'now';
          return (
            <g key={e.id} onClick={() => setActive(active === e.id ? null : e.id)} style={{ cursor: 'pointer' }}>
              <circle cx={e.x} cy={104} r={isNow ? 14 : 10}
                fill={isActive ? `${e.color}40` : 'rgba(21,26,58,0.9)'}
                stroke={e.color} strokeWidth={isActive || isNow ? 2.5 : 1.5}
                filter={isNow ? 'url(#glow2)' : undefined}
              />
              {isNow && <circle cx={e.x} cy={104} r={5} fill={e.color} opacity={0.9} />}
              {e.label.split('\n').map((line, i) => (
                <text key={i} x={e.x} y={e.id.includes('past') ? 85 - (e.label.includes('\n') ? 7 : 0) + i * 13 : 135 + i * 13}
                  textAnchor="middle" fill={e.color} fontSize={isNow ? 12 : 10} fontFamily="Nunito"
                  fontWeight={isNow ? 800 : 600}>{line}</text>
              ))}
            </g>
          );
        })}
      </svg>
      {sel && (
        <div style={{ marginTop: 12, padding: '0.9rem 1.1rem', background: 'rgba(21,26,58,0.85)', borderRadius: 10, border: `1px solid ${sel.color}44`, animation: 'fadeInUp 0.2s ease' }}>
          <div style={{ fontWeight: 700, color: sel.color, marginBottom: 5 }}>{sel.label.replace('\n', ' ')}</div>
          <p style={{ color: C.text, fontSize: 14, lineHeight: 1.6 }}>{sel.desc}</p>
        </div>
      )}
    </div>
  );
};

const NLPLayersDiagram = () => {
  const [active, setActive] = useState(null);
  const layers = [
    {
      id: 'spirit', r: 90, color: '#f59e0b', label: 'ДУХ / НАСТРОЙ',
      title: 'Дух и настрой — ядро НЛП',
      desc: 'Страстность, пытливость, неистовая решимость, творчество. Именно отсюда вырастает всё остальное. Большинство изучают НЛП снаружи внутрь. Мастер начинает с ядра.',
      items: ['Страстность', 'Пытливость', 'Решимость', 'Любопытство'],
    },
    {
      id: 'method', r: 155, color: '#8b5cf6', label: 'МЕТОДОЛОГИЯ',
      title: 'Методология моделирования',
      desc: 'Метамодель, стратегии моделирования, репрезентативные системы, субмодальности — инструменты систематического изучения субъективного опыта.',
      items: ['Метамодель', 'Моделирование', 'ТОТЕ', 'Стратегии'],
    },
    {
      id: 'tech', r: 210, color: '#00f5d4', label: 'ТЕХНИКИ',
      title: 'Техники НЛП',
      desc: 'Конкретные инструменты: якорение, взмах, рефрейминг, линия времени. Техники — это след, который оставляет за собой настрой мастера.',
      items: ['Якорение', 'Взмах', 'Рефрейминг', 'Линия времени'],
    },
  ];
  const cx = 220, cy = 220;
  const sel = active ? layers.find(l => l.id === active) : null;

  return (
    <div>
      <svg viewBox="0 0 440 440" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
        <defs>
          {layers.map(l => (
            <radialGradient key={l.id} id={`lg${l.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={l.color} stopOpacity={active === l.id ? 0.35 : 0.15} />
              <stop offset="100%" stopColor={l.color} stopOpacity="0.02" />
            </radialGradient>
          ))}
          <filter id="glowL"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        {[...layers].reverse().map(l => (
          <g key={l.id} onClick={() => setActive(active === l.id ? null : l.id)} style={{ cursor: 'pointer' }}>
            <circle cx={cx} cy={cy} r={l.r}
              fill={`url(#lg${l.id})`}
              stroke={l.color}
              strokeWidth={active === l.id ? 2.5 : 1.5}
              filter={active === l.id ? 'url(#glowL)' : undefined}
            />
          </g>
        ))}
        {layers.map((l, i) => {
          const angle = [-Math.PI/3, Math.PI/6, 2*Math.PI/3][i];
          const labelR = l.r - 22;
          const lx = cx + Math.cos(angle) * labelR * 0.55;
          const ly = cy + Math.sin(angle) * labelR * 0.55;
          return (
            <g key={l.id} onClick={() => setActive(active === l.id ? null : l.id)} style={{ cursor: 'pointer' }}>
              <text x={lx} y={ly} textAnchor="middle" fill={l.color} fontSize={l.id === 'spirit' ? 13 : 11} fontFamily="Nunito" fontWeight={800}>{l.label}</text>
              {l.items.map((item, j) => {
                const ia = angle + (j - 1.5) * 0.28;
                const ir = l.id === 'tech' ? 175 : l.id === 'method' ? 120 : 55;
                return (
                  <text key={j} x={cx + Math.cos(ia) * ir} y={cy + Math.sin(ia) * ir + 18 + j * 0}
                    textAnchor="middle" fill={l.color} fontSize={9} fontFamily="Nunito" opacity={0.6}>
                  </text>
                );
              })}
            </g>
          );
        })}
        <text x={cx} y={cy + 6} textAnchor="middle" fill="#f59e0b" fontSize={11} fontFamily="Nunito" fontWeight={700} opacity={0.9}>нажмите</text>
        <text x={cx} y={cy + 20} textAnchor="middle" fill="#f59e0b" fontSize={9} fontFamily="Nunito" opacity={0.5}>на слой</text>
        <text x={cx + 155} y={cy - 30} textAnchor="middle" fill="#00f5d4" fontSize={10} fontFamily="Nunito" opacity={0.7}>Якорение</text>
        <text x={cx + 165} y={cy + 10} textAnchor="middle" fill="#00f5d4" fontSize={10} fontFamily="Nunito" opacity={0.7}>Взмах</text>
        <text x={cx + 130} y={cy + 50} textAnchor="middle" fill="#00f5d4" fontSize={10} fontFamily="Nunito" opacity={0.7}>Рефрейминг</text>
        <text x={cx - 150} y={cy - 20} textAnchor="middle" fill="#8b5cf6" fontSize={10} fontFamily="Nunito" opacity={0.7}>Метамодель</text>
        <text x={cx - 145} y={cy + 20} textAnchor="middle" fill="#8b5cf6" fontSize={10} fontFamily="Nunito" opacity={0.7}>Стратегии</text>
        <text x={cx + 5} y={cy - 62} textAnchor="middle" fill="#f59e0b" fontSize={10} fontFamily="Nunito" opacity={0.8}>Страстность</text>
        <text x={cx + 5} y={cy - 48} textAnchor="middle" fill="#f59e0b" fontSize={10} fontFamily="Nunito" opacity={0.8}>Пытливость</text>
        <text x={216} y={38} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize={11} fontFamily="Nunito">«Большинство учат снаружи внутрь»</text>
        <text x={216} y={52} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize={11} fontFamily="Nunito">«Мастер начинает с ядра»</text>
      </svg>
      {sel && (
        <div style={{ marginTop: 12, padding: '0.9rem 1.1rem', background: 'rgba(21,26,58,0.9)', borderRadius: 12, border: `1px solid ${sel.color}44`, animation: 'fadeInUp 0.2s ease' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 17, fontWeight: 700, color: sel.color, marginBottom: 6 }}>{sel.title}</div>
          <p style={{ color: C.text, fontSize: 14, lineHeight: 1.65 }}>{sel.desc}</p>
        </div>
      )}
    </div>
  );
};

const NLPTreeDiagram = () => {
  const [active, setActive] = useState(null);
  const nodes = {
    roots: { label: 'МЕТАМОДЕЛЬ', sublabel: 'корневая система', x: 320, y: 280, color: '#f59e0b', desc: 'Метамодель — первая разработка Бэндлера и Гриндера. Всё НЛП выросло из этих вопросов. Без исчерпывающего знания метамодели невозможно стать истинным мастером.' },
    trunk: { label: 'МЕТОДОЛОГИЯ', sublabel: 'ствол', x: 320, y: 195, color: '#8b5cf6', desc: 'Методология моделирования субъективного опыта. Сила НЛП — в моделировании, а не в теоретизировании.' },
    b1: { label: 'Якорение', x: 160, y: 120, color: '#00f5d4', desc: 'Создание условных рефлексов для управления состояниями.' },
    b2: { label: 'Субмодальности', x: 255, y: 90, color: '#00f5d4', desc: 'Качества внутренних репрезентаций — пульт управления переживаниями.' },
    b3: { label: 'Рефрейминг', x: 355, y: 75, color: '#00f5d4', desc: 'Изменение смысла через изменение контекста или содержания фрейма.' },
    b4: { label: 'Линия времени', x: 455, y: 100, color: '#00f5d4', desc: 'Пространственная репрезентация времени для работы с прошлым и будущим.' },
    b5: { label: 'Стратегии', x: 530, y: 135, color: '#00f5d4', desc: 'Последовательности репрезентаций, ведущие к результату.' },
  };
  const sel = active ? nodes[active] : null;

  return (
    <div>
      <svg viewBox="0 0 640 320" style={{ width: '100%', maxWidth: 620, display: 'block', margin: '0 auto' }}>
        <defs><filter id="glowT"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        {/* Root system */}
        <ellipse cx={320} cy={295} rx={180} ry={22} fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.2)" strokeWidth={1} />
        {[[-60,0],[-30,8],[0,10],[30,8],[60,0]].map(([dx,dy],i) => (
          <line key={i} x1={320+dx*0.5} y1={270} x2={320+dx*2.2} y2={308+dy} stroke="rgba(245,158,11,0.3)" strokeWidth={1.5+i*0.1} strokeLinecap="round"/>
        ))}
        {/* Trunk */}
        <rect x={308} y={185} width={24} height={100} rx={4} fill="rgba(139,92,246,0.25)" stroke="rgba(139,92,246,0.5)" strokeWidth={1.5} />
        {/* Branches */}
        {[nodes.b1,nodes.b2,nodes.b3,nodes.b4,nodes.b5].map(b => (
          <line key={b.label} x1={320} y1={185} x2={b.x} y2={b.y+18} stroke="rgba(0,245,212,0.3)" strokeWidth={1.5} />
        ))}
        {/* Root label */}
        <g onClick={() => setActive(active === 'roots' ? null : 'roots')} style={{ cursor: 'pointer' }}>
          <rect x={250} y={262} width={140} height={36} rx={8} fill={active === 'roots' ? 'rgba(245,158,11,0.2)' : 'rgba(21,26,58,0.9)'} stroke="#f59e0b" strokeWidth={active === 'roots' ? 2 : 1.5} />
          <text x={320} y={277} textAnchor="middle" fill="#f59e0b" fontSize={12} fontFamily="Nunito" fontWeight={800}>{nodes.roots.label}</text>
          <text x={320} y={292} textAnchor="middle" fill="#f59e0b" fontSize={9} fontFamily="Nunito" opacity={0.7}>{nodes.roots.sublabel}</text>
        </g>
        {/* Trunk label */}
        <g onClick={() => setActive(active === 'trunk' ? null : 'trunk')} style={{ cursor: 'pointer' }}>
          <rect x={260} y={178} width={120} height={36} rx={8} fill={active === 'trunk' ? 'rgba(139,92,246,0.2)' : 'rgba(21,26,58,0.9)'} stroke="#8b5cf6" strokeWidth={active === 'trunk' ? 2 : 1.5} />
          <text x={320} y={193} textAnchor="middle" fill="#8b5cf6" fontSize={12} fontFamily="Nunito" fontWeight={800}>{nodes.trunk.label}</text>
          <text x={320} y={208} textAnchor="middle" fill="#8b5cf6" fontSize={9} fontFamily="Nunito" opacity={0.7}>{nodes.trunk.sublabel}</text>
        </g>
        {/* Branch nodes */}
        {[nodes.b1,nodes.b2,nodes.b3,nodes.b4,nodes.b5].map((b,i) => {
          const key = ['b1','b2','b3','b4','b5'][i];
          const isActive = active === key;
          return (
            <g key={key} onClick={() => setActive(active === key ? null : key)} style={{ cursor: 'pointer' }}>
              <rect x={b.x-52} y={b.y} width={104} height={30} rx={8}
                fill={isActive ? 'rgba(0,245,212,0.15)' : 'rgba(21,26,58,0.9)'}
                stroke="#00f5d4" strokeWidth={isActive ? 2 : 1} />
              <text x={b.x} y={b.y+19} textAnchor="middle" fill="#00f5d4" fontSize={11} fontFamily="Nunito" fontWeight={700}>{b.label}</text>
            </g>
          );
        })}
      </svg>
      {sel && (
        <div style={{ marginTop: 12, padding: '0.9rem 1.1rem', background: 'rgba(21,26,58,0.9)', borderRadius: 10, border: `1px solid ${sel.color}44`, animation: 'fadeInUp 0.2s ease' }}>
          <div style={{ fontWeight: 700, color: sel.color, marginBottom: 5 }}>{sel.label || (active === 'roots' ? nodes.roots.label : nodes.trunk.label)}</div>
          <p style={{ color: C.text, fontSize: 14, lineHeight: 1.6 }}>{sel.desc}</p>
        </div>
      )}
    </div>
  );
};

const DIAGRAMS = { motivation: MotivationDiagram, metamodel: MetamodelTreeDiagram, vak: VAKDiagram, tote: TOTEDiagram, timeline: TimelineDiagram, nlpLayers: NLPLayersDiagram, nlpTree: NLPTreeDiagram };

Object.assign(window, { MotivationDiagram, MetamodelTreeDiagram, VAKDiagram, TOTEDiagram, TimelineDiagram, NLPLayersDiagram, NLPTreeDiagram, DIAGRAMS });
