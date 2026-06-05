/* global React, Icon, Btn, Badge, Card, Avatar, Segmented, Sparkline, Bars, Donut, Gauge */
// RestoMind AI — Console UI Kit · dashboard views

const Eyebrow = ({ children, color = 'var(--text-muted)' }) => (
  <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em', color }}>{children}</div>
);
const SectionTitle = ({ children, action }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
    <h3 className="rm-h3" style={{ margin: 0 }}>{children}</h3>{action}
  </div>
);

function KpiTile({ label, value, cur, delta, deltaUp, icon, tone = 'var(--brand-primary)', soft = 'var(--brand-primary-soft)', featured, spark }) {
  return (
    <Card pad={17} hover style={featured ? { background: 'var(--brand-primary)', border: 'none', color: '#fff', gridColumn: 'span 2' } : {}}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon name={icon} size={16} color={featured ? 'rgba(255,255,255,.8)' : 'var(--text-muted)'} />
        <span style={{ fontSize: 12.5, fontWeight: 600, color: featured ? 'rgba(255,255,255,.85)' : 'var(--text-muted)' }}>{label}</span>
        <span style={{ marginInlineStart: 'auto', width: 30, height: 30, borderRadius: 8, display: 'grid', placeItems: 'center', background: featured ? 'rgba(255,255,255,.15)' : soft }}>
          <Icon name={featured ? 'arrow-up-right' : icon} size={16} color={featured ? '#fff' : tone} />
        </span>
      </div>
      <div className="rm-kpi" style={{ fontSize: featured ? 40 : 30, marginTop: 10, color: featured ? '#fff' : 'var(--text-primary)' }}>
        {cur && <span style={{ fontSize: '.5em', color: featured ? 'rgba(255,255,255,.7)' : 'var(--text-muted)' }}>{cur} </span>}{value}
      </div>
      {spark ? <div style={{ marginTop: 8 }}><Sparkline data={spark} color={featured ? '#fff' : tone} w={featured ? 280 : 150} fill /></div> :
        delta && <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5, fontWeight: 600, marginTop: 6, color: deltaUp ? '#0E9F5B' : 'var(--accent-danger)' }}>
          <Icon name={deltaUp ? 'arrow-up' : 'arrow-down'} size={13} />{delta}</div>}
    </Card>
  );
}

// ---------------- Executive Dashboard ----------------
function ExecutiveDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <AIBrief />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        <KpiTile featured label="Today's revenue" cur="SAR" value="487,592" icon="trending-up" spark={[40, 62, 48, 80, 66, 92, 100]} />
        <KpiTile label="Orders" value="1,284" delta="+3.2%" deltaUp icon="receipt" tone="var(--accent-order)" soft="var(--accent-order-soft)" />
        <KpiTile label="Avg ticket" cur="SAR" value="48.83" delta="+2.7%" deltaUp icon="credit-card" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
        <Card pad={22} hover>
          <SectionTitle action={<Segmented options={['Week', 'Month', 'Quarter']} value="Week" onChange={() => { }} />}>Revenue vs target</SectionTitle>
          <Bars labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} series={[[14, 17, 9, 16, 12, 21, 19], [12, 11, 22, 7, 11, 14, 11]]} />
          <div style={{ display: 'flex', gap: 18, marginTop: 14 }}>
            <Legend color="var(--chart-1)" label="Dine-in" /><Legend color="var(--chart-2)" label="Direct online" />
          </div>
        </Card>
        <Card pad={22} hover>
          <SectionTitle>Channel mix</SectionTitle>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <Donut size={140} segments={[{ value: 46, color: 'var(--chart-1)' }, { value: 28, color: 'var(--chart-3)' }, { value: 18, color: 'var(--chart-2)' }, { value: 8, color: 'var(--chart-4)' }]}
              center={<div><div className="rm-kpi" style={{ fontSize: 26 }}>1,284</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>orders</div></div>} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Legend color="var(--chart-1)" label="Dine-in" val="46%" /><Legend color="var(--chart-3)" label="Delivery apps" val="28%" />
              <Legend color="var(--chart-2)" label="Direct" val="18%" /><Legend color="var(--chart-4)" label="Pickup" val="8%" />
            </div>
          </div>
        </Card>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card pad={22} hover>
          <SectionTitle action={<Badge tone="prep" dot>Healthy</Badge>}>Branch health</SectionTitle>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <Gauge value={86} label="Score" color="var(--brand-primary)" />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <HealthRow label="Kitchen speed" val={92} /><HealthRow label="Stock readiness" val={78} tone="var(--accent-order)" /><HealthRow label="Satisfaction" val={88} tone="var(--prep-500)" />
            </div>
          </div>
        </Card>
        <Card pad={22} hover>
          <SectionTitle action={<Btn variant="ghost" size="sm" iconEnd="chevron-right">All alerts</Btn>}>Needs your attention</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <AlertRow icon="alert-triangle" tone="warning" title="3 ingredients below par" sub="Basil, mozzarella, lime — reorder today" />
            <AlertRow icon="clock" tone="danger" title="Kitchen time 31% over target" sub="Peak 7–9pm dinner service" />
            <AlertRow icon="megaphone" tone="ai" title="Weekend campaign ready to launch" sub="AI drafted 3 creative variants" />
          </div>
        </Card>
      </div>
    </div>
  );
}

