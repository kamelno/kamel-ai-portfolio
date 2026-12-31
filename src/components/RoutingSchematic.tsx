/**
 * Hero centerpiece: the routing flow of the AI Lead Qualification Agent,
 * using the sample request from that project's README. Drawn once on load;
 * reduced-motion users see the finished diagram.
 */

const NODE_W = 176;
const NODE_H = 40;
const CX = 190;

const stages = [
  { y: 8, title: "Injection guard", sub: "14 patterns, pre-LLM" },
  { y: 78, title: "Claude classifier", sub: "intent, budget, area" },
  { y: 148, title: "Scoring rules", sub: "0 to 100" },
];

const outputs = [
  { x: 62, title: "Hot", sub: "Slack handoff", active: true },
  { x: 190, title: "Warm", sub: "Arabic reply", active: false },
  { x: 318, title: "Cold", sub: "Follow-up", active: false },
];

const d = (i: number) => ({ animationDelay: `${0.25 + i * 0.32}s` });

export function RoutingSchematic() {
  return (
    <figure className="relative rounded-2xl border border-rule bg-surface p-5 sm:p-6">
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-40 blueprint" aria-hidden />
      <div className="relative">
        <div className="rounded-xl border border-rule bg-paper px-4 py-3">
          <div className="flex items-center justify-between text-[13px] text-muted">
            <span>Incoming WhatsApp message</span>
            <span>sample</span>
          </div>
          <p dir="rtl" lang="ar" className="mt-2 text-[17px] leading-relaxed text-ink">
            عندي 3 مليون كاش وعايز شقة في التجمع، تسليم فوري
          </p>
          <p className="mt-1 text-[13px] text-muted">
            &ldquo;I have 3 million in cash and want an apartment in New Cairo, ready to move in.&rdquo;
          </p>
        </div>

        <svg
          viewBox="0 0 380 300"
          overflow="visible"
          className="mt-2 w-full"
          role="img"
          aria-label="Routing flow: injection guard, then Claude classifier, then scoring rules, which route the lead to hot (Slack handoff), warm (Arabic reply) or cold (follow-up). This sample is routed to hot."
        >
          {/* feed from message into guard */}
          <path d={`M${CX} -14 V8`} pathLength={1} className="route-path" style={d(0)} stroke="var(--signal)" strokeWidth="2" fill="none" />
          {stages.slice(0, -1).map((s, i) => (
            <path
              key={s.title}
              d={`M${CX} ${s.y + NODE_H} V${stages[i + 1].y}`}
              pathLength={1}
              className="route-path"
              style={d(i + 1)}
              stroke="var(--signal)"
              strokeWidth="2"
              fill="none"
            />
          ))}

          {/* branches */}
          {outputs.map((o) => (
            <path
              key={o.title}
              d={`M${CX} 188 V214 H${o.x} V240`}
              pathLength={1}
              className="route-path"
              style={d(3)}
              stroke={o.active ? "var(--signal)" : "var(--rule)"}
              strokeWidth={o.active ? 2 : 1.5}
              strokeDasharray={o.active ? undefined : "4 4"}
              fill="none"
            />
          ))}

          {stages.map((s, i) => (
            <g key={s.title} className="route-node" style={d(i)}>
              <rect
                x={CX - NODE_W / 2}
                y={s.y}
                width={NODE_W}
                height={NODE_H}
                rx="8"
                fill="var(--paper)"
                stroke="var(--ink)"
                strokeWidth="1.25"
              />
              <text x={CX} y={s.y + 17} textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--ink)">
                {s.title}
              </text>
              <text x={CX} y={s.y + 32} textAnchor="middle" fontSize="12" fill="var(--muted)">
                {s.sub}
              </text>
            </g>
          ))}

          {outputs.map((o) => (
            <g key={o.title} className="route-node" style={d(4)}>
              <rect
                x={o.x - 60}
                y={240}
                width={120}
                height={46}
                rx="8"
                fill={o.active ? "var(--signal)" : "var(--paper)"}
                stroke={o.active ? "var(--signal)" : "var(--rule)"}
                strokeWidth="1.25"
              />
              <text
                x={o.x}
                y={259}
                textAnchor="middle"
                fontSize="14"
                fontWeight="600"
                fill={o.active ? "var(--paper)" : "var(--muted)"}
              >
                {o.title}
              </text>
              <text x={o.x} y={276} textAnchor="middle" fontSize="12" fill={o.active ? "var(--paper)" : "var(--muted)"}>
                {o.sub}
              </text>
            </g>
          ))}

          <g className="route-fade" style={d(5)}>
            <text x={CX + 14} y={206} fontSize="12" fill="var(--signal)" fontWeight="600">
              score 87
            </text>
          </g>
        </svg>

        <figcaption className="mt-3 text-[13px] leading-snug text-muted">
          Routing in the AI Lead Qualification Agent, with the sample request and expected response from its README.
        </figcaption>
      </div>
    </figure>
  );
}
