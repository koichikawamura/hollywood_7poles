import { useState } from "react";

const studioData = [
  {
    name: "Disney",
    nameJa: "ディズニー",
    revenue: 94.4,
    revenueNote: "FY2025",
    entertainmentRev: 42.8,
    streamingSubs: "Disney+ 128M / Hulu 52M",
    subsTotal: 180,
    color: "#1a3a6b",
    accent: "#4a9ced",
    franchises: ["Marvel", "Star Wars", "Pixar", "ESPN", "ABC", "Hulu"],
    streaming: "Disney+ / Hulu / ESPN+",
    status: "Vertically integrated",
    statusJa: "垂直統合完了",
  },
  {
    name: "Comcast / NBCUniversal",
    nameJa: "コムキャスト / NBCU",
    revenue: 123.7,
    revenueNote: "FY2024 ※ケーブル含む",
    entertainmentRev: 41.0,
    streamingSubs: "Peacock 41M",
    subsTotal: 41,
    color: "#5c2d91",
    accent: "#a67bdb",
    franchises: [
      "Universal Pictures",
      "DreamWorks",
      "Jurassic",
      "Fast & Furious",
      "Illumination",
      "NBC",
    ],
    streaming: "Peacock",
    status: "Versant spun off in 2025",
    statusJa: "2025年Versantスピンオフ",
  },
  {
    name: "Paramount + WBD",
    nameJa: "パラマウント + WBD（統合予定）",
    revenue: 68.5,
    revenueNote: "FY2024合算 PARA $29.2B + WBD $39.3B",
    entertainmentRev: 68.5,
    streamingSubs: "Max 115M + Paramount+ 79M",
    subsTotal: 194,
    color: "#b8860b",
    accent: "#f0c040",
    franchises: [
      "HBO",
      "DC",
      "Harry Potter",
      "GoT",
      "CNN",
      "CBS",
      "MTV",
      "Mission: Impossible",
      "Top Gun",
      "Star Trek",
    ],
    streaming: "Max (HBO) / Paramount+",
    status: "Merger pending",
    statusJa: "🔥 統合審査中（Ellison家）",
  },
  {
    name: "Netflix",
    nameJa: "ネットフリックス",
    revenue: 45.2,
    revenueNote: "FY2025",
    entertainmentRev: 45.2,
    streamingSubs: "Netflix 310M+",
    subsTotal: 310,
    color: "#b20710",
    accent: "#e50914",
    franchises: [
      "Squid Game",
      "Stranger Things",
      "Wednesday",
      "One Piece",
      "Bridgerton",
      "NFL/WWE",
    ],
    streaming: "Netflix",
    status: "WBD acquisition abandoned",
    statusJa: "🚫 WBD買収断念",
  },
  {
    name: "Amazon / MGM",
    nameJa: "アマゾン / MGM",
    revenue: 638.0,
    revenueNote: "Amazon全体 FY2024 ※エンタメ単体非開示",
    entertainmentRev: 17.0,
    streamingSubs: "Prime Video 200M+",
    subsTotal: 200,
    color: "#146eb4",
    accent: "#ff9900",
    franchises: [
      "LOTR: Rings of Power",
      "Jack Reacher",
      "James Bond (配給)",
      "Thursday Night Football",
      "The Boys",
    ],
    streaming: "Prime Video",
    status: "Tech giant subsidiary",
    statusJa: "テック巨人の一部門",
  },
  {
    name: "Sony Pictures",
    nameJa: "ソニー・ピクチャーズ",
    revenue: 89.8,
    revenueNote: "Sony全体 FY2024 ※Pictures ~$10B",
    entertainmentRev: 10.0,
    streamingSubs: "Crunchyroll 15M+",
    subsTotal: 15,
    color: "#000000",
    accent: "#00a4e4",
    franchises: [
      "Spider-Man",
      "Jumanji",
      "Ghostbusters",
      "Uncharted",
      "Crunchyroll",
      "Sony Pictures TV",
    ],
    streaming: "なし（ライセンスモデル）",
    status: "No major SVOD",
    statusJa: "武器商人モデル（配信なし）",
  },
  {
    name: "Apple TV",
    nameJa: "Apple TV",
    revenue: 391.0,
    revenueNote: "Apple全体 FY2024 ※TV+推定 ~$7-10B",
    entertainmentRev: 8.5,
    streamingSubs: "Apple TV ~45M",
    subsTotal: 45,
    color: "#333333",
    accent: "#a3aaae",
    franchises: [
      "Ted Lasso",
      "Severance",
      "The Morning Show",
      "Foundation",
      "For All Mankind",
      "MLS/MLB",
    ],
    streaming: "Apple TV",
    status: "Premium niche, $1B+ annual loss",
    statusJa: "年$10億超の赤字（投資フェーズ）",
  },
];

