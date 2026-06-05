/* global React, Icon, Btn, Badge, Card, Avatar, Segmented, Sparkline, Bars, Donut, Gauge, SectionTitle, Eyebrow, Legend, KpiTile */
// RestoMind AI — Console UI Kit · Campaigns, Staff, AI Workspace

// ---------------- Campaign Analytics ----------------
function CampaignDashboard() {
  const rows = [
    ['Instagram Ads', 'instagram', 'var(--accent-order)', 'SAR 8,200', 'SAR 41,300', '5.0x', 'up'],
    ['Google Search', 'search', 'var(--chart-5)', 'SAR 6,100', 'SAR 24,400', '4.0x', 'up'],
    ['WhatsApp Blast', 'message-circle', 'var(--prep-500)', 'SAR 1,400', 'SAR 9,800', '7.0x', 'up'],
    ['TikTok', 'video', 'var(--accent-ai)', 'SAR 3,900', 'SAR 7,200', '1.8x', 'down'],
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        <KpiTile label="Ad spend" cur="SAR" value="19,600" icon="megaphone" tone="var(--accent-order)" soft="var(--accent-order-soft)" />
        <KpiTile label="Attributed revenue" cur="SAR" value="82,700" delta="+18%" deltaUp icon="trending-up" />
        <KpiTile label="Blended ROAS" value="4.2x" delta="+0.6x" deltaUp icon="target" tone="var(--prep-500)" soft="var(--prep-50)" />
        <KpiTile label="New customers" value="312" delta="+9%" deltaUp icon="user-plus" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 16 }}>
        <Card pad={22} hover style={{ boxShadow: 'var(--shadow-glow-ai), var(--shadow-soft)', border: '1px solid var(--accent-ai-soft)' }}>
          <Eyebrow color="var(--accent-ai)">AI recommendation</Eyebrow>
          <div className="rm-title" style={{ margin: '5px 0 6px' }}>Shift 20% budget from TikTok to WhatsApp</div>
          <div className="rm-body">WhatsApp returns <b style={{ color: 'var(--text-primary)' }}>7.0x</b> vs TikTok's 1.8x. Reallocating ~SAR 800/day could lift weekly revenue by an estimated SAR 11k.</div>
          <div style={{ display: 'flex', gap: 9, marginTop: 14 }}><Btn variant="ai" size="sm" icon="wand-2">Build campaign</Btn><Btn variant="secondary" size="sm">Dismiss</Btn></div>
        </Card>
        <Card pad={22} hover>
          <SectionTitle action={<Segmented options={['ROAS', 'Revenue', 'Spend']} value="ROAS" onChange={() => { }} />}>Channel performance</SectionTitle>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
            <thead><tr>{['Channel', 'Spend', 'Revenue', 'ROAS'].map((h, i) => <th key={i} style={{ textAlign: i ? 'end' : 'start', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.04em', color: 'var(--text-muted)', padding: '0 0 10px' }}>{h}</th>)}</tr></thead>
            <tbody>{rows.map((r, i) => (
              <tr key={i} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '11px 0' }}><div style={{ display: 'flex', alignItems: 'center', gap: 9, fontWeight: 600, color: 'var(--text-primary)' }}><span style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--bg-inset)', display: 'grid', placeItems: 'center' }}><Icon name={r[1]} size={15} color={r[2]} /></span>{r[0]}</div></td>
                <td style={{ textAlign: 'end', color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums' }}>{r[3]}</td>
                <td style={{ textAlign: 'end', fontWeight: 600, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>{r[4]}</td>
                <td style={{ textAlign: 'end' }}><Badge tone={r[6] === 'up' ? 'success' : 'danger'}>{r[5]}</Badge></td>
              </tr>))}</tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

// ---------------- Staff Schedule ----------------
function StaffSchedule() {
  const staff = [
    ['Layla Hassan', 'Head Chef', [1, 1, 1, 0, 1, 1, 0]],
    ['Omar Nabil', 'Line Cook', [1, 1, 0, 1, 1, 0, 1]],
    ['Sara Khoury', 'Server', [0, 1, 1, 1, 0, 1, 1]],
    ['Yusuf Adel', 'Cashier', [1, 0, 1, 1, 1, 1, 0]],
    ['Mona Saleh', 'Barista', [1, 1, 1, 0, 0, 1, 1]],
  ];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const shiftColors = ['var(--brand-primary-soft)', 'var(--accent-order-soft)', 'var(--staff-soft)'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        <KpiTile label="On shift now" value="8" icon="users" tone="var(--accent-staff)" soft="var(--accent-staff-soft)" />
        <KpiTile label="Hours this week" value="264" delta="hrs" icon="clock" />
        <KpiTile label="Open shifts" value="3" delta="needs cover" icon="calendar-x" tone="var(--danger-500)" soft="var(--danger-50)" />
        <KpiTile label="Est. payroll" cur="SAR" value="18,420" icon="banknote" tone="var(--accent-finance)" soft="var(--accent-finance-soft)" />
      </div>
      <Card pad={22} hover>
        <SectionTitle action={<div style={{ display: 'flex', gap: 9 }}><Segmented options={['This week', 'Next week']} value="This week" onChange={() => { }} /><Btn variant="primary" size="sm" icon="plus">Add shift</Btn></div>}>Shift calendar</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '180px repeat(7,1fr)', gap: 8 }}>
          <div />
          {days.map(d => <div key={d} style={{ textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', paddingBottom: 4 }}>{d}</div>)}
          {staff.map((s, si) => (
            <React.Fragment key={si}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Avatar name={s[0]} size={30} tone="var(--accent-staff-soft)" color="var(--staff-600)" />
                <div><div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{s[0]}</div><div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{s[1]}</div></div>
              </div>
              {s[2].map((on, di) => (
                <div key={di} style={{ height: 44, borderRadius: 10, background: on ? shiftColors[si % 3] : 'var(--bg-inset)', border: on ? 'none' : '1px dashed var(--border-subtle)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 600, color: on ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                  {on ? (di % 2 ? '12–8p' : '8a–4p') : '+'}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ---------------- AI Workspace ----------------
function AIWorkspace() {
  const [msgs, setMsgs] = React.useState([
    { role: 'user', text: 'Why did profit dip last Tuesday?' },
    { role: 'ai', title: 'Tuesday profit dropped 14% on higher food cost', body: 'Revenue was flat, but food cost spiked to 38% of sales (target 30%). The driver was over-prep of seafood that went to waste. Tightening Tuesday seafood prep to forecast would recover ~SAR 1,900/week.', chips: ['Create prep rule', 'Explain', 'View waste report'] },
  ]);
  const [input, setInput] = React.useState('');
  const send = () => {
    if (!input.trim()) return;
    setMsgs(m => [...m, { role: 'user', text: input }, { role: 'thinking' }]);
    const q = input; setInput('');
    setTimeout(() => setMsgs(m => m.filter(x => x.role !== 'thinking').concat({ role: 'ai', title: 'Here\u2019s what the data shows', body: 'Based on your last 30 days, ' + q.toLowerCase().replace(/\?$/, '') + ' correlates most with dinner-service staffing. I can draft an action plan.', chips: ['Draft plan', 'Explain', 'Export'] })), 1300);
  };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, height: '100%' }}>
      <Card pad={0} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 30, height: 30, borderRadius: 9, background: 'var(--accent-ai-soft)', display: 'grid', placeItems: 'center' }}><Icon name="sparkles" size={17} color="var(--accent-ai)" /></span>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>RestoMind AI</div>
          <Badge tone="ai" dot>Connected to 4 data sources</Badge>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {msgs.map((m, i) => m.role === 'user' ? (
            <div key={i} style={{ alignSelf: 'flex-end', maxWidth: '70%', background: 'var(--brand-primary)', color: '#fff', padding: '11px 15px', borderRadius: '14px 14px 4px 14px', fontSize: 14 }}>{m.text}</div>
          ) : m.role === 'thinking' ? (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 9, color: 'var(--text-muted)', fontSize: 14 }}><Icon name="sparkles" size={16} color="var(--accent-ai)" /> Analyzing your branch data<Dots /></div>
          ) : (
            <div key={i} style={{ maxWidth: '85%', background: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)', padding: 16, borderRadius: '14px 14px 14px 4px' }}>
              <Eyebrow color="var(--accent-ai)">AI insight</Eyebrow>
              <div className="rm-title" style={{ fontSize: 16, margin: '4px 0 6px' }}>{m.title}</div>
              <div className="rm-body">{m.body}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>{m.chips.map((c, ci) => <Btn key={ci} variant={ci === 0 ? 'ai' : 'secondary'} size="sm" icon={ci === 0 ? 'check' : undefined}>{c}</Btn>)}</div>
            </div>
          ))}
        </div>
        <div style={{ padding: 16, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-surface)', border: '1px solid var(--border-strong)', borderRadius: 14, padding: '8px 8px 8px 14px' }}>
            <Icon name="sparkles" size={18} color="var(--accent-ai)" />
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask about sales, orders, campaigns, or inventory\u2026" style={{ flex: 1, border: 'none', outline: 'none', font: 'inherit', fontSize: 14.5, background: 'transparent', color: 'var(--text-primary)' }} />
            <Btn variant="primary" size="sm" onClick={send} style={{ width: 36, padding: 0 }}><Icon name="arrow-up" size={17} /></Btn>
          </div>
        </div>
      </Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Card pad={16}><Eyebrow>Suggested prompts</Eyebrow>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
            {['Top 5 items by margin', 'Forecast tomorrow\u2019s prep', 'Which branch is underperforming?', 'Draft a weekend offer'].map((p, i) => (
              <button key={i} onClick={() => setInput(p)} style={{ textAlign: 'start', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', borderRadius: 10, padding: '9px 12px', fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'inherit' }}>{p}</button>
            ))}
          </div>
        </Card>
        <Card pad={16}><Eyebrow>Data sources</Eyebrow>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 10 }}>
            {[['POS', 'check'], ['Payments', 'check'], ['Inventory', 'check'], ['Ads manager', 'check']].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-primary)' }}><Icon name="circle-check" size={15} color="var(--prep-600)" />{s[0]}</div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Dots() {
  return <span style={{ display: 'inline-flex', gap: 4, marginInlineStart: 4 }}>
    {[0, 1, 2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-ai)', animation: `rmdot 1s ${i * .2}s infinite alternate` }} />)}
    <style>{`@keyframes rmdot{to{opacity:.25;transform:translateY(-3px)}}`}</style>
  </span>;
}

Object.assign(window, { CampaignDashboard, StaffSchedule, AIWorkspace });
