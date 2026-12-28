import React, { useState } from 'react';

const CATS = [['Personal', '#8b5cf6'], ['Friends', '#4f8cff'], ['Family', '#2fbf90'], ['Work', '#f3a33c'], ['College', '#8f93b3'], ['Other', '#d46aa8']];
const DAY = 86400000;
const cat = (c) => CATS.find(([n]) => n.toLowerCase() === c.category?.toLowerCase())?.[0] || 'Other';

// Number of current contacts that existed at each of 7 evenly spaced points.
const series = (list, days) => Array.from({ length: 7 }, (_, i) => {
  const t = Date.now() - (days * DAY * (6 - i)) / 6;
  return { t, n: list.filter((c) => Date.parse(c.createdAt) <= t).length };
});

const Line = ({ points, color, w, h }) => {
  const max = Math.max(1, ...points.map((p) => p.n));
  const xy = points.map((p, i) => `${4 + (i * (w - 8)) / 6},${h - 4 - (p.n / max) * (h - 8)}`);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%">
      <polyline points={xy.join(' ')} fill="none" stroke={color} strokeWidth="2" />
      {xy.map((v, i) => <circle key={i} cx={v.split(',')[0]} cy={v.split(',')[1]} r="3" fill={color}><title>{points[i].n}</title></circle>)}
    </svg>
  );
};

const Insights = ({ contacts }) => {
  const [days, setDays] = useState(30);
  const groups = CATS.map(([name, color]) => ({ name, color, list: contacts.filter((c) => cat(c) === name) }));
  const cards = [{ name: 'Total Contacts', color: '#8b5cf6', list: contacts }, ...groups.slice(0, 3)];
  const activity = series(contacts, days);
  const dated = contacts.some((c) => !Number.isNaN(Date.parse(c.createdAt)));
  let start = 0;
  const stops = groups.filter((g) => g.list.length).map((g) => {
    const from = start;
    start += (g.list.length / contacts.length) * 100;
    return `${g.color} ${from}% ${start}%`;
  });
  return (
    <>
      <div className="stats">
        {cards.map((c) => (
          <div className="panel stat" key={c.name}>
            <div><strong>{c.list.length}</strong><span>{c.name}</span></div>
            <Line points={series(c.list, 30)} color={c.color} w={110} h={46} />
          </div>
        ))}
      </div>
      <div className="charts">
        <div className="panel">
          <div className="panel-head">
            <h3>Contact Activity</h3>
            <div>{[[7, '7D'], [30, '30D'], [90, '90D'], [365, '1Y']].map(([d, l]) => (
              <button key={d} className={d === days ? 'range on' : 'range'} onClick={() => setDays(d)}>{l}</button>
            ))}</div>
          </div>
          {dated ? (
            <>
              <small>Saved contacts over time (peak {Math.max(...activity.map((p) => p.n))})</small>
              <Line points={activity} color="#8b5cf6" w={620} h={170} />
              <div className="axis">{activity.map((p) => <span key={p.t}>{new Date(p.t).toLocaleDateString('en', { month: 'short', day: 'numeric' })}</span>)}</div>
            </>
          ) : <p>No creation dates to show yet.</p>}
        </div>
        <div className="panel">
          <h3>Contact Categories</h3>
          {contacts.length ? (
            <div className="donut-row">
              <div className="donut" style={{ background: `conic-gradient(${stops.join(',')})` }}><div><strong>{contacts.length}</strong>Total</div></div>
              <ul>{groups.map((g) => <li key={g.name}><i style={{ background: g.color }} />{g.name}<b>{g.list.length}</b></li>)}</ul>
            </div>
          ) : <p>Add a contact to see categories.</p>}
        </div>
      </div>
    </>
  );
};

export default Insights;
