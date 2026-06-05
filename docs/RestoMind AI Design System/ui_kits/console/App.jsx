/* global React, Icon, Btn, Badge, Avatar, ExecutiveDashboard, FinanceDashboard, CampaignDashboard, StaffSchedule, AIWorkspace */
// RestoMind AI — Console UI Kit · app shell + router

const NAV = [
  { group: 'Intelligence', items: [['Executive', 'layout-dashboard', 'exec'], ['AI Workspace', 'sparkles', 'ai']] },
  { group: 'Operations', items: [['Campaigns', 'megaphone', 'campaigns'], ['Staff', 'users', 'staff']] },
  { group: 'Finance', items: [['Finance', 'wallet', 'finance']] },
];
const TITLES = { exec: 'Executive overview', finance: 'Finance', campaigns: 'Campaign analytics', staff: 'Staff scheduling', ai: 'AI workspace' };

function Sidebar({ view, setView, collapsed, setCollapsed }) {
  const w = collapsed ? 80 : 256;
  return (
    <aside style={{ width: w, flex: 'none', background: 'var(--bg-surface)', borderInlineEnd: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', transition: 'width .26s var(--ease-in-out)', overflow: 'hidden' }}>
      <div style={{ height: 64, display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '0 18px' : '0 20px' }}>
        <img src="../../assets/logo-mark.svg" alt="" style={{ width: 36, height: 36, borderRadius: 11, flex: 'none' }} />
        {!collapsed && <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-.02em', color: 'var(--text-primary)' }}>RestoMind</span>}
      </div>
      <div style={{ padding: collapsed ? '8px 14px' : '8px 16px' }}>
        <button onClick={() => { }} style={{ width: '100%', height: 42, display: 'flex', alignItems: 'center', gap: 10, justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? 0 : '0 12px', borderRadius: 12, border: '1px solid var(--border-subtle)', background: 'var(--bg-surface-soft)', cursor: 'pointer', fontFamily: 'inherit' }}>
          <Avatar name="Downtown" size={26} tone="var(--brand-primary)" color="#fff" />
          {!collapsed && <div style={{ textAlign: 'start', flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Downtown branch</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>4 branches</div></div>}
          {!collapsed && <Icon name="chevrons-up-down" size={15} color="var(--text-muted)" />}
        </button>
      </div>
      <nav style={{ flex: 1, overflow: 'auto', padding: collapsed ? '8px 14px' : '8px 16px' }}>
        {NAV.map((g, gi) => (
          <div key={gi} style={{ marginBottom: 22 }}>
            {!collapsed && <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--text-muted)', padding: '0 12px 8px' }}>{g.group}</div>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {g.items.map(([label, icon, id]) => {
                const on = view === id;
                return (
                  <button key={id} onClick={() => setView(id)} title={label} style={{
                    display: 'flex', alignItems: 'center', gap: 11, justifyContent: collapsed ? 'center' : 'flex-start',
                    height: 44, padding: collapsed ? 0 : '0 12px', borderRadius: 12, border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                    fontSize: 14, fontWeight: on ? 600 : 500, background: on ? 'var(--brand-primary-soft)' : 'transparent',
                    color: on ? 'var(--brand-primary)' : 'var(--text-secondary)', transition: 'background .15s',
                  }}>
                    <Icon name={icon} size={20} color={on ? 'var(--brand-primary)' : 'var(--text-muted)'} />
                    {!collapsed && label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div style={{ padding: collapsed ? '12px 14px' : '12px 16px', borderTop: '1px solid var(--border-subtle)' }}>
        <button onClick={() => setCollapsed(c => !c)} style={{ width: '100%', height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 10, border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13 }}>
          <Icon name={collapsed ? 'panel-left-open' : 'panel-left-close'} size={18} />{!collapsed && 'Collapse'}
        </button>
      </div>
    </aside>
  );
}

function Topbar({ view, dark, setDark, rtl, setRtl }) {
  return (
    <header style={{ height: 64, flex: 'none', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px' }}>
      <h2 className="rm-h3" style={{ margin: 0, whiteSpace: 'nowrap' }}>{TITLES[view]}</h2>
      <div style={{ flex: 1, maxWidth: 460, marginInline: 'auto', display: 'flex', alignItems: 'center', gap: 10, height: 42, padding: '0 14px', borderRadius: 999, background: 'var(--bg-inset)' }}>
        <Icon name="sparkles" size={17} color="var(--accent-ai)" />
        <span style={{ flex: 1, color: 'var(--text-muted)', fontSize: 14 }}>Ask or search anything…</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-surface)', padding: '2px 7px', borderRadius: 6, border: '1px solid var(--border-subtle)' }}>⌘K</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <IconBtn icon="languages" onClick={() => setRtl(r => !r)} active={rtl} title="Toggle RTL" />
        <IconBtn icon={dark ? 'sun' : 'moon'} onClick={() => setDark(d => !d)} title="Toggle theme" />
        <IconBtn icon="bell" dot />
        <div style={{ width: 1, height: 28, background: 'var(--border-subtle)', margin: '0 4px' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <Avatar name="Karim O" size={34} />
          <div style={{ lineHeight: 1.2 }}><div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Karim O.</div><div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Owner</div></div>
        </div>
      </div>
    </header>
  );
}

function IconBtn({ icon, onClick, dot, active, title }) {
  return (
    <button onClick={onClick} title={title} style={{ position: 'relative', width: 40, height: 40, borderRadius: 11, border: '1px solid', borderColor: active ? 'var(--brand-primary)' : 'var(--border-subtle)', background: active ? 'var(--brand-primary-soft)' : 'var(--bg-surface)', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
      <Icon name={icon} size={18} color={active ? 'var(--brand-primary)' : 'var(--text-secondary)'} />
      {dot && <span style={{ position: 'absolute', top: 9, insetInlineEnd: 9, width: 7, height: 7, borderRadius: '50%', background: 'var(--accent-order)', border: '1.5px solid var(--bg-surface)' }} />}
    </button>
  );
}

function App() {
  const [view, setView] = React.useState('exec');
  const [collapsed, setCollapsed] = React.useState(false);
  const [dark, setDark] = React.useState(false);
  const [rtl, setRtl] = React.useState(false);
  React.useEffect(() => { document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light'); }, [dark]);
  React.useEffect(() => { document.documentElement.setAttribute('dir', rtl ? 'rtl' : 'ltr'); }, [rtl]);
  const views = { exec: ExecutiveDashboard, finance: FinanceDashboard, campaigns: CampaignDashboard, staff: StaffSchedule, ai: AIWorkspace };
  const View = views[view];
  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-app)', color: 'var(--text-primary)' }}>
      <Sidebar view={view} setView={setView} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Topbar view={view} dark={dark} setDark={setDark} rtl={rtl} setRtl={setRtl} />
        <main key={view} style={{ flex: 1, overflow: 'auto', padding: 24 }}>
          <View />
        </main>
      </div>
      <style>{`main::-webkit-scrollbar{width:10px}main::-webkit-scrollbar-thumb{background:var(--border-strong);border-radius:99px;border:3px solid var(--bg-app)}`}</style>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
