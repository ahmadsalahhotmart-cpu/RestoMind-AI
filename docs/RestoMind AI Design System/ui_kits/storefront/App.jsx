/* global React, Icon, CATS, DISHES, money, Thumb */
// RestoMind AI — Storefront app

function App() {
  const [cat, setCat] = React.useState('Popular');
  const [cart, setCart] = React.useState({ 1: 1, 7: 2 });
  const [open, setOpen] = React.useState(false);
  const add = id => { setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 })); };
  const dec = id => setCart(c => { const n = { ...c }; if (n[id] > 1) n[id]--; else delete n[id]; return n; });
  const list = DISHES.filter(d => cat === 'Popular' ? d.tag === 'Popular' || d.tag === 'Chef\u2019s pick' : cat === 'Offers' ? d.id % 2 === 0 : d.cat === cat);
  const lines = Object.entries(cart).map(([id, q]) => ({ ...DISHES.find(d => d.id === +id), q }));
  const count = lines.reduce((a, l) => a + l.q, 0);
  const sub = lines.reduce((a, l) => a + l.price * l.q, 0);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }}>
      {/* nav */}
      <header style={{ position: 'sticky', top: 0, zIndex: 20, background: 'rgba(246,247,244,.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', height: 68, display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px' }}>
          <img src="../../assets/logo-mark.svg" alt="" style={{ width: 36, height: 36, borderRadius: 11 }} />
          <div style={{ lineHeight: 1.1 }}><div style={{ fontWeight: 700, fontSize: 16 }}>RestoMind Kitchen</div><div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="map-pin" size={12} />Downtown · open till 11pm</div></div>
          <div style={{ flex: 1 }} />
          <div className="hide-sm" style={{ display: 'flex', alignItems: 'center', gap: 9, height: 42, padding: '0 16px', borderRadius: 999, background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', minWidth: 240 }}>
            <Icon name="search" size={17} color="var(--text-muted)" /><span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Search dishes…</span>
          </div>
          <button onClick={() => setOpen(true)} style={{ position: 'relative', height: 42, padding: '0 16px', borderRadius: 999, border: 'none', background: 'var(--accent-order)', color: '#fff', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontFamily: 'inherit' }}>
            <Icon name="shopping-bag" size={18} />{count > 0 && <span>{count}</span>}
          </button>
        </div>
      </header>

      <main style={{ maxWidth: 1080, margin: '0 auto', padding: '24px 24px 80px' }}>
        {/* hero */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 18, marginBottom: 28 }} className="hero">
          <div style={{ borderRadius: 24, background: 'linear-gradient(120deg,#0F5B4C,#16A672)', color: '#fff', padding: '34px 36px', position: 'relative', overflow: 'hidden' }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', opacity: .85 }}>Today only</span>
            <div className="rm-h1" style={{ color: '#fff', margin: '8px 0 6px', maxWidth: 360 }}>Fresh, made-to-order — delivered fast</div>
            <p style={{ fontSize: 15, opacity: .85, maxWidth: 380, margin: '0 0 20px' }}>Order direct from our kitchen and skip the delivery-app fees.</p>
            <button style={{ height: 46, padding: '0 22px', borderRadius: 13, border: 'none', background: 'var(--accent-order)', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer', fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 8 }}>Order now<Icon name="arrow-right" size={18} /></button>
          </div>
          <div style={{ borderRadius: 24, background: 'linear-gradient(140deg,#F4CFAE,#E0915A)', padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', color: '#5b2f12' }} className="hide-sm">
            <span style={{ alignSelf: 'flex-start', background: '#fff', color: 'var(--accent-order)', fontWeight: 700, fontSize: 13, padding: '6px 12px', borderRadius: 999 }}>30% OFF</span>
            <div><div style={{ fontSize: 22, fontWeight: 700 }}>Weekend bundle</div><div style={{ fontSize: 14, opacity: .8 }}>2 mains + 2 drinks</div></div>
          </div>
        </div>

        {/* categories */}
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4, marginBottom: 22 }}>
          {CATS.map(([c, ic]) => (
            <button key={c} onClick={() => setCat(c)} style={{ display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap', padding: '10px 18px', borderRadius: 999, border: '1px solid', borderColor: cat === c ? 'var(--accent-order)' : 'var(--border-strong)', background: cat === c ? 'var(--accent-order)' : 'var(--bg-surface)', color: cat === c ? '#fff' : 'var(--text-secondary)', fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}>
              <Icon name={ic} size={16} />{c}
            </button>
          ))}
        </div>

        {/* grid */}
        <h2 className="rm-h3" style={{ margin: '0 0 16px' }}>{cat}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 18 }}>
          {list.map(d => (
            <div key={d.id} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 20, padding: 14, boxShadow: 'var(--shadow-soft)' }}>
              <div style={{ position: 'relative' }}>
                <Thumb g={d.g} h={140} />
                {d.tag && <span style={{ position: 'absolute', top: 10, insetInlineStart: 10, background: 'var(--bg-surface)', color: 'var(--accent-order)', fontWeight: 700, fontSize: 11.5, padding: '4px 10px', borderRadius: 999, boxShadow: 'var(--shadow-soft)' }}>{d.tag}</span>}
              </div>
              <div style={{ padding: '14px 4px 4px' }}>
                <div style={{ fontSize: 16, fontWeight: 600 }}>{d.name}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3, minHeight: 34 }}>{d.desc}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 16, fontVariantNumeric: 'tabular-nums' }}>{money(d.price)}</span>
                  <button onClick={() => add(d.id)} style={{ height: 38, padding: cart[d.id] ? '0 6px' : '0 16px', borderRadius: 11, border: 'none', background: 'var(--accent-order)', color: '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 10 }}>
                    {cart[d.id] ? <><span onClick={e => { e.stopPropagation(); dec(d.id); }} style={{ width: 26, height: 26, display: 'grid', placeItems: 'center', borderRadius: 8, background: 'rgba(255,255,255,.2)' }}><Icon name="minus" size={15} /></span>{cart[d.id]}<span style={{ width: 26, height: 26, display: 'grid', placeItems: 'center', borderRadius: 8, background: 'rgba(255,255,255,.2)' }}><Icon name="plus" size={15} /></span></> : <><Icon name="plus" size={17} />Add</>}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* cart drawer */}
      {open && <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(7,11,10,.4)', zIndex: 40, animation: 'fade .2s' }} />}
      <aside style={{ position: 'fixed', top: 0, insetInlineEnd: 0, height: '100%', width: 380, maxWidth: '92vw', background: 'var(--bg-surface)', zIndex: 50, boxShadow: 'var(--shadow-modal)', transform: open ? 'translateX(0)' : 'translateX(110%)', transition: 'transform .28s var(--ease-out)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 22px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 17, fontWeight: 700 }}>Your order</div>
          <button onClick={() => setOpen(false)} style={{ width: 36, height: 36, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', display: 'grid', placeItems: 'center', cursor: 'pointer' }}><Icon name="x" size={18} color="var(--text-secondary)" /></button>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {lines.length === 0 && <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: 60 }}>Your bag is empty.</div>}
          {lines.map(l => (
            <div key={l.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 56, flex: 'none' }}><Thumb g={l.g} h={56} round={12} /></div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 14.5, fontWeight: 600 }}>{l.name}</div><div style={{ fontSize: 13, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>{money(l.price)}</div></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button onClick={() => dec(l.id)} style={cbtn}><Icon name="minus" size={14} /></button>
                <span style={{ minWidth: 14, textAlign: 'center', fontWeight: 700 }}>{l.q}</span>
                <button onClick={() => add(l.id)} style={cbtn}><Icon name="plus" size={14} /></button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: 22, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 6 }}><span>Subtotal</span><span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--text-primary)', fontWeight: 600 }}>{money(sub)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 14 }}><span>Delivery</span><span style={{ color: 'var(--prep-600)', fontWeight: 600 }}>Free</span></div>
          <button style={{ width: '100%', height: 52, border: 'none', borderRadius: 14, background: 'var(--accent-order)', color: '#fff', fontWeight: 700, fontSize: 16, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>Checkout · {money(sub)}<Icon name="arrow-right" size={19} /></button>
        </div>
      </aside>
      <style>{`@keyframes fade{from{opacity:0}to{opacity:1}}
        @media(max-width:720px){.hero{grid-template-columns:1fr!important}.hide-sm{display:none!important}}`}</style>
    </div>
  );
}
const cbtn = { width: 30, height: 30, borderRadius: 9, border: '1px solid var(--border-strong)', background: 'var(--bg-surface)', display: 'grid', placeItems: 'center', cursor: 'pointer', color: 'var(--text-secondary)' };

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
