import React from 'react';
import { COLORS } from '../data/content';
import { Photo } from './ui';

// The internship journey as a winding road with numbered map pins and direction arrows, ending
// at the graduates' photo. Phones get the same road running straight down the page.
const ROAD = '#2b2f38';
const X = (i) => 92 + i * 158;
const Y = (i) => (i % 2 ? 262 : 452) - i * 16; // climbs a little with every bend

const Pin = ({ x, y, n, color }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy="3" rx="15" ry="6" fill="#000" opacity=".35" />
    <path d="M0 2C-12-26-37-42-37-72a37 37 0 0 1 74 0C37-42 12-26 0 2z" fill={color} />
    <circle cy="-72" r="25" fill="#fff" />
    <text y="-62" textAnchor="middle" fill={color} fontSize="28" fontWeight="700" className="font-display">{n}</text>
  </g>
);

const Graduates = ({ className, sizes }) => <Photo src="/images/graduates.jpg" alt="Graduates throwing their caps in the air" sizes={sizes} className={className} />;

const Roadmap = ({ steps }) => {
  const last = steps.length - 1;
  const stops = [[-60, 380], ...steps.map((_, i) => [X(i), Y(i)]), [1030, 330]];
  const road = stops.slice(1).reduce((d, [x, y], i) => {
    const [px, py] = stops[i];
    const bend = (x - px) / 2;
    return `${d} C${px + bend} ${py} ${x - bend} ${y} ${x} ${y}`;
  }, `M${stops[0].join(' ')}`);
  // An arrow half way between two pins, turned along the road.
  const arrows = steps.slice(1).map((_, i) => ({ x: (X(i) + X(i + 1)) / 2, y: (Y(i) + Y(i + 1)) / 2, turn: (Math.atan2((Y(i + 1) - Y(i)) * 1.5, (X(i + 1) - X(i)) * 0.75) * 180) / Math.PI }));
  return (
    <div>
      <div className="hidden items-center lg:grid lg:grid-cols-[1fr_270px]" aria-hidden="true">
        <svg viewBox="0 0 990 560" className="w-full">
          <path d={road} fill="none" stroke="#000" strokeOpacity=".1" strokeWidth="60" transform="translate(5 9)" />
          <path d={road} fill="none" stroke={ROAD} strokeWidth="58" />
          <path d={road} fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="15 13" />
          {arrows.map((a) => (
            <g key={a.x} transform={`translate(${a.x} ${a.y}) rotate(${a.turn})`}>
              <path d="M-30-8h60V8h-60z" fill={ROAD} />
              <path d="M-23-5H2v-10L25 0 2 15V5h-25z" fill="#ffc83d" />
            </g>
          ))}
          {steps.map(([title, text], i) => {
            const up = i % 2 === 1;
            return (
              <g key={title}>
                <Pin x={X(i)} y={Y(i)} n={i + 1} color={COLORS[i]} />
                <text x={X(i)} y={up ? Y(i) - 146 : Y(i) + 62} textAnchor="middle" className="font-display fill-foreground" fontSize="23" fontWeight="700">{title}</text>
                <text x={X(i)} y={up ? Y(i) - 121 : Y(i) + 87} textAnchor="middle" className="fill-foreground" fontSize="17">{text}</text>
              </g>
            );
          })}
        </svg>
        <Graduates sizes="270px" className="aspect-[9/10] shadow-lg" />
      </div>

      <ol className="relative lg:sr-only">
        <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-14 rounded-t-full bg-[#2b2f38]" />
        {steps.map(([title, text], i) => (
          <li key={title} className="relative flex min-h-28 items-start gap-5 pt-3">
            {i < last && <svg viewBox="0 0 30 34" aria-hidden="true" className="absolute bottom-0 left-[18px] w-5"><path d="M10 0h10v17h9L15 34 1 17h9z" fill="#ffc83d" /></svg>}
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-4 bg-white font-display text-2xl font-bold" style={{ borderColor: COLORS[i], color: COLORS[i] }}>{i + 1}</span>
            <span className="no-justify pt-1"><strong className="block font-display text-xl font-semibold">{title}</strong>{text}</span>
          </li>
        ))}
      </ol>
      <Graduates sizes="100vw" className="aspect-[4/3] rounded-tl-none lg:hidden" />
    </div>
  );
};

export default Roadmap;
