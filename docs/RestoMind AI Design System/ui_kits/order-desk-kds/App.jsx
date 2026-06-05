/* global React, OrderDesk, KDS */
// RestoMind AI — Order Desk & KDS · mode switcher

function App() {
  const [mode, setMode] = React.useState('desk');
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#0b0f0e' }}>
      <div style={{ height: 46, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, background: '#0b0f0e' }}>
        <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,.08)', padding: 4, borderRadius: 11 }}>
          {[['desk', 'Smart Order Desk', 'shopping-cart'], ['kds', 'Kitchen Display', 'chef-hat']].map(([id, label]) => (
            <button key={id} onClick={() => setMode(id)} style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, padding: '7px 16px', borderRadius: 8, background: mode === id ? '#fff' : 'transparent', color: mode === id ? '#0F5B4C' : 'rgba(255,255,255,.7)' }}>{label}</button>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }} data-theme={mode === 'kds' ? 'dark' : 'light'}>
        {mode === 'desk' ? <OrderDesk /> : <KDS />}
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
