import { Activity, Building2, Languages, Mic, ShieldAlert, Workflow } from 'lucide-react';

export default function ProjectVisual({ type }) {
  if (type === 'thari') {
    return (
      <div className="relative h-48 w-full rounded-2xl bg-gradient-to-br from-[#0B1426] via-[#101A2D] to-[#080D1A] border border-slate-700/60 p-4 overflow-hidden flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-[#3B82F6]/15 blur-2xl"
        />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#080D1A]/80 border border-[#3B82F6]/30 text-[11px] font-medium text-[#22D3EE]">
            <Languages className="w-3.5 h-3.5" />
            தமிழ் · EN Bilingual
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[11px] font-medium text-[#C4B5FD]">
            <Mic className="w-3.5 h-3.5" />
            Voice Assist
          </span>
        </div>

        {/* Conceptual Role & Workflow Nodes */}
        <div className="relative grid grid-cols-3 gap-2 my-2">
          {['Weavers', 'Masters', 'Admins'].map((role, index) => (
            <div
              key={role}
              className="rounded-xl bg-[#080D1A]/85 border border-slate-700/70 px-2.5 py-2 text-center"
            >
              <Workflow
                className={`w-4 h-4 mx-auto mb-1 ${
                  index === 0
                    ? 'text-[#3B82F6]'
                    : index === 1
                    ? 'text-[#22D3EE]'
                    : 'text-[#8B5CF6]'
                }`}
              />
              <span className="text-[11px] font-semibold text-[#F8FAFC] block">{role}</span>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between text-[11px] text-[#94A3B8] pt-2 border-t border-slate-800/80">
          <span>Scheduling &amp; Pricing</span>
          <span className="text-[#22D3EE] font-medium">Analytics · Payments</span>
        </div>
      </div>
    );
  }

  if (type === 'city-twin') {
    const bars = [44, 68, 56, 84, 62, 92, 74];
    return (
      <div className="relative h-48 w-full rounded-2xl bg-gradient-to-br from-[#081326] via-[#0F1E38] to-[#080D1A] border border-slate-700/60 p-4 overflow-hidden flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute -left-8 -bottom-8 w-36 h-36 rounded-full bg-[#22D3EE]/15 blur-2xl"
        />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#080D1A]/80 border border-[#22D3EE]/30 text-[11px] font-medium text-[#22D3EE]">
            <Building2 className="w-3.5 h-3.5" />
            Urban Infrastructure
          </span>
          <span className="text-[11px] font-mono text-[#94A3B8]">Digital Twin View</span>
        </div>

        {/* Conceptual Urban Telemetry Chart */}
        <div className="relative flex items-end justify-between gap-2 h-20 px-2 pt-2">
          {bars.map((height, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div
                style={{ height: `${height}%` }}
                className="w-full rounded-t-md bg-gradient-to-t from-[#3B82F6]/80 via-[#22D3EE]/70 to-[#22D3EE]"
              />
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between text-[11px] text-[#94A3B8] pt-2 border-t border-slate-800/80">
          <span>City Data Monitoring</span>
          <span className="text-[#3B82F6] font-medium">Recharts · Tailwind</span>
        </div>
      </div>
    );
  }

  // Cybersecurity Attack Detection visual
  return (
    <div className="relative h-48 w-full rounded-2xl bg-gradient-to-br from-[#0C1023] via-[#131B33] to-[#080D1A] border border-slate-700/60 p-4 overflow-hidden flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 w-36 h-36 rounded-full bg-[#8B5CF6]/15 blur-2xl"
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#080D1A]/80 border border-[#8B5CF6]/35 text-[11px] font-medium text-[#C4B5FD]">
          <ShieldAlert className="w-3.5 h-3.5 text-[#22D3EE]" />
          Anomaly Detection
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#22D3EE]">
          <Activity className="w-3.5 h-3.5" />
          ML Pipeline
        </span>
      </div>

      {/* Conceptual Anomaly & Classification Pipeline */}
      <svg
        viewBox="0 0 280 76"
        className="w-full h-20"
        role="img"
        aria-label="Conceptual anomaly detection visualization"
      >
        <path
          d="M10 56 Q 55 48, 90 52 T 165 44 T 215 18 T 270 48"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="90" cy="52" r="3.5" fill="#22D3EE" />
        <circle cx="165" cy="44" r="3.5" fill="#22D3EE" />
        <circle cx="215" cy="18" r="6" fill="#8B5CF6" fillOpacity="0.35" stroke="#22D3EE" strokeWidth="2" />
        <line x1="10" y1="66" x2="270" y2="66" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
      </svg>

      <div className="relative flex items-center justify-between text-[11px] text-[#94A3B8] pt-2 border-t border-slate-800/80">
        <span>Isolation Forest · Random Forest</span>
        <span className="text-[#8B5CF6] font-medium">Decision Tree</span>
      </div>
    </div>
  );
}