const maxEntRev = Math.max(...studioData.map((s) => s.entertainmentRev));
const maxSubs = Math.max(...studioData.map((s) => s.subsTotal));

function StudioCard({ studio, index, isExpanded, onToggle }) {
  const entRevWidth = (studio.entertainmentRev / maxEntRev) * 100;
  const subsWidth = (studio.subsTotal / maxSubs) * 100;

  return (
    <div
      onClick={onToggle}
      style={{
        background: `linear-gradient(135deg, ${studio.color}18 0%, ${studio.color}08 100%)`,
        border: `1px solid ${studio.color}30`,
        borderLeft: `4px solid ${studio.accent}`,
        borderRadius: "12px",
        padding: "20px 24px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        marginBottom: "12px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "16px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: "11px",
              color: "#8a8a8a",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "2px",
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "#e8e8e8",
              lineHeight: 1.2,
            }}
          >
            {studio.name}
          </div>
          <div
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: "13px",
              color: "#999",
              marginTop: "2px",
            }}
          >
            {studio.nameJa}
          </div>
        </div>
        <div
          style={{
            background: studio.statusJa.includes("🔥")
              ? "#b8860b22"
              : studio.statusJa.includes("🚫")
              ? "#b2071022"
              : `${studio.color}20`,
            border: `1px solid ${
              studio.statusJa.includes("🔥")
                ? "#b8860b44"
                : studio.statusJa.includes("🚫")
                ? "#b2071044"
                : studio.color + "33"
            }`,
            padding: "4px 12px",
            borderRadius: "20px",
            fontSize: "11px",
            fontFamily: "'Noto Sans JP', sans-serif",
            color: studio.statusJa.includes("🔥")
              ? "#f0c040"
              : studio.statusJa.includes("🚫")
              ? "#e55"
              : "#aaa",
            whiteSpace: "nowrap",
          }}
        >
          {studio.statusJa}
        </div>
      </div>

      {/* Revenue Bar */}
      <div style={{ marginBottom: "12px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "6px",
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: "11px",
              color: "#777",
            }}
          >
            エンタメ事業売上
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "18px",
              fontWeight: 700,
              color: studio.accent,
            }}
          >
            ${studio.entertainmentRev}B
          </span>
        </div>
        <div
          style={{
            height: "8px",
            background: "#1a1a1a",
            borderRadius: "4px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${entRevWidth}%`,
              background: `linear-gradient(90deg, ${studio.color}, ${studio.accent})`,
              borderRadius: "4px",
              transition: "width 0.8s ease",
            }}
          />
        </div>
      </div>

      {/* Subscribers Bar */}
      <div style={{ marginBottom: isExpanded ? "16px" : "0" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "6px",
          }}
        >
          <span
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              fontSize: "11px",
              color: "#777",
            }}
          >
            配信加入者数
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "14px",
              color: "#bbb",
            }}
          >
            {studio.streamingSubs}
          </span>
        </div>
        <div
          style={{
            height: "6px",
            background: "#1a1a1a",
            borderRadius: "3px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${subsWidth}%`,
              background: `linear-gradient(90deg, ${studio.accent}66, ${studio.accent})`,
              borderRadius: "3px",
              transition: "width 0.8s ease",
            }}
          />
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div
          style={{
            borderTop: `1px solid ${studio.color}30`,
            paddingTop: "16px",
            animation: "fadeIn 0.3s ease",
          }}
        >
          <div style={{ marginBottom: "12px" }}>
            <div
              style={{
                fontFamily: "'Noto Sans JP', sans-serif",
                fontSize: "11px",
                color: "#666",
                marginBottom: "6px",
              }}
            >
              配信サービス
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "13px",
                color: "#ccc",
              }}
            >
              {studio.streaming}
            </div>
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Noto Sans JP', sans-serif",
                fontSize: "11px",
                color: "#666",
                marginBottom: "8px",
              }}
            >
              主要フランチャイズ / IP
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {studio.franchises.map((f, i) => (
                <span
                  key={i}
                  style={{
                    background: `${studio.color}30`,
                    border: `1px solid ${studio.color}50`,
                    padding: "3px 10px",
                    borderRadius: "14px",
                    fontSize: "12px",
                    fontFamily: "'JetBrains Mono', monospace",
                    color: "#ccc",
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
          <div
            style={{
              marginTop: "10px",
              fontSize: "10px",
              color: "#555",
              fontFamily: "'Noto Sans JP', sans-serif",
            }}
          >
            {studio.revenueNote}
          </div>
        </div>
      )}
    </div>
  );
}

export default function StudioInfographic() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [sortBy, setSortBy] = useState("entertainment");

  const sorted = [...studioData].sort((a, b) => {
    if (sortBy === "entertainment")
      return b.entertainmentRev - a.entertainmentRev;
    if (sortBy === "subscribers") return b.subsTotal - a.subsTotal;
    return 0;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0a0a0a 0%, #111 100%)",
        color: "#e8e8e8",
        padding: "40px 24px",
        fontFamily: "'Noto Sans JP', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Noto+Sans+JP:wght@300;400;500;700&family=JetBrains+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "40px" }}>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              color: "#555",
              letterSpacing: "0.15em",
              marginBottom: "8px",
            }}
          >
            HOLLYWOOD STUDIO LANDSCAPE — FEB 2026
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "36px",
              fontWeight: 900,
              lineHeight: 1.15,
              margin: "0 0 8px 0",
              background: "linear-gradient(135deg, #e8e8e8, #888)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ハリウッド7極体制
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "#777",
              lineHeight: 1.6,
              margin: 0,
              maxWidth: "560px",
            }}
          >
            Netflix WBD買収断念後のメディア業界勢力図。Paramount Skydance +
            WBD統合が実現すればDisneyに匹敵する巨大メディア企業が誕生する。
          </p>
        </div>

        {/* Sort Controls */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
          {[
            { key: "entertainment", label: "エンタメ売上順" },
            { key: "subscribers", label: "加入者数順" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setSortBy(key)}
              style={{
                background: sortBy === key ? "#fff" : "transparent",
                color: sortBy === key ? "#000" : "#666",
                border: `1px solid ${sortBy === key ? "#fff" : "#333"}`,
                padding: "6px 16px",
                borderRadius: "20px",
                fontSize: "12px",
                fontFamily: "'Noto Sans JP', sans-serif",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Studio Cards */}
        {sorted.map((studio, i) => (
          <StudioCard
            key={studio.name}
            studio={studio}
            index={i}
            isExpanded={expandedIndex === studio.name}
            onToggle={() =>
              setExpandedIndex(
                expandedIndex === studio.name ? null : studio.name
              )
            }
          />
        ))}

        {/* Footer Legend */}
        <div
          style={{
            marginTop: "32px",
            padding: "20px",
            background: "#ffffff06",
            borderRadius: "12px",
            border: "1px solid #ffffff10",
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "#555",
              letterSpacing: "0.1em",
              marginBottom: "12px",
            }}
          >
            NOTES
          </div>
          <div style={{ fontSize: "11px", color: "#666", lineHeight: 1.8 }}>
            <div>
              • エンタメ事業売上 =
              各社のエンターテインメント関連セグメント。Amazon・Appleは推定値
            </div>
            <div>
              • Paramount + WBD は統合前の単純合算。相乗効果・重複排除は未反映
            </div>
            <div>
              •
              加入者数は2025年時点の最新公開値。Netflixは2024年末で開示終了（推定310M+）
            </div>
            <div>
              •
              Comcastは2025年末にケーブルネットワーク事業をVersantとしてスピンオフ
            </div>
            <div>
              • Sony
              Picturesはストリーミング非保有。Crunchyroll（アニメ特化）のみ
            </div>
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "24px",
            fontSize: "10px",
            color: "#333",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          Sources: MacroTrends, company filings, Straits Research, Variety, CNBC
          — Feb 2026
        </div>
      </div>
    </div>
  );
}
