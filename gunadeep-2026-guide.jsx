
import { useState } from "react";

const data = {
  career: {
    icon: "💼",
    color: "#4F46E5",
    light: "#EEF2FF",
    border: "#C7D2FE",
    dos: [
      { text: "Begin job search actively — Vizag-based or remote-first companies", urgency: "high" },
      { text: "Update resume to reflect ALL roles handled, not just designation", urgency: "high" },
      { text: "Network in Visakhapatnam professional circles — LinkedIn, industry events", urgency: "high" },
      { text: "Aim for a step-up role, not lateral. You are worth more than current pay.", urgency: "high" },
      { text: "Accept opportunities that feel slightly larger than you're ready for", urgency: "medium" },
      { text: "Document your multi-role contributions before leaving current company", urgency: "medium" },
    ],
    donts: [
      { text: "Don't stay for loyalty alone — 7 years is complete. Saturn's lesson is done.", urgency: "high" },
      { text: "Don't accept a lateral move — demand an upgrade in title, role & pay", urgency: "high" },
      { text: "Don't share your detailed career plans with colleagues prematurely (Rahu 5th)", urgency: "medium" },
      { text: "Don't let grief slow your professional momentum — it won't honour your mother", urgency: "medium" },
      { text: "Don't relocate without a role lined up — plan the switch before the move", urgency: "high" },
    ],
  },
  wealth: {
    icon: "💰",
    color: "#D97706",
    light: "#FFFBEB",
    border: "#FDE68A",
    dos: [
      { text: "Start SIP investments NOW — even ₹2,000/month. Begin before amount feels 'right'", urgency: "high" },
      { text: "Negotiate hard on new job salary — this window gives you 40-60% jump potential", urgency: "high" },
      { text: "Reduce expenses by planning Vizag move — lower cost + higher income = surplus", urgency: "medium" },
      { text: "Research equity mutual funds — your Rahu 5th rewards informed investors", urgency: "medium" },
      { text: "Decide wealth allocation rule before income jump arrives: save%, invest%, live%", urgency: "high" },
    ],
    donts: [
      { text: "Don't make impulsive big purchases while grieving — Ketu 11th trap", urgency: "high" },
      { text: "Don't invest based on tips, social media, or friends — research only", urgency: "high" },
      { text: "Don't delay starting investments waiting for the 'right' amount", urgency: "medium" },
      { text: "Don't lend large sums to friends/family this period — boundaries matter", urgency: "medium" },
      { text: "Don't ignore tax planning when salary jumps — plan ahead", urgency: "low" },
    ],
  },
  health: {
    icon: "🫀",
    color: "#DC2626",
    light: "#FEF2F2",
    border: "#FECACA",
    dos: [
      { text: "Prioritise sleep — 7+ hours. Your body is carrying double grief right now", urgency: "high" },
      { text: "Add any physical routine — walk, gym, yoga. Mars energy needs an outlet", urgency: "high" },
      { text: "Eat regularly, especially gut-friendly foods — stress manifests in digestion", urgency: "medium" },
      { text: "Allow yourself to grieve fully — suppressed grief creates physical illness", urgency: "high" },
      { text: "Stay close to your father — being needed is itself healing for both of you", urgency: "medium" },
    ],
    donts: [
      { text: "Don't suppress emotions with overworking, screens, or bad habits (pattern noted)", urgency: "high" },
      { text: "Don't ignore jaw tension, neck pain, fatigue — early warning signals for you", urgency: "medium" },
      { text: "Don't skip meals under work stress — Taurus lagna needs physical grounding", urgency: "medium" },
      { text: "Don't isolate again — the no-socialising pattern is destructive. You know this.", urgency: "high" },
      { text: "Don't abuse stimulants (caffeine, etc.) as energy substitute for sleep", urgency: "low" },
    ],
  },
  marriage: {
    icon: "💍",
    color: "#7C3AED",
    light: "#F5F3FF",
    border: "#DDD6FE",
    dos: [
      { text: "Consciously close the Aquarius mirror pattern — say it clearly to yourself", urgency: "high" },
      { text: "Expand social presence in Vizag once you move — not just professional circles", urgency: "high" },
      { text: "Be open to introductions through family/trusted people — your 7th house favours this", urgency: "medium" },
      { text: "Look for quiet rightness over electric familiarity — different feeling this time", urgency: "high" },
      { text: "Let someone see your full picture — not just the strong version", urgency: "high" },
      { text: "Grief and relationship can coexist — the right person will show up in real life, not despite it", urgency: "medium" },
    ],
    donts: [
      { text: "Don't pursue another Aquarius connection — the karmic loop is complete", urgency: "high" },
      { text: "Don't confuse attraction with love again — you now know the difference", urgency: "high" },
      { text: "Don't push someone away when they get too close — notice the pattern as it happens", urgency: "high" },
      { text: "Don't rush into anything from loneliness post-loss — discernment matters", urgency: "medium" },
      { text: "Don't wait until everything is 'sorted' to be open — life doesn't pause for readiness", urgency: "medium" },
    ],
  },
  kids: {
    icon: "🌱",
    color: "#059669",
    light: "#ECFDF5",
    border: "#A7F3D0",
    dos: [
      { text: "Focus on marriage foundation first — kids chapter opens naturally after", urgency: "medium" },
      { text: "Get your own health and stability in order — that is the best prep", urgency: "medium" },
      { text: "Rahu in 5th = be intentional about when you plan — timing matters more than for others", urgency: "low" },
    ],
    donts: [
      { text: "Don't place timeline pressure on yourself for kids right now — 2026 is not that chapter", urgency: "medium" },
      { text: "Don't skip health check-ups — Rahu in 5th can complicate conception if health neglected", urgency: "low" },
    ],
  },
};

