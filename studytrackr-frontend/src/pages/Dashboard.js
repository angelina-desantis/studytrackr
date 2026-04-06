
import React, { useState, useEffect, useRef } from "react";
import NavigationBar from "../components/NavigationBar";
import "./styles/Dashboard.css";
import "./styles/Dashboardvisuals.css";

// Simple time formatting (dashboard)
const formatDuration = (seconds) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hrs > 0) {
    return `${hrs}h ${mins}m ${secs}s`;
  } else if (mins > 0) {
    return `${mins}m ${secs}s`;
  } else {
    return `${secs}s`;
  }
};

// short formatter for tooltip / y-axis
const formatSecs = (seconds) => {
  if (seconds >= 3600)
    return `${(seconds / 3600).toFixed(1).replace(/\.0$/, "")}h`;
  if (seconds >= 60) return `${Math.round(seconds / 60)}m`;
  return `${Math.round(seconds)}s`;
};

// Study Time Trend Chart
//  Today   → 24 hourly bars, stacked by subject colour
//  7 days  → daily bars, stacked by subject colour
//  30 days → daily bars, single blue, total only
//  Custom  → daily bars, single blue, total only
// ─────────────────────────────────────────────────────────────────────────────
function StudyTimeTrendChart({ sessions, dateRange, subjectMeta }) {
  const svgRef = useRef(null);
  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
    lines: [],
  });

  const FALLBACK_COLORS = [
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
    "#f97316",
    "#ec4899",
  ];

  const getSubjectColor = (session, idx) => {
    const id = session?.subjectId;
    if (id && subjectMeta[String(id)]) return subjectMeta[String(id)].color;
    return FALLBACK_COLORS[idx % FALLBACK_COLORS.length];
  };

  const isToday = dateRange.type === "today";
  const is7days = dateRange.type === "7days";
  const showSubjectColors = isToday || is7days;

  const buildDataPoints = () => {
    const now = new Date();

    if (isToday) {
      const todayStart = new Date(now);
      todayStart.setHours(0, 0, 0, 0);
      const todayEnd = new Date(now);
      todayEnd.setHours(23, 59, 59, 999);
      const todaySessions = sessions.filter((s) => {
        const t = new Date(s.dateTime?.startTime);
        return t >= todayStart && t <= todayEnd;
      });
      const subjectOrder = [];
      todaySessions.forEach((s) => {
        if (!subjectOrder.includes(s.subjectName))
          subjectOrder.push(s.subjectName);
      });
      return Array.from({ length: 24 }, (_, hr) => {
        const hrSessions = todaySessions.filter(
          (s) => new Date(s.dateTime?.startTime).getHours() === hr,
        );
        const subjectBreakdown = {};
        hrSessions.forEach((s) => {
          const name = s.subjectName;
          if (!subjectBreakdown[name]) {
            subjectBreakdown[name] = {
              seconds: 0,
              color: getSubjectColor(s, subjectOrder.indexOf(name)),
            };
          }
          subjectBreakdown[name].seconds += s.activeDuration || 0;
        });
        const total = hrSessions.reduce(
          (sum, s) => sum + (s.activeDuration || 0),
          0,
        );
        const ampm =
          hr === 0
            ? "12am"
            : hr < 12
              ? `${hr}am`
              : hr === 12
                ? "12pm"
                : `${hr - 12}pm`;
        return { label: ampm, total, subjectBreakdown };
      });
    }

    let start, end;
    if (is7days) {
      start = new Date(now);
      start.setDate(now.getDate() - 6);
      start.setHours(0, 0, 0, 0);
      end = new Date(now);
      end.setHours(23, 59, 59, 999);
    } else if (dateRange.type === "30days") {
      start = new Date(now);
      start.setDate(now.getDate() - 29);
      start.setHours(0, 0, 0, 0);
      end = new Date(now);
      end.setHours(23, 59, 59, 999);
    } else if (dateRange.type === "custom" && dateRange.from && dateRange.to) {
      start = new Date(dateRange.from);
      start.setHours(0, 0, 0, 0);
      end = new Date(dateRange.to);
      end.setHours(23, 59, 59, 999);
    } else {
      start = new Date(now);
      start.setDate(now.getDate() - 6);
      start.setHours(0, 0, 0, 0);
      end = new Date(now);
      end.setHours(23, 59, 59, 999);
    }

    const days = [];
    const cursor = new Date(start);
    while (cursor <= end) {
      days.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }

    const subjectOrder = [];
    sessions.forEach((s) => {
      if (!subjectOrder.includes(s.subjectName))
        subjectOrder.push(s.subjectName);
    });

    return days.map((day) => {
      const ds = new Date(day);
      ds.setHours(0, 0, 0, 0);
      const de = new Date(day);
      de.setHours(23, 59, 59, 999);
      const daySessions = sessions.filter((s) => {
        const t = new Date(s.dateTime?.startTime);
        return t >= ds && t <= de;
      });
      const subjectBreakdown = {};
      daySessions.forEach((s) => {
        const name = s.subjectName;
        if (!subjectBreakdown[name]) {
          subjectBreakdown[name] = {
            seconds: 0,
            color: getSubjectColor(s, subjectOrder.indexOf(name)),
          };
        }
        subjectBreakdown[name].seconds += s.activeDuration || 0;
      });
      const total = daySessions.reduce(
        (sum, s) => sum + (s.activeDuration || 0),
        0,
      );
      const label = day.toLocaleDateString("en-US", {
        weekday: days.length <= 7 ? "short" : undefined,
        month: days.length > 7 ? "short" : undefined,
        day: "numeric",
      });
      return { label, total, subjectBreakdown };
    });
  };

  const dataPoints = buildDataPoints();
  const maxSecs = Math.max(...dataPoints.map((d) => d.total), 1);

  // Y-axis unit: < 120s → "s" | < 7200s → "m" | >= 7200s → "h"
  const yUnit = maxSecs < 120 ? "s" : maxSecs < 7200 ? "m" : "h";
  const toYVal = (s) => {
    if (yUnit === "s") return Math.round(s);
    if (yUnit === "m") return Math.round(s / 60);
    return parseFloat((s / 3600).toFixed(1));
  };
  const formatYTick = (s) => `${toYVal(s)}${yUnit}`;

  const svgWidth = 700;
  const svgHeight = 200;
  const padLeft = 48;
  const padRight = 12;
  const padTop = 12;
  const padBottom = 40;
  const chartW = svgWidth - padLeft - padRight;
  const chartH = svgHeight - padTop - padBottom;
  const yTicks = 4;
  const barWidth = Math.max(
    6,
    Math.min(isToday ? 18 : 36, (chartW / dataPoints.length) * 0.6),
  );
  const barGap = chartW / dataPoints.length;

  const handleMouseEnter = (e, d) => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const scaleX = svgWidth / rect.width;
    const scaleY = svgHeight / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;

    const lines = [];
    if (isToday) {
      lines.push({ text: d.label, bold: true });
      const subs = Object.entries(d.subjectBreakdown);
      if (subs.length === 0) {
        lines.push({ text: "No sessions" });
      } else {
        subs.forEach(([name, { seconds, color }]) => {
          lines.push({ text: `${name}: ${formatSecs(seconds)}`, color });
        });
      }
    } else if (is7days) {
      lines.push({ text: d.label, bold: true });
      const subs = Object.entries(d.subjectBreakdown);
      if (subs.length === 0) {
        lines.push({ text: "No sessions" });
      } else {
        subs.forEach(([name, { seconds, color }]) => {
          lines.push({ text: `${name}: ${formatSecs(seconds)}`, color });
        });
        if (subs.length > 1)
          lines.push({ text: `Total: ${formatSecs(d.total)}`, bold: true });
      }
    } else {
      lines.push({ text: d.label, bold: true });
      lines.push({ text: `Total: ${formatSecs(d.total)}` });
    }

    setTooltip({ visible: true, x: mx, y: my, lines });
  };

  const handleMouseLeave = () => setTooltip((t) => ({ ...t, visible: false }));

  const tipPad = 8;
  const tipLineH = 16;
  const tipW = 160;
  const tipH = tipPad * 2 + tooltip.lines.length * tipLineH;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${svgWidth} ${svgHeight}`}
      className="trend-chart-svg"
      preserveAspectRatio="xMidYMid meet"
    >
      {Array.from({ length: yTicks + 1 }, (_, i) => {
        const val = (maxSecs / yTicks) * i;
        const y = padTop + chartH - (chartH * i) / yTicks;
        return (
          <g key={i}>
            <line
              x1={padLeft}
              y1={y}
              x2={svgWidth - padRight}
              y2={y}
              stroke="#f3f4f6"
              strokeWidth="1"
            />
            <text
              x={padLeft - 6}
              y={y + 4}
              textAnchor="end"
              className="trend-axis-label"
            >
              {formatYTick(val)}
            </text>
          </g>
        );
      })}

      {dataPoints.map((d, i) => {
        const cx = padLeft + i * barGap + barGap / 2;
        const bx = cx - barWidth / 2;
        const subs = Object.entries(d.subjectBreakdown);

        if (d.total === 0) {
          return (
            <g key={i}>
              <rect
                x={bx}
                y={padTop + chartH - 2}
                width={barWidth}
                height={2}
                rx={2}
                fill="#e5e7eb"
              />
              <rect
                x={bx - 6}
                y={padTop}
                width={barWidth + 12}
                height={chartH}
                fill="transparent"
                onMouseEnter={(e) => handleMouseEnter(e, d)}
                onMouseLeave={handleMouseLeave}
              />
              {dataPoints.length <= 14 && (
                <text
                  x={cx}
                  y={svgHeight - 6}
                  textAnchor="middle"
                  className="trend-axis-label"
                >
                  {d.label}
                </text>
              )}
            </g>
          );
        }

        if (!showSubjectColors || subs.length === 0) {
          const bh = chartH * (d.total / maxSecs);
          const by = padTop + chartH - bh;
          return (
            <g key={i}>
              <rect
                x={bx}
                y={by}
                width={barWidth}
                height={bh}
                rx={3}
                fill="#3b82f6"
                className="trend-bar"
                onMouseEnter={(e) => handleMouseEnter(e, d)}
                onMouseLeave={handleMouseLeave}
              />
              {dataPoints.length <= 14 && (
                <text
                  x={cx}
                  y={svgHeight - 6}
                  textAnchor="middle"
                  className="trend-axis-label"
                >
                  {d.label}
                </text>
              )}
            </g>
          );
        }

        let stackY = padTop + chartH;
        return (
          <g
            key={i}
            onMouseEnter={(e) => handleMouseEnter(e, d)}
            onMouseLeave={handleMouseLeave}
          >
            {subs.map(([name, { seconds, color }], si) => {
              const segH = chartH * (seconds / maxSecs);
              stackY -= segH;
              const isTop = si === subs.length - 1;
              return (
                <rect
                  key={name}
                  x={bx}
                  y={stackY}
                  width={barWidth}
                  height={segH}
                  fill={color}
                  rx={isTop ? 3 : 0}
                  className="trend-bar"
                />
              );
            })}
            <rect
              x={bx - 6}
              y={padTop + chartH - chartH * (d.total / maxSecs) - 4}
              width={barWidth + 12}
              height={chartH * (d.total / maxSecs) + 4}
              fill="transparent"
            />
            {dataPoints.length <= 14 && (
              <text
                x={cx}
                y={svgHeight - 6}
                textAnchor="middle"
                className="trend-axis-label"
              >
                {d.label}
              </text>
            )}
          </g>
        );
      })}

      {tooltip.visible &&
        (() => {
          const rawX = tooltip.x + 14;
          const rawY = tooltip.y - tipH / 2;
          const tx = Math.min(rawX, svgWidth - tipW - 6);
          const ty = Math.max(padTop + 2, Math.min(rawY, svgHeight - tipH - 4));
          return (
            <g pointerEvents="none">
              <rect
                x={tx}
                y={ty}
                width={tipW}
                height={tipH}
                rx={6}
                fill="#1f2937"
                opacity="0.93"
              />
              {tooltip.lines.map((line, li) => (
                <text
                  key={li}
                  x={tx + tipPad}
                  y={ty + tipPad + li * tipLineH + 11}
                  fill={line.color || "white"}
                  fontSize="11"
                  fontWeight={line.bold ? "700" : "400"}
                  fontFamily="inherit"
                >
                  {line.text}
                </text>
              ))}
            </g>
          );
        })()}
    </svg>
  );
}

// Subject Distribution Donut Chart
function SubjectDonutChart({
  subjectTimeMap,
  subjectMeta,
  sessions,
  totalTime,
}) {
  const FALLBACK_COLORS = [
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
    "#f97316",
    "#ec4899",
  ];

  const entries = Object.entries(subjectTimeMap)
    .map(([subject, time], idx) => {
      const session = sessions.find((s) => s.subjectName === subject);
      const subjectId = session?.subjectId;
      const color =
        subjectId && subjectMeta[String(subjectId)]
          ? subjectMeta[String(subjectId)].color
          : FALLBACK_COLORS[idx % FALLBACK_COLORS.length];
      return { subject, time, color };
    })
    .sort((a, b) => b.time - a.time);

  if (entries.length === 0) {
    return <p className="donut-no-data">No subject data yet</p>;
  }

  const size = 160;
  const cx = size / 2;
  const cy = size / 2;
  const R = 58;
  const innerR = 36;
  const isSingle = entries.length === 1;

  let cumulativeAngle = -Math.PI / 2;
  const slices = isSingle
    ? [{ ...entries[0], isFull: true }]
    : entries.map((entry) => {
      const fraction = entry.time / totalTime;
      const angle = fraction * 2 * Math.PI;
      const x1 = cx + R * Math.cos(cumulativeAngle);
      const y1 = cy + R * Math.sin(cumulativeAngle);
      cumulativeAngle += angle;
      const x2 = cx + R * Math.cos(cumulativeAngle);
      const y2 = cy + R * Math.sin(cumulativeAngle);
      const ix1 = cx + innerR * Math.cos(cumulativeAngle - angle);
      const iy1 = cy + innerR * Math.sin(cumulativeAngle - angle);
      const ix2 = cx + innerR * Math.cos(cumulativeAngle);
      const iy2 = cy + innerR * Math.sin(cumulativeAngle);
      const largeArc = angle > Math.PI ? 1 : 0;
      const d = [
        `M ${x1} ${y1}`,
        `A ${R} ${R} 0 ${largeArc} 1 ${x2} ${y2}`,
        `L ${ix2} ${iy2}`,
        `A ${innerR} ${innerR} 0 ${largeArc} 0 ${ix1} ${iy1}`,
        "Z",
      ].join(" ");
      return { ...entry, d, fraction };
    });

  const totalHrs = (totalTime / 3600).toFixed(1).replace(/\.0$/, "");

  return (
    <div className="donut-layout">
      <div className="donut-svg-wrap">
        <svg viewBox={`0 0 ${size} ${size}`} className="donut-svg">
          {isSingle ? (
            <>
              <circle cx={cx} cy={cy} r={R} fill={slices[0].color} />
              <circle cx={cx} cy={cy} r={innerR} fill="white" />
            </>
          ) : (
            slices.map((slice, i) => (
              <path
                key={i}
                d={slice.d}
                fill={slice.color}
                stroke="white"
                strokeWidth="2"
              />
            ))
          )}
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#111827"
          >
            {totalHrs}h
          </text>
          <text
            x={cx}
            y={cy + 12}
            textAnchor="middle"
            fontSize="10"
            fill="#9ca3af"
          >
            total
          </text>
        </svg>
      </div>
      <div className="donut-legend">
        {entries.map((entry, i) => (
          <div key={i} className="donut-legend-item">
            <div
              className="donut-legend-dot"
              style={{ backgroundColor: entry.color }}
            />
            <span className="donut-legend-label">{entry.subject}</span>
            <span className="donut-legend-pct">
              {Math.round((entry.time / totalTime) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Date Range Filter Bar
function DateRangeBar({ dateRange, setDateRange }) {
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  const presets = [
    { label: "Today", type: "today" },
    { label: "Last 7 Days", type: "7days" },
    { label: "Last 30 Days", type: "30days" },
    { label: "Custom", type: "custom" },
  ];

  const handlePreset = (type) => {
    if (type === "custom") {
      setShowCustom(true);
      setDateRange({ type: "custom", from: customFrom, to: customTo });
    } else {
      setShowCustom(false);
      setDateRange({ type });
    }
  };

  const applyCustom = () => {
    if (customFrom && customTo)
      setDateRange({ type: "custom", from: customFrom, to: customTo });
  };

  return (
    <div>
      <div className="date-range-bar">
        <span>Range:</span>
        {presets.map((p) => (
          <button
            key={p.type}
            className={`date-range-btn${dateRange.type === p.type ? " active" : ""}`}
            onClick={() => handlePreset(p.type)}
          >
            {p.label}
          </button>
        ))}
      </div>
      {showCustom && (
        <div className="custom-range-row">
          <label>From</label>
          <input
            type="date"
            value={customFrom}
            onChange={(e) => setCustomFrom(e.target.value)}
          />
          <label>To</label>
          <input
            type="date"
            value={customTo}
            onChange={(e) => setCustomTo(e.target.value)}
          />
          <button className="custom-range-apply" onClick={applyCustom}>
            Apply
          </button>
        </div>
      )}
    </div>
  );
}

// MAIN DASHBOARD
function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [subjectMeta, setSubjectMeta] = useState({});

  const [scheduledSessions, setScheduledSessions] = useState([]);
  const [filter, setFilter] = useState("all"); // day | week | month

  // AKSHANSH — date range state (default: last 7 days)
  const [dateRange, setDateRange] = useState({ type: "7days" });

  useEffect(() => {
    fetch("http://localhost:8080/api/events/get", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => setScheduledSessions(data))
      .catch((err) => console.error("Failed to load scheduled sessions:", err));
  }, []);

  const getFilteredSessions = () => {
    const now = new Date().getTime();

    return scheduledSessions
      .filter((session) => {
        const start = new Date(session.dateTime.startTime).getTime();

        if (start < now) return false;

        const diff = start - now;

        if (filter === "day") {
          return diff <= 24 * 60 * 60 * 1000;
        }

        if (filter === "week") {
          return diff <= 7 * 24 * 60 * 60 * 1000;
        }

        if (filter === "month") {
          return diff <= 30 * 24 * 60 * 60 * 1000;
        }

        if (filter === "all") {
          return true;
        }

        return true;
      })
      .sort((a, b) => {
        // PRIORITY FIRST
        if (a.priority && !b.priority) return -1;
        if (!a.priority && b.priority) return 1;

        // THEN SORT BY TIME
        return (
          new Date(a.dateTime.startTime) -
          new Date(b.dateTime.startTime)
        );
      });
  };

  const getCountdown = (startTime) => {
    const now = new Date();
    const target = new Date(startTime);

    const diff = target - now;

    if (diff <= 0) return "Started";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hrs = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days}d ${hrs}h`;
    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  // Load subject colors from localStorage
  useEffect(() => {
    const meta = JSON.parse(
      localStorage.getItem("studytrackr_subject_meta") || "{}",
    );
    setSubjectMeta(meta);
  }, []);

  // Fetch sessions
  useEffect(() => {
    fetch("http://localhost:8080/api/sessions/get", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const sorted = [...data].sort(
          (a, b) =>
            new Date(b.dateTime.startTime) - new Date(a.dateTime.startTime),
        );

        setSessions(sorted);
      })
      .catch((err) => console.error("Failed to load sessions:", err));
  }, []);

  // Stats
  const totalTime = sessions.reduce(
    (sum, s) => sum + (s.activeDuration || 0),
    0,
  );

  const totalSessions = sessions.length;

  const avgSession =
    totalSessions > 0 ? Math.floor(totalTime / totalSessions) : 0;

  const longestSession =
    sessions.length > 0
      ? Math.max(...sessions.map((s) => s.activeDuration || 0))
      : 0;

  // Group time by subject
  const subjectTimeMap = {};

  sessions.forEach((session) => {
    const subject = session.subjectName;
    const duration = session.activeDuration || 0;

    if (!subjectTimeMap[subject]) {
      subjectTimeMap[subject] = 0;
    }

    subjectTimeMap[subject] += duration;
  });

  // Most studied subject
  let mostStudiedSubject = null;
  let mostStudiedTime = 0;

  for (const subject in subjectTimeMap) {
    if (subjectTimeMap[subject] > mostStudiedTime) {
      mostStudiedTime = subjectTimeMap[subject];
      mostStudiedSubject = subject;
    }
  }

  const getSubjectIdByName = (sessions, subjectName) => {
    const session = sessions.find((s) => s.subjectName === subjectName);
    return session?.subjectId;
  };

  // Rankings (with color)
  const rankedSubjects = Object.entries(subjectTimeMap)
    .map(([subject, time]) => {
      const session = sessions.find((s) => s.subjectName === subject);

      const subjectId = session?.subjectId;

      return {
        subject,
        time,
        color:
          subjectId && subjectMeta[String(subjectId)]
            ? subjectMeta[String(subjectId)].color
            : "#3B82F6",
      };
    })
    .sort((a, b) => b.time - a.time)
    .slice(0, 4);

  // sessions filtered to chosen date range (for donut)
  const getSessionsInRange = () => {
    const now = new Date();
    let start,
      end = new Date(now);
    end.setHours(23, 59, 59, 999);
    if (dateRange.type === "today") {
      start = new Date(now);
      start.setHours(0, 0, 0, 0);
    } else if (dateRange.type === "7days") {
      start = new Date(now);
      start.setDate(now.getDate() - 6);
      start.setHours(0, 0, 0, 0);
    } else if (dateRange.type === "30days") {
      start = new Date(now);
      start.setDate(now.getDate() - 29);
      start.setHours(0, 0, 0, 0);
    } else if (dateRange.type === "custom" && dateRange.from && dateRange.to) {
      start = new Date(dateRange.from);
      start.setHours(0, 0, 0, 0);
      end = new Date(dateRange.to);
      end.setHours(23, 59, 59, 999);
    } else {
      return sessions;
    }
    return sessions.filter((s) => {
      const t = new Date(s.dateTime?.startTime);
      return t >= start && t <= end;
    });
  };

  const filteredSessions = getSessionsInRange();
  const filteredSubjectTimeMap = {};
  filteredSessions.forEach((session) => {
    const subject = session.subjectName;
    const duration = session.activeDuration || 0;
    if (!filteredSubjectTimeMap[subject]) filteredSubjectTimeMap[subject] = 0;
    filteredSubjectTimeMap[subject] += duration;
  });
  const filteredTotalTime = filteredSessions.reduce(
    (sum, s) => sum + (s.activeDuration || 0),
    0,
  );

  return (
    <div className="dashboard-container">
      <NavigationBar />

      <br />
      <br />
      <br />
      <br />

      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">
            Review and manage your past study sessions
          </p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-title">Total Study Time</div>
            <div className="stat-value">{formatDuration(totalTime)}</div>
            <div className="stat-sub">All time</div>
          </div>

          <div className="stat-card">
            <div className="stat-title">Total Sessions</div>
            <div className="stat-value">{totalSessions}</div>
            <div className="stat-sub">Study Sessions</div>
          </div>

          <div className="stat-card">
            <div className="stat-title">Average Session</div>
            <div className="stat-value">{formatDuration(avgSession)}</div>
            <div className="stat-sub">Per session</div>
          </div>

          <div className="stat-card">
            <div className="stat-title">Most Studied</div>
            <div className="stat-value">{mostStudiedSubject || "N/A"}</div>
            <div className="stat-sub">
              {formatDuration(mostStudiedTime)} total
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-card">
          <h3>Quick Actions</h3>
          <p>Start a new study session or manage your goals</p>

          <div className="quick-buttons">
            <button
              className="primary-btn"
              onClick={() => (window.location.href = "/timer")}
            >
              Start Study Session
            </button>
            <button className="secondary-btn" onClick={() => (window.location.href = "/goals")}>Manage Goals</button>
          </div>
        </div>

        {/* Date Range Filter */}
        <DateRangeBar dateRange={dateRange} setDateRange={setDateRange} />

        {/*Study Time Trend (replaces placeholder) */}
        <div className="trend-card">
          <h3>Study Time Trend</h3>
          <p className="trend-subtext">
            {dateRange.type === "today"
              ? "Your study time by hour and subject today"
              : dateRange.type === "7days"
                ? "Your daily study time by subject over the last 7 days"
                : "Your daily study time over the selected period"}
          </p>
          <div className="trend-chart-wrap">
            <StudyTimeTrendChart
              sessions={sessions}
              dateRange={dateRange}
              subjectMeta={subjectMeta}
            />
          </div>
        </div>

        <div className="dashboard-bottom">
          {/* TOP ROW (2 CARDS SIDE BY SIDE) */}
          <div className="dashboard-top-row">
            {/* AKSHANSH — Time by Subject (replaces placeholder) */}
            <div className="subject-donut-card">
              <h3>Time by Subject</h3>
              <p className="donut-subtext">
                Distribution of your study time across subjects
              </p>
              <SubjectDonutChart
                subjectTimeMap={filteredSubjectTimeMap}
                subjectMeta={subjectMeta}
                sessions={filteredSessions}
                totalTime={filteredTotalTime}
              />
            </div>

            <div className="placeholder-card">
              <h3>Subject Rankings</h3>
              <p className="ranking-subtext">Your most studied subjects</p>

              {rankedSubjects.length === 0 ? (
                <p className="no-data-text">No subjects yet</p>
              ) : (
                <div className="ranking-list">
                  {rankedSubjects.map((item, index) => (
                    <div key={item.subject} className="ranking-item">
                      <div
                        className="ranking-color-bar"
                        style={{ backgroundColor: item.color }}
                      />

                      <div className="ranking-content">
                        <div className="ranking-top">
                          <div className="ranking-left">
                            <div className="ranking-number">{index + 1}</div>
                            <div className="ranking-subject">
                              {item.subject}
                            </div>
                          </div>

                          <div className="ranking-time">
                            {formatDuration(item.time)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* BOTTOM ROW (FULL WIDTH UPCOMING) */}
          <div className="placeholder-card">
            <h3>Upcoming Sessions</h3>
            <p className="ranking-subtext">Your scheduled study sessions</p>

            {/* FILTERS */}
            <div className="filter-buttons">
              <button
                className={filter === "all" ? "active" : ""}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={filter === "day" ? "active" : ""}
                onClick={() => setFilter("day")}
              >
                Day
              </button>
              <button
                className={filter === "week" ? "active" : ""}
                onClick={() => setFilter("week")}
              >
                Week
              </button>
              <button
                className={filter === "month" ? "active" : ""}
                onClick={() => setFilter("month")}
              >
                Month
              </button>
            </div>

            {/* LIST */}
            <div className="session-list">
              {getFilteredSessions().length === 0 ? (
                <p className="no-data-text">No upcoming sessions</p>
              ) : (
                getFilteredSessions().map((session) => {
                  const start = session.dateTime.startTime;

                  return (
                    <div key={session.id} className="session-card">
                      <div
                        className="session-color-bar"
                        style={{
                          backgroundColor:
                            subjectMeta[String(session.subjectId)]?.color ||
                            "#3B82F6",
                        }}
                      />

                      <div className="session-content">
                        <div className="session-top">
                          <div className="session-subject">
                            {session.subjectName}
                            {session.priority && <span className="priority-badge">Priority</span>}
                          </div>

                          <div className="session-countdown">
                            Starts in {getCountdown(start)}
                          </div>
                        </div>

                        <div className="session-time">
                          Starts at {new Date(start).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
