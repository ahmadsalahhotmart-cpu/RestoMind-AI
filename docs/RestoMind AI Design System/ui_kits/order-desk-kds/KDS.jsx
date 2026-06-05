/* global React, Icon */
// RestoMind AI — KDS / Kitchen Display, tablet dark

const ORDERS0 = [
  { id: 569124, table: 'T12', mode: 'Dine-in', t: 372, items: [['2', 'Green Linguine', 'No parmesan'], ['1', 'Fresh Basil Salad', '']], status: 'cooking' },
  { id: 569125, table: 'TA', mode: 'Takeaway', t: 95, items: [['1', 'Sunrise Sirloin', 'Well done'], ['2', 'Basil Lemonade', '']], status: 'new' },
  { id: 569119, table: 'T4', mode: 'Dine-in', t: 878, items: [['3', 'Curry Garlic Noodles', 'Extra chili'], ['1', 'Iced Matcha', '']], status: 'delayed' },
  { id: 569108, table: 'DLV', mode: 'Delivery', t: 0, items: [['2', 'Lumpiang Sariwa', ''], ['1', 'Sparkling Water', '']], status: 'ready' },
  { id: 569126, table: 'T7', mode: 'Dine-in', t: 40, items: [['1', 'Mango Cheesecake', ''], ['2', 'Affogato', '']], status: 'new' },
  { id: 569122, table: 'T2', mode: 'Dine-in', t: 220, items: [['2', 'Salad with Berries', 'Dressing on side']], status: 'cooking' },
];

const ST = {
  new: { label: 'New', color: '#8EA7FF', next: 'cooking', cta: 'Start cooking' },
  cooking: { label: 'Cooking', color: '#FB923C', next: 'ready', cta: 'Mark ready' },
  delayed: { label: 'Delayed', color: '#F87171', next: 'ready', cta: 'Mark ready' },
  ready: { label: 'Ready', color: '#4ADE80', next: null, cta: 'Hand off' },
};
const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

function KDS() {
  const [orders, setOrders] = React.useState(ORDERS0);
  React.useEffect(() => {
    const iv = setInterval(() => setOrders(os => os.map(o => o.status === 'ready' ? o : { ...o, t: o.t + 1, status: o.t + 1 > 720 && o.status !== 'delayed' ? 'delayed' : o.status })), 1000);
    return () => clearInterval(iv);
  }, []);
  const advance = id => setOrders(os => os.map(o => o.id === id ? (ST[o.status].next ? { ...o, status: ST[o.status].next } : o) : o));
  const cols = [
    ['New', orders.filter(o => o.status === 'new')],
    ['Cooking', orders.filter(o => o.status === 'cooking' || o.status === 'delayed')],
    ['Ready', orders.filter(o => o.status === 'ready')],
  ];
  return (
    <div data-theme="dark" style={{ height: '100%', background: 'var(--bg-app)', display: 'flex', flexDirection: 'column', color: 'var(--text-primary)' }}>
      {/* bar */}
      <div style={{ height: 60, flex: 'none', display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', borderBottom: '1px solid var(--border-subtle)' }}>
        <img src="../../assets/logo-mark.svg" alt="" style={{ width: 32, height: 32, borderRadius: 9 }} />
        <span style={{ fontSize: 17, fontWeight: 700 }}>Kitchen Display</span>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Downtown · Hot line</span>
        <div style={{ marginInlineStart: 'auto', display: 'flex', gap: 18, alignItems: 'center' }}>
          <Stat n={orders.filter(o => o.status === 'new').length} label="Queued" c="#8EA7FF" />
          <Stat n={orders.filter(o => o.status === 'cooking' || o.status === 'delayed').length} label="Cooking" c="#FB923C" />
          <Stat n={orders.filter(o => o.status === 'delayed').length} label="Delayed" c="#F87171" />
        </div>
      </div>
      {/* columns */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1, background: 'var(--border-subtle)', overflow: 'hidden' }}>
        {cols.map(([title, list]) => (
          <div key={title} style={{ background: 'var(--bg-app)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '13px 18px', display: 'flex', alignItems: 'center', gap: 9, fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--text-secondary)' }}>
              {title}<span style={{ background: 'var(--bg-surface-muted)', color: 'var(--text-secondary)', borderRadius: 999, padding: '1px 9px', fontSize: 12 }}>{list.length}</span>
            </div>
            <div style={{ flex: 1, overflow: 'auto', padding: '0 14px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {list.map(o => {
                const st = ST[o.status];
                return (
                  <div key={o.id} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderTop: `3px solid ${st.color}`, borderRadius: 14, padding: 15 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 15 }}>#{o.id}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: st.color }}>{st.label}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                      <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{o.mode} · {o.table}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 17, color: st.color }}>
                        <Icon name={o.status === 'ready' ? 'check-circle-2' : o.status === 'delayed' ? 'alert-triangle' : 'timer'} size={16} />{o.status === 'ready' ? 'Done' : fmt(o.t)}
                      </span>
                    </div>
                    <div style={{ margin: '13px 0', display: 'flex', flexDirection: 'column', gap: 9 }}>
                      {o.items.map((it, i) => (
                        <div key={i} style={{ display: 'flex', gap: 10, fontSize: 15 }}>
                          <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', fontWeight: 600 }}>{it[0]}×</span>
                          <div><div style={{ fontWeight: 500 }}>{it[1]}</div>{it[2] && <div style={{ fontSize: 12.5, color: 'var(--accent-order)' }}>{it[2]}</div>}</div>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => advance(o.id)} style={{ width: '100%', height: 42, border: o.status === 'ready' ? `1px solid ${st.color}` : 'none', borderRadius: 11, background: o.status === 'ready' ? 'transparent' : st.color, color: o.status === 'ready' ? st.color : '#06120E', fontFamily: 'inherit', fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
                      <Icon name={o.status === 'ready' ? 'package-check' : o.status === 'new' ? 'flame' : 'check'} size={17} />{st.cta}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
const Stat = ({ n, label, c }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <span style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />
    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 18 }}>{n}</span>
    <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{label}</span>
  </div>
);

Object.assign(window, { KDS });