const urgencyColors = {
  high: { bg: "#FEE2E2", text: "#991B1B", dot: "#EF4444" },
  medium: { bg: "#FEF9C3", text: "#854D0E", dot: "#EAB308" },
  low: { bg: "#DCFCE7", text: "#166534", dot: "#22C55E" },
};

export default function App() {
  const [active, setActive] = useState("career");
  const [tab, setTab] = useState("dos");

  const section = data[active];

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0F0F1A", minHeight: "100vh", padding: "24px 16px", color: "#E2E8F0" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 13, letterSpacing: 3, color: "#A78BFA", textTransform: "uppercase", marginBottom: 6 }}>🔱 Vedic Guidance</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "#F8FAFC" }}>Gunadeep Sai — 2026 Roadmap</div>
        <div style={{ fontSize: 13, color: "#94A3B8", marginTop: 4 }}>April → December 2026 · Jupiter–Venus Antardasha</div>
      </div>

      {/* Category Pills */}
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 20, justifyContent: "center", flexWrap: "wrap" }}>
        {Object.entries(data).map(([key, val]) => (
          <button
            key={key}
            onClick={() => { setActive(key); setTab("dos"); }}
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: `1.5px solid ${active === key ? val.color : "#334155"}`,
              background: active === key ? val.color : "#1E293B",
              color: active === key ? "#fff" : "#94A3B8",
              fontWeight: active === key ? 700 : 400,
              fontSize: 13,
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}
          >
            {val.icon} {key.charAt(0).toUpperCase() + key.slice(1)}
          </button>
        ))}
      </div>

      {/* Card */}
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ background: "#1E293B", borderRadius: 16, overflow: "hidden", border: `1px solid #334155` }}>

          {/* Card Header */}
          <div style={{ background: section.color, padding: "16px 20px", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 28 }}>{section.icon}</span>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>
                {active.charAt(0).toUpperCase() + active.slice(1)}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>Apr–Dec 2026 · Do's & Don'ts</div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", borderBottom: "1px solid #334155" }}>
            {["dos", "donts"].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: tab === t ? "#0F172A" : "transparent",
                  border: "none",
                  color: tab === t ? (t === "dos" ? "#4ADE80" : "#F87171") : "#64748B",
                  fontWeight: tab === t ? 700 : 400,
                  fontSize: 14,
                  cursor: "pointer",
                  borderBottom: tab === t ? `2px solid ${t === "dos" ? "#4ADE80" : "#F87171"}` : "2px solid transparent",
                  transition: "all 0.15s",
                }}
              >
                {t === "dos" ? "✅ Do's" : "❌ Don'ts"} ({section[t].length})
              </button>
            ))}
          </div>

          {/* Items */}
          <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
            {section[tab].map((item, i) => {
              const u = urgencyColors[item.urgency];
              return (
                <div
                  key={i}
                  style={{
                    background: "#0F172A",
                    border: "1px solid #334155",
                    borderRadius: 10,
                    padding: "12px 14px",
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                  }}
                >
                  <span style={{ fontSize: 16, marginTop: 1 }}>{tab === "dos" ? "✅" : "🚫"}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, color: "#E2E8F0", lineHeight: 1.5 }}>{item.text}</div>
                    <div style={{ marginTop: 6 }}>
                      <span style={{
                        fontSize: 10,
                        fontWeight: 700,
                        padding: "2px 8px",
                        borderRadius: 999,
                        background: u.bg,
                        color: u.text,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                      }}>
                        ● {item.urgency}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div style={{ marginTop: 16, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {[["high", "#EF4444", "Act immediately"], ["medium", "#EAB308", "This quarter"], ["low", "#22C55E", "Keep in mind"]].map(([label, color, desc]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#94A3B8" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
              <span style={{ color: "#CBD5E1", fontWeight: 600, textTransform: "capitalize" }}>{label}</span>
              <span>— {desc}</span>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div style={{ marginTop: 20, background: "#1E293B", borderRadius: 12, padding: "14px 16px", border: "1px solid #334155", textAlign: "center" }}>
          <div style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.7 }}>
            🪐 <strong style={{ color: "#A78BFA" }}>Jupiter–Venus Antardasha</strong> is your most powerful window<br />
            for career leap, wealth shift & relationship opening.<br />
            <span style={{ color: "#F8FAFC", fontWeight: 600 }}>This window closes mid-2027. Move with intention.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