const Legend = ({ color, label, val }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--text-secondary)' }}>
    <span style={{ width: 9, height: 9, borderRadius: 3, background: color }} />{label}{val && <b style={{ marginInlineStart: 'auto', color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>{val}</b>}
  </div>
);
const HealthRow = ({ label, val, tone = 'var(--brand-primary)' }) => (
  <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}><span style={{ color: 'var(--text-secondary)' }}>{label}</span><b className="rm-num" style={{ color: 'var(--text-primary)' }}>{val}%</b></div>
    <div style={{ height: 7, borderRadius: 99, background: 'var(--chart-track)' }}><div style={{ height: '100%', width: val + '%', borderRadius: 99, background: tone }} /></div>
  </div>
);
const AlertRow = ({ icon, tone, title, sub }) => {
  const map = { warning: ['#D97E06', 'var(--warning-50)'], danger: ['#B42318', 'var(--danger-50)'], ai: ['var(--accent-ai)', 'var(--accent-ai-soft)'] };
  const [c, b] = map[tone];
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '11px 12px', borderRadius: 12, background: 'var(--bg-surface-soft)' }}>
      <span style={{ width: 34, height: 34, borderRadius: 9, background: b, display: 'grid', placeItems: 'center', flex: 'none' }}><Icon name={icon} size={17} color={c} /></span>
      <div style={{ flex: 1 }}><div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>{title}</div><div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{sub}</div></div>
      <Icon name="chevron-right" size={16} color="var(--text-muted)" />
    </div>
  );
};

