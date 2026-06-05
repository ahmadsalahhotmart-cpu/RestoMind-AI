/* global React */
// RestoMind AI — Console UI Kit · shared primitives
// Exposes: Icon, Btn, Badge, Card, KpiCard, Sparkline, Donut, Bars, Gauge, Avatar, Segmented

function Icon({ name, size = 18, color, style }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const n = ref.current; if (!n) return;
    n.innerHTML = '<i data-lucide="' + name + '"></i>';
    if (window.lucide) window.lucide.createIcons();
    const svg = n.querySelector('svg');
    if (svg) { svg.setAttribute('width', size); svg.setAttribute('height', size); svg.style.width = size + 'px'; svg.style.height = size + 'px'; }
  }, [name, size]);
  return <span ref={ref} style={{ display: 'inline-flex', lineHeight: 0, color, flex: 'none', ...style }} />;
}

function Btn({ children, variant = 'secondary', size = 'md', icon, iconEnd, style, ...p }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    height: size === 'sm' ? 32 : size === 'lg' ? 46 : 40, padding: size === 'sm' ? '0 12px' : '0 18px',
    borderRadius: size === 'sm' ? 9 : 12, fontSize: size === 'sm' ? 13 : 14, fontWeight: 600,
    border: '1px solid transparent', cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap',
    transition: 'all .15s var(--ease-out)',
  };
  const variants = {
    primary: { background: 'var(--brand-primary)', color: '#fff' },
    secondary: { background: 'var(--bg-surface)', color: 'var(--text-primary)', borderColor: 'var(--border-strong)' },
    ghost: { background: 'transparent', color: 'var(--text-secondary)' },
    danger: { background: 'var(--danger-500)', color: '#fff' },
    order: { background: 'var(--accent-order)', color: '#fff' },
    ai: { background: 'var(--brand-primary)', color: '#fff', boxShadow: '0 0 0 1px rgba(124,58,237,.25), var(--shadow-glow-ai)' },
  };
  return (
    <button style={{ ...base, ...variants[variant], ...style }} {...p}>
      {icon && <Icon name={icon} size={size === 'sm' ? 15 : 16} />}
      {children}
      {iconEnd && <Icon name={iconEnd} size={size === 'sm' ? 15 : 16} />}
    </button>
  );
}

function Badge({ children, tone = 'neutral', dot, icon }) {
  const tones = {
    neutral: ['var(--text-secondary)', 'var(--bg-surface-muted)'],
    success: ['#0E9F5B', 'var(--success-50)'], warning: ['#D97E06', 'var(--warning-50)'],
    danger: ['#B42318', 'var(--danger-50)'], info: ['#1D4ED8', 'var(--info-50)'],
    ai: ['var(--accent-ai)', 'var(--accent-ai-soft)'], order: ['var(--accent-order)', 'var(--accent-order-soft)'],
    prep: ['var(--prep-600)', 'var(--prep-50)'], finance: ['var(--accent-finance)', 'var(--accent-finance-soft)'],
  };
  const [c, b] = tones[tone] || tones.neutral;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, color: c, background: b }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />}
      {icon && <Icon name={icon} size={13} />}
      {children}
    </span>
  );
}

function Card({ children, style, pad = 20, hover, ...p }) {
  const [h, setH] = React.useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
        padding: pad, boxShadow: hover && h ? 'var(--shadow-card)' : 'var(--shadow-soft)',
        transition: 'box-shadow .18s var(--ease-out)', ...style,
      }} {...p}>{children}</div>
  );
}

function Avatar({ name, size = 28, src, tone = 'var(--brand-primary-soft)', color = 'var(--brand-primary)' }) {
  const initials = (name || '?').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <span style={{ width: size, height: size, borderRadius: size > 30 ? 10 : 7, flex: 'none', background: src ? `center/cover url(${src})` : tone, color, display: 'grid', placeItems: 'center', fontSize: size * .38, fontWeight: 700 }}>
      {!src && initials}
    </span>
  );
}

function Segmented({ options, value, onChange }) {
  return (
    <div style={{ display: 'inline-flex', gap: 4, background: 'var(--bg-inset)', padding: 4, borderRadius: 12 }}>
      {options.map(o => {
        const on = o === value || o.value === value;
        const label = o.label || o; const val = o.value || o;
        return <button key={val} onClick={() => onChange && onChange(val)} style={{
          border: 'none', background: on ? 'var(--bg-surface)' : 'transparent', fontFamily: 'inherit',
          fontSize: 13, fontWeight: 600, color: on ? 'var(--brand-primary)' : 'var(--text-muted)',
          padding: '7px 15px', borderRadius: 9, cursor: 'pointer', boxShadow: on ? 'var(--shadow-soft)' : 'none', transition: 'all .15s',
        }}>{label}</button>;
      })}
    </div>
  );
}

// ---- charts (lightweight) ----
function Sparkline({ data, color = 'var(--brand-primary)', w = 120, h = 36, fill }) {
  const max = Math.max(...data), min = Math.min(...data), rng = max - min || 1;
  const pts = data.map((d, i) => [(i / (data.length - 1)) * w, h - ((d - min) / rng) * (h - 4) - 2]);
  const line = pts.map(p => p.join(',')).join(' ');
  return (
    <svg width={w} height={h} style={{ display: 'block', overflow: 'visible' }}>
      {fill && <polygon points={`0,${h} ${line} ${w},${h}`} fill={color} opacity=".1" />}
      <polyline points={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Bars({ series, labels, colors = ['var(--chart-1)', 'var(--chart-2)'], h = 180, max }) {
  const top = max || Math.max(...series.flat());
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: h }}>
      {labels.map((lb, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 4, width: '100%', justifyContent: 'center' }}>
            {series.map((s, si) => (
              <div key={si} title={String(s[i])} style={{ width: 12, height: `${(s[i] / top) * 100}%`, background: colors[si], borderRadius: 4, transition: 'height .5s var(--ease-out)' }} />
            ))}
          </div>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{lb}</span>
        </div>
      ))}
    </div>
  );
}

function Donut({ segments, size = 140, thickness = 18, center }) {
  const r = (size - thickness) / 2, c = 2 * Math.PI * r, total = segments.reduce((a, s) => a + s.value, 0);
  let off = 0;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--chart-track)" strokeWidth={thickness} />
        {segments.map((s, i) => {
          const len = (s.value / total) * c; const el = <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color} strokeWidth={thickness} strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-off} strokeLinecap="round" />; off += len; return el;
        })}
      </svg>
      {center && <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}>{center}</div>}
    </div>
  );
}

function Gauge({ value, max = 100, size = 160, color = 'var(--brand-primary)', label }) {
  const pct = Math.min(value / max, 1); const r = size / 2 - 14; const c = Math.PI * r;
  return (
    <div style={{ position: 'relative', width: size, height: size / 2 + 18 }}>
      <svg width={size} height={size / 2 + 18}>
        <path d={`M14 ${size / 2} A ${r} ${r} 0 0 1 ${size - 14} ${size / 2}`} fill="none" stroke="var(--chart-track)" strokeWidth="14" strokeLinecap="round" />
        <path d={`M14 ${size / 2} A ${r} ${r} 0 0 1 ${size - 14} ${size / 2}`} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} style={{ transition: 'stroke-dashoffset .7s var(--ease-out)' }} />
      </svg>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, textAlign: 'center' }}>
        <div className="rm-kpi" style={{ fontSize: 30 }}>{value}</div>
        {label && <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>}
      </div>
    </div>
  );
}

Object.assign(window, { Icon, Btn, Badge, Card, Avatar, Segmented, Sparkline, Bars, Donut, Gauge });
