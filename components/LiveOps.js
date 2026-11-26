'use client';
import { useEffect, useState } from 'react';

const pool = [
  { loc: 'Malad Mindspace', act: '6 Retail Promoters — Electronics Store', region: 'Navi Mumbai' },
  { loc: 'BKC, Bandra', act: '4 Team Leaders Supervising Campaign', region: 'Navi Mumbai' },
  { loc: 'Borivali West', act: '8 Hostesses & Registration Staff — B2B Expo', region: 'Thane' },
  { loc: 'Malad Mindspace', act: '10 Exhibition Staff — Trade Show', region: 'Mumbai' },
  { loc: 'Thane West', act: '14 Sales Promoters — Modern Trade Outlet', region: 'Mumbai' },
  { loc: 'Andheri West', act: '5 Brand Promoters — Product Launch', region: 'Mumbai' },
  { loc: 'Powai', act: '12 Sampling Staff — Mall Activation', region: 'Mumbai' },
  { loc: 'Vashi', act: '7 Field Supervisors — Roadshow', region: 'Navi Mumbai' },
  { loc: 'Lower Parel', act: '9 Hostesses — Corporate Event', region: 'Mumbai' },
  { loc: 'Goregaon East', act: '6 Registration Staff — Conference', region: 'Mumbai' },
];

const STATUS = ['active', 'deployed', 'inactive'];

const initial = [
  { id: 'a1', code: '#4E9I19', p: 30, s: 'active', ...pool[0] },
  { id: 'a2', code: '#NO16RG', p: 68, s: 'active', ...pool[1] },
  { id: 'a3', code: '#W4AZAN', p: 52, s: 'deployed', ...pool[2] },
  { id: 'a4', code: '#Y0V6B0', p: 73, s: 'deployed', ...pool[3] },
  { id: 'a5', code: '#UQ4UCF', p: 14, s: 'active', ...pool[4] },
];

const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const code = () => '#' + Math.random().toString(36).slice(2, 8).toUpperCase();

export default function LiveOps() {
  const [rows, setRows] = useState(initial);
  const [count, setCount] = useState(10127);
  const [dir, setDir] = useState('');
  const [tick, setTick] = useState(0);

  // table updates
  useEffect(() => {
    const id = setInterval(() => {
      setRows((prev) => {
        const roll = Math.random();
        if (roll < 0.35) {
          // new deployment comes in at the top
          const base = pool[rnd(0, pool.length - 1)];
          const row = { id: 'n' + Date.now(), code: code(), p: rnd(4, 20), s: 'active', ...base };
          return [row, ...prev.slice(0, 4)];
        }
        // update a random row: progress and/or status
        const i = rnd(0, prev.length - 1);
        return prev.map((r, k) => {
          if (k !== i) return r;
          const p = Math.max(5, Math.min(98, r.p + rnd(-18, 26)));
          const s = Math.random() < 0.4 ? STATUS[rnd(0, 2)] : r.s;
          return { ...r, p, s };
        });
      });
    }, 1900);
    return () => clearInterval(id);
  }, []);

  // counter goes up and down
  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => {
        let d = rnd(-9, 13);
        if (d === 0) d = 1;
        const n = Math.max(10080, Math.min(10240, c + d));
        setDir(n >= c ? 'up' : 'down');
        setTick((t) => t + 1);
        return n;
      });
    }, 1300);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="ops">
      <div className="ops-in">
        <div className="ops-left">
          {/* <div className="eq" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <b key={i} style={{ animationDelay: `${i * 0.18}s`, animationDuration: `${1.4 + (i % 3) * 0.35}s` }} />
            ))}
          </div> */}
          <span className="why-tag">On-Ground Operations</span>
          <h2>Active field teams across Mumbai region.</h2>
          <p className="ops-lead">Our promotional staff and supervisors operate across major commercial hubs, shopping malls, exhibition centers, and high-footfall venues.</p>
          <div className="ops-count">
            <strong key={tick} className={dir}>{count.toLocaleString('en-US')}+</strong>
            <span>Active Promoters Deployed</span>
          </div>
        </div>

        <div className="ops-table" role="table" aria-label="Live deployment activity">
          <div className="ot-head" role="row">
            <span>Location</span><span>Deployment Activity</span><span>Region</span><span>Status</span>
          </div>
          {rows.map((r) => (
            <div className="ot-row" role="row" key={r.id}>
              <div className="ot-loc"><b>{r.loc}</b><em>{r.code}</em></div>
              <div className="ot-act">
                <b>{r.act}</b>
                <div className="bar"><i style={{ width: `${r.p}%` }} /></div>
              </div>
              <div className="ot-reg">{r.region}</div>
              <div className={`ot-st ${r.s}`}><i />{r.s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}