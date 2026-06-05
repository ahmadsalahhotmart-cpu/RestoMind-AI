/* global React, Icon, CATS, MENU, money, Thumb */
// RestoMind AI — Smart Order Desk (POS), tablet light

function OrderDesk() {
  const [cat, setCat] = React.useState('All menu');
  const [cart, setCart] = React.useState({ 1: 2, 4: 1, 7: 2 });
  const [mode, setMode] = React.useState('Dine-in');
  const items = MENU.filter(m => cat === 'All menu' ? true : cat === 'Promotions' ? m.promo : m.cat === cat);
  const add = id => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const dec = id => setCart(c => { const n = { ...c }; if (n[id] > 1) n[id]--; else delete n[id]; return n; });
  const lines = Object.entries(cart).map(([id, q]) => ({ ...MENU.find(m => m.id === +id), q }));
  const sub = lines.reduce((a, l) => a + l.price * l.q, 0);
  const vat = sub * 0.15, total = sub + vat;

  return (
    <div style={{ display: 'flex', height: '100%', background: 'var(--bg-app)' }}>
      {/* main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* search + filter */}
        <div style={{ display: 'flex', gap: 12, padding: '20px 24px 0' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, height: 48, padding: '0 16px', borderRadius: 14, background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
            <Icon name="search" size={19} color="var(--text-muted)" /><span style={{ color: 'var(--text-muted)', fontSize: 15 }}>Search menu…</span>
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: 8, height: 48, padding: '0 18px', borderRadius: 14, background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', cursor: 'pointer' }}><Icon name="sliders-horizontal" size={17} />Filter</button>
        </div>
        {/* category chips */}
        <div style={{ display: 'flex', gap: 9, padding: '16px 24px', overflowX: 'auto' }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{ whiteSpace: 'nowrap', padding: '9px 18px', borderRadius: 999, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', border: '1px solid', borderColor: cat === c ? 'var(--accent-order)' : 'var(--border-strong)', background: cat === c ? 'var(--accent-order)' : 'var(--bg-surface)', color: cat === c ? '#fff' : 'var(--text-secondary)' }}>{c}</button>
          ))}
        </div>
        {/* grid */}
        <div style={{ flex: 1, overflow: 'auto', padding: '4px 24px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(184px,1fr))', gap: 16, alignContent: 'start' }}>
          {items.map(m => {
            const q = cart[m.id];
            return (
              <div key={m.id} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 18, boxShadow: 'var(--shadow-soft)' }}>
                <div style={{ position: 'relative' }}>
                  <Thumb g={m.g} h={104} round="17px 17px 0 0" />
                  {m.promo && <span style={{ position: 'absolute', top: 10, insetInlineStart: 10, background: 'var(--accent-order)', color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 999 }}>Promo</span>}
                </div>
                <div style={{ padding: '13px 14px' }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{m.avail} available</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 11 }}>
                    <span style={{ fontWeight: 700, color: 'var(--accent-order)', fontVariantNumeric: 'tabular-nums' }}>{money(m.price)}</span>
                    {q ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button onClick={() => dec(m.id)} style={qbtn(false)}><Icon name="minus" size={16} /></button>
                        <span style={{ minWidth: 16, textAlign: 'center', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{q}</span>
                        <button onClick={() => add(m.id)} style={qbtn(true)}><Icon name="plus" size={16} /></button>
                      </div>
                    ) : (
                      <button onClick={() => add(m.id)} style={qbtn(true)}><Icon name="plus" size={18} /></button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* cart panel */}
      <aside style={{ width: 360, flex: 'none', background: 'var(--bg-surface)', borderInlineStart: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div><div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>Current order</div><div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 600, color: 'var(--text-primary)' }}>#569124</div></div>
            <button style={{ width: 38, height: 38, borderRadius: 11, border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', display: 'grid', placeItems: 'center', cursor: 'pointer' }}><Icon name="user-plus" size={18} color="var(--text-secondary)" /></button>
          </div>
          <div style={{ display: 'flex', gap: 6, background: 'var(--bg-inset)', padding: 4, borderRadius: 12, marginTop: 14 }}>
            {['Dine-in', 'Takeaway', 'Delivery'].map(t => (
              <button key={t} onClick={() => setMode(t)} style={{ flex: 1, border: 'none', background: mode === t ? 'var(--bg-surface)' : 'transparent', boxShadow: mode === t ? 'var(--shadow-soft)' : 'none', color: mode === t ? 'var(--accent-order)' : 'var(--text-muted)', fontWeight: 600, fontSize: 13, padding: '8px 0', borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit' }}>{t}</button>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {lines.length === 0 && <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: 40, fontSize: 14 }}>No items yet. Tap a dish to add.</div>}
          {lines.map(l => (
            <div key={l.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 46, flex: 'none' }}><Thumb g={l.g} h={46} /></div>
              <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{l.name}</div><div style={{ fontSize: 12.5, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>{money(l.price)}</div></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <button onClick={() => dec(l.id)} style={qbtn(false, 28)}><Icon name="minus" size={14} /></button>
                <span style={{ minWidth: 14, textAlign: 'center', fontWeight: 700, fontVariantNumeric: 'tabular-nums', fontSize: 14 }}>{l.q}</span>
                <button onClick={() => add(l.id)} style={qbtn(true, 28)}><Icon name="plus" size={14} /></button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: 22, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px 12px', borderRadius: 11, border: '1px dashed var(--border-strong)', marginBottom: 14, color: 'var(--text-muted)', fontSize: 13.5 }}><Icon name="ticket-percent" size={17} color="var(--accent-order)" />Add voucher code</div>
          <Row k="Subtotal" v={money(sub)} /><Row k="VAT 15%" v={money(vat)} />
          <Row k="Total" v={money(total)} big />
          <button style={{ width: '100%', height: 52, marginTop: 14, border: 'none', borderRadius: 14, background: 'var(--accent-order)', color: '#fff', fontFamily: 'inherit', fontSize: 16, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}><Icon name="check-circle-2" size={20} />Send to kitchen</button>
        </div>
      </aside>
    </div>
  );
}

const qbtn = (primary, s = 34) => ({ width: s, height: s, borderRadius: s > 30 ? 10 : 8, border: primary ? 'none' : '1px solid var(--border-strong)', background: primary ? 'var(--accent-order)' : 'var(--bg-surface)', color: primary ? '#fff' : 'var(--text-secondary)', display: 'grid', placeItems: 'center', cursor: 'pointer' });
const Row = ({ k, v, big }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: big ? '10px 0 0' : '5px 0', fontSize: big ? 18 : 14, fontWeight: big ? 700 : 500, color: big ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
    <span>{k}</span><span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--text-primary)' }}>{v}</span>
  </div>
);

Object.assign(window, { OrderDesk });