function AIBrief() {
  return (
    <Card pad={20} style={{ boxShadow: 'var(--shadow-glow-ai), var(--shadow-soft)', border: '1px solid var(--accent-ai-soft)' }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <span style={{ width: 38, height: 38, borderRadius: 11, background: 'var(--accent-ai-soft)', display: 'grid', placeItems: 'center', flex: 'none' }}><Icon name="sparkles" size={20} color="var(--accent-ai)" /></span>
        <div style={{ flex: 1 }}>
          <Eyebrow color="var(--accent-ai)">AI daily brief · 8:02am</Eyebrow>
          <div className="rm-title" style={{ margin: '4px 0 6px' }}>Strong morning, but dinner needs prep ahead</div>
          <div className="rm-body" style={{ maxWidth: 720 }}>Revenue is up <b style={{ color: 'var(--text-primary)' }}>12.5%</b> vs yesterday, led by direct online orders. Dinner cook times rose to 22 min last night — prep Linguine and Basil Salad bases before 6pm to protect speed.</div>
          <div style={{ display: 'flex', gap: 9, marginTop: 14 }}>
            <Btn variant="ai" size="sm" icon="check">Create prep task</Btn>
            <Btn variant="secondary" size="sm" icon="bar-chart-2">Explain</Btn>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ---------------- Finance Dashboard ----------------
function FinanceDashboard() {
  const inv = [
    ['#INV-2048', 'Fresh Market Co.', 'FM', 'danger', 'Overdue', '2 days ago', 'SAR 4,280'],
    ['#INV-2051', 'Gulf Dairy', 'GD', 'warning', 'Due soon', 'in 3 days', 'SAR 1,940'],
    ['#INV-2052', 'Prime Beverages', 'PB', 'success', 'Paid', '—', 'SAR 2,610'],
    ['#INV-2055', 'Olive & Co.', 'OC', 'warning', 'Due soon', 'in 6 days', 'SAR 980'],
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        <KpiTile label="Cash balance" cur="SAR" value="184,920" delta="+5.1%" deltaUp icon="wallet" tone="var(--accent-finance)" soft="var(--accent-finance-soft)" />
        <KpiTile label="Available payout" cur="SAR" value="62,400" icon="landmark" tone="var(--accent-finance)" soft="var(--accent-finance-soft)" />
        <KpiTile label="Overdue" cur="SAR" value="4,280" delta="1 invoice" icon="alert-circle" tone="var(--danger-500)" soft="var(--danger-50)" />
        <KpiTile label="Expenses MTD" cur="SAR" value="98,140" delta="-2.4%" icon="trending-down" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <Card pad={22} hover>
          <SectionTitle action={<Segmented options={['Day', 'Week', 'Month']} value="Month" onChange={() => { }} />}>Revenue vs expenses</SectionTitle>
          <Bars labels={['W1', 'W2', 'W3', 'W4']} series={[[42, 38, 51, 47], [28, 31, 26, 33]]} colors={['var(--chart-1)', 'var(--accent-order)']} max={60} />
          <div style={{ display: 'flex', gap: 18, marginTop: 14 }}><Legend color="var(--chart-1)" label="Revenue" /><Legend color="var(--accent-order)" label="Expenses" /></div>
        </Card>
        <Card pad={22} hover>
          <SectionTitle>Expense breakdown</SectionTitle>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Donut size={130} segments={[{ value: 42, color: 'var(--chart-1)' }, { value: 24, color: 'var(--chart-3)' }, { value: 20, color: 'var(--chart-4)' }, { value: 14, color: 'var(--chart-5)' }]} center={<div><div className="rm-kpi" style={{ fontSize: 18 }}>98.1k</div></div>} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <Legend color="var(--chart-1)" label="Food cost" val="42%" /><Legend color="var(--chart-3)" label="Labor" val="24%" /><Legend color="var(--chart-4)" label="Rent" val="20%" /><Legend color="var(--chart-5)" label="Other" val="14%" />
            </div>
          </div>
        </Card>
      </div>
      <Card pad={0} hover>
        <div style={{ padding: '18px 22px' }}><SectionTitle action={<Btn variant="secondary" size="sm" icon="download">Export</Btn>}>Supplier invoices</SectionTitle></div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
          <thead><tr>{['Invoice', 'Supplier', 'Status', 'Due', 'Amount', ''].map((h, i) => <th key={i} style={{ textAlign: i > 3 ? 'end' : 'start', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.04em', color: 'var(--text-muted)', padding: '0 22px 12px' }}>{h}</th>)}</tr></thead>
          <tbody>{inv.map((r, i) => (
            <tr key={i} style={{ borderTop: '1px solid var(--border-subtle)' }}>
              <td style={{ padding: '13px 22px', fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--text-primary)' }}>{r[0]}</td>
              <td style={{ padding: '13px 22px' }}><div style={{ display: 'flex', alignItems: 'center', gap: 9, fontWeight: 500, color: 'var(--text-primary)' }}><Avatar name={r[1]} /> {r[1]}</div></td>
              <td style={{ padding: '13px 22px' }}><Badge tone={r[3]} dot>{r[4]}</Badge></td>
              <td style={{ padding: '13px 22px', color: 'var(--text-secondary)' }}>{r[5]}</td>
              <td style={{ padding: '13px 22px', textAlign: 'end', fontWeight: 600, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>{r[6]}</td>
              <td style={{ padding: '13px 22px', textAlign: 'end' }}><Btn variant={r[3] === 'success' ? 'ghost' : 'finance' in {} ? 'secondary' : 'secondary'} size="sm">{r[3] === 'success' ? 'View' : 'Pay'}</Btn></td>
            </tr>))}</tbody>
        </table>
      </Card>
    </div>
  );
}

Object.assign(window, { ExecutiveDashboard, FinanceDashboard, Eyebrow, SectionTitle, Legend, KpiTile, AIBrief });
