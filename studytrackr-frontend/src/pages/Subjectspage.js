import React, { useState, useEffect } from "react";
import NavigationBar from "../components/NavigationBar";

const MAX_SUBJECTS = 10;

// ── Color & Icon Options ───────────────────────────────────────────────────
const COLOR_OPTIONS = [
  "#EF4444",
  "#3B82F6",
  "#10B981",
  "#A855F7",
  "#F59E0B",
  "#06B6D4",
  "#EC4899",
  "#6366F1",
];

const ICON_OPTIONS = [
  {
    id: "book",
    label: "Book",
    svg: (size = 32) => (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    id: "flask",
    label: "Science",
    svg: (size = 32) => (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 3h6M9 3v7l-5 9h16l-5-9V3" />
      </svg>
    ),
  },
  {
    id: "globe",
    label: "Geography",
    svg: (size = 32) => (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: "calc",
    label: "Math",
    svg: (size = 32) => (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <circle cx="8" cy="10" r="0.8" fill="currentColor" />
        <circle cx="12" cy="10" r="0.8" fill="currentColor" />
        <circle cx="16" cy="10" r="0.8" fill="currentColor" />
        <circle cx="8" cy="14" r="0.8" fill="currentColor" />
        <circle cx="12" cy="14" r="0.8" fill="currentColor" />
        <circle cx="16" cy="14" r="0.8" fill="currentColor" />
        <line x1="8" y1="18" x2="16" y2="18" />
      </svg>
    ),
  },
  {
    id: "music",
    label: "Music",
    svg: (size = 32) => (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    id: "cpu",
    label: "CS",
    svg: (size = 32) => (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </svg>
    ),
  },
];

// ── Trash Icon SVG ─────────────────────────────────────────────────────────
const TrashIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const EditIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

// ── localStorage helpers ───────────────────────────────────────────────────
const STORAGE_KEY = "studytrackr_subject_meta";
function loadMeta() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}
function saveMeta(meta) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
}
function getSubjectMeta(id) {
  const m = loadMeta();
  return m[id] || { color: COLOR_OPTIONS[0], iconId: ICON_OPTIONS[0].id };
}
function setSubjectMeta(id, color, iconId) {
  const m = loadMeta();
  m[id] = { color, iconId };
  saveMeta(m);
}

// ── Hex to rgba helper ─────────────────────────────────────────────────────
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ── SubjectCard ────────────────────────────────────────────────────────────
function SubjectCard({ subject, onEdit, onDelete }) {
  const [hovered, setHovered] = useState(false);
  const meta = getSubjectMeta(subject.id);
  const icon =
    ICON_OPTIONS.find((i) => i.id === meta.iconId) || ICON_OPTIONS[0];

  return (
    <div
      style={{
        ...cs.card,
        boxShadow: hovered
          ? `0 8px 30px ${hexToRgba(meta.color, 0.25)}, 0 2px 8px rgba(0,0,0,0.08)`
          : "0 2px 8px rgba(0,0,0,0.06)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Colored banner with icon */}
      <div
        style={{
          ...cs.cardBanner,
          background: `linear-gradient(135deg, ${meta.color} 0%, ${hexToRgba(meta.color, 0.75)} 100%)`,
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            ...cs.decorCircle,
            width: 80,
            height: 80,
            top: -20,
            right: -20,
            backgroundColor: "rgba(255,255,255,0.1)",
          }}
        />
        <div
          style={{
            ...cs.decorCircle,
            width: 50,
            height: 50,
            bottom: -10,
            left: 10,
            backgroundColor: "rgba(255,255,255,0.08)",
          }}
        />
        <div style={cs.cardIconWrap}>{icon.svg(36)}</div>
      </div>

      {/* Card body */}
      <div style={cs.cardBody}>
        <p style={cs.cardName} title={subject.subjectName}>
          {subject.subjectName}
        </p>
        {/* Colored accent line */}
        <div style={{ ...cs.accentLine, backgroundColor: meta.color }} />
        <div style={cs.cardActions}>
          <button
            style={cs.editBtn}
            onClick={() => onEdit(subject)}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#f3f4f6";
              e.currentTarget.style.borderColor = "#9ca3af";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#fff";
              e.currentTarget.style.borderColor = "#e5e7eb";
            }}
          >
            <EditIcon size={14} />
            <span>Edit</span>
          </button>
          <button
            style={cs.deleteBtn}
            onClick={() => onDelete(subject)}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#fef2f2";
              e.currentTarget.style.borderColor = "#dc2626";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#fff5f5";
              e.currentTarget.style.borderColor = "#fca5a5";
            }}
          >
            <TrashIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
function SubjectsPage() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);
  const [newSubjectName, setNewName] = useState("");
  const [selectedColor, setSelColor] = useState(COLOR_OPTIONS[0]);
  const [selectedIcon, setSelIcon] = useState(ICON_OPTIONS[0].id);
  const [editModalOpen, setEditOpen] = useState(false);
  const [subjectToEdit, setSubjEdit] = useState(null);
  const [editName, setEditName] = useState("");
  const [editColor, setEditColor] = useState(COLOR_OPTIONS[0]);
  const [editIcon, setEditIcon] = useState(ICON_OPTIONS[0].id);
  const [deleteModalOpen, setDelOpen] = useState(false);
  const [subjectToDelete, setSubjDel] = useState(null);
  const [understood, setUnderstood] = useState(false);
  const [notification, setNotif] = useState(null);

  const token = localStorage.getItem("token");

  const showNotif = (message, type = "success") => {
    setNotif({ message, type });
    setTimeout(() => setNotif(null), 4000);
  };

  const activeSubjects = subjects;
  const atLimit = activeSubjects.length >= MAX_SUBJECTS;

  // ── Fetch ─────────────────────────────────────────────────────────────────
  const fetchSubjects = () => {
    setLoading(true);
    fetch("http://localhost:8080/api/subjects/get", {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((data) => {
        setSubjects(data);
        setLoading(false);
      })
      .catch(() => {
        showNotif("Could not load subjects. Is the server running?", "error");
        setLoading(false);
      });
  };
  useEffect(() => {
    fetchSubjects();
  }, []);

  // ── Create ────────────────────────────────────────────────────────────────
  const handleCreate = () => {
    const trimmed = newSubjectName.trim();
    if (!trimmed) return;
    if (atLimit) {
      showNotif("You've reached the 10-subject limit.", "error");
      return;
    }
    fetch("http://localhost:8080/api/subjects/create", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ subjectName: trimmed }),
    })
      .then(async (r) => {
        if (!r.ok) {
          const t = await r.text();
          throw new Error(t);
        }
        return r.json();
      })
      .then((ns) => {
        setSubjectMeta(ns.id, selectedColor, selectedIcon);
        setSubjects((p) => [...p, ns]);
        setNewName("");
        setSelColor(COLOR_OPTIONS[0]);
        setSelIcon(ICON_OPTIONS[0].id);
        setPanelOpen(false);
        showNotif(`"${ns.subjectName}" added!`, "success");
      })
      .catch((e) => showNotif(e.message || "Error adding subject.", "error"));
  };

  // ── Edit ──────────────────────────────────────────────────────────────────
  const handleEditClick = (subject) => {
    const meta = getSubjectMeta(subject.id);
    setSubjEdit(subject);
    setEditName(subject.subjectName);
    setEditColor(meta.color);
    setEditIcon(meta.iconId);
    setEditOpen(true);
  };

  const handleSaveEdit = () => {
    const trimmed = editName.trim();
    if (!trimmed || !subjectToEdit) return;
    setSubjectMeta(subjectToEdit.id, editColor, editIcon);
    if (trimmed === subjectToEdit.subjectName) {
      setSubjects((p) => [...p]);
      setEditOpen(false);
      showNotif("Subject updated!", "success");
      return;
    }
    fetch(`http://localhost:8080/api/subjects/delete/${subjectToEdit.id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.text();
      })
      .then(() =>
        fetch("http://localhost:8080/api/subjects/create", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ subjectName: trimmed }),
        }),
      )
      .then(async (r) => {
        if (!r.ok) {
          const t = await r.text();
          throw new Error(t);
        }
        return r.json();
      })
      .then((ns) => {
        setSubjectMeta(ns.id, editColor, editIcon);
        const m = loadMeta();
        delete m[subjectToEdit.id];
        saveMeta(m);
        fetchSubjects();
        setEditOpen(false);
        showNotif(`Renamed to "${ns.subjectName}"!`, "success");
      })
      .catch((e) => showNotif(e.message || "Error renaming.", "error"));
  };

  // ── Delete ────────────────────────────────────────────────────────────────
  const handleDeleteClick = (s) => {
    setSubjDel(s);
    setUnderstood(false);
    setDelOpen(true);
  };
  const handleCancelDelete = () => {
    setDelOpen(false);
    setSubjDel(null);
    setUnderstood(false);
  };
  const handleConfirmDelete = () => {
    if (!understood || !subjectToDelete) return;
    const deletedName = subjectToDelete.subjectName;
    const deletedId = subjectToDelete.id;
    fetch(`http://localhost:8080/api/subjects/delete/${deletedId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then(async (r) => {
        if (!r.ok) {
          const t = await r.text();
          throw new Error(t);
        }
        return r.text();
      })
      .then(() => {
        // Hard delete — remove subject from state entirely
        setSubjects((p) => p.filter((s) => s.id !== deletedId));
        setDelOpen(false);
        setSubjDel(null);
        showNotif(`"${deletedName}" removed.`, "success");
      })
      .catch((e) => {
        setDelOpen(false);
        showNotif(e.message || "Error deleting.", "error");
      });
  };

  // ── Shared picker renderers ────────────────────────────────────────────────
  const ColorPicker = ({ value, onChange }) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {COLOR_OPTIONS.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            backgroundColor: c,
            outline: value === c ? `3px solid #111` : "3px solid transparent",
            outlineOffset: 3,
            transition: "transform 0.15s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.15)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
      ))}
    </div>
  );

  const IconPicker = ({ value, onChange }) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {ICON_OPTIONS.map((ic) => (
        <button
          key={ic.id}
          onClick={() => onChange(ic.id)}
          title={ic.label}
          style={{
            width: 52,
            height: 52,
            borderRadius: 10,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#374151",
            border: value === ic.id ? "2px solid #111827" : "2px solid #e5e7eb",
            backgroundColor: value === ic.id ? "#f3f4f6" : "#fff",
            transition: "all 0.15s",
          }}
        >
          {ic.svg(26)}
        </button>
      ))}
    </div>
  );

  // ── Render ────────────────────────────────────────────────────────────────
  const previewIcon =
    ICON_OPTIONS.find((i) => i.id === selectedIcon) || ICON_OPTIONS[0];

  return (
    <div style={ps.page}>
      <NavigationBar />

      {/* ── Top Bar ── */}
      <div style={ps.topBar}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={ps.topBarIcon}>📚</div>
          <div>
            <h1 style={ps.topBarTitle}>Manage Subjects</h1>
            <p style={ps.topBarSub}>Create and organize your study subjects</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={ps.badge}>
            {activeSubjects.length}/{MAX_SUBJECTS}
          </span>
          <button
            style={{ ...ps.newBtn, ...(atLimit ? ps.newBtnOff : {}) }}
            onClick={() => !atLimit && setPanelOpen(true)}
            disabled={atLimit}
            onMouseEnter={(e) => {
              if (!atLimit) e.currentTarget.style.backgroundColor = "#f9fafb";
            }}
            onMouseLeave={(e) => {
              if (!atLimit) e.currentTarget.style.backgroundColor = "#ffffff";
            }}
          >
            <span style={{ fontSize: 20, lineHeight: 1, marginRight: 6 }}>
              +
            </span>{" "}
            New Subject
          </button>
        </div>
      </div>

      {/* ── Main Area ── */}
      <div
        style={{
          ...ps.main,
          marginRight: panelOpen ? 400 : 0,
          transition: "margin-right 0.3s ease",
        }}
      >
        {atLimit && (
          <div style={ps.limitBar}>
            <span style={{ fontSize: 16, marginRight: 8 }}>⚠️</span>
            You've reached the 10-subject limit. Delete a subject to add a new
            one.
          </div>
        )}

        {loading ? (
          <div style={ps.emptyWrap}>
            <div style={ps.spinner} />
            <p style={ps.emptyMsg}>Loading your subjects...</p>
          </div>
        ) : activeSubjects.length === 0 ? (
          <div style={ps.emptyWrap}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>📭</div>
            <p
              style={{
                ...ps.emptyMsg,
                fontSize: 18,
                fontWeight: "bold",
                color: "#111",
              }}
            >
              No subjects yet
            </p>
            <p style={ps.emptyMsg}>
              Click "+ New Subject" in the top right to get started!
            </p>
            <button
              style={{ ...ps.newBtn, marginTop: 20 }}
              onClick={() => setPanelOpen(true)}
            >
              + Add your first subject
            </button>
          </div>
        ) : (
          <div style={ps.grid}>
            {activeSubjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Slide-in Panel ── */}
      <div
        style={{
          ...ps.panel,
          right: panelOpen ? 0 : -420,
          transition: "right 0.3s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {/* Panel header */}
        <div style={ps.panelHead}>
          <div>
            <h2 style={ps.panelTitle}>New Subject</h2>
            <p style={ps.panelSub}>Fill in the details below</p>
          </div>
          <button
            style={ps.iconCloseBtn}
            onClick={() => {
              setPanelOpen(false);
              setNewName("");
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 5L5 15M5 5l10 10" />
            </svg>
          </button>
        </div>

        <div style={ps.panelBody}>
          {/* Name */}
          <label style={ps.label}>Subject Name</label>
          <input
            style={ps.input}
            placeholder="e.g. Calculus, Biology..."
            value={newSubjectName}
            maxLength={60}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            onFocus={(e) => (e.currentTarget.style.borderColor = "#111827")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#d1d5db")}
          />

          {/* Color */}
          <label style={{ ...ps.label, marginTop: 22 }}>Colour</label>
          <ColorPicker value={selectedColor} onChange={setSelColor} />

          {/* Icon */}
          <label style={{ ...ps.label, marginTop: 22 }}>Icon</label>
          <IconPicker value={selectedIcon} onChange={setSelIcon} />

          {/* Preview */}
          <label style={{ ...ps.label, marginTop: 22 }}>Preview</label>
          <div style={{ ...cs.card, width: 160, pointerEvents: "none" }}>
            <div
              style={{
                ...cs.cardBanner,
                background: `linear-gradient(135deg, ${selectedColor} 0%, ${hexToRgba(selectedColor, 0.75)} 100%)`,
                borderRadius: "12px 12px 0 0",
              }}
            >
              <div
                style={{
                  ...cs.decorCircle,
                  width: 70,
                  height: 70,
                  top: -15,
                  right: -15,
                }}
              />
              <div style={cs.cardIconWrap}>{previewIcon.svg(32)}</div>
            </div>
            <div style={{ padding: "12px 14px" }}>
              <p style={{ ...cs.cardName, margin: 0 }}>
                {newSubjectName || "Subject Name"}
              </p>
              <div
                style={{ ...cs.accentLine, backgroundColor: selectedColor }}
              />
            </div>
          </div>
        </div>

        <div style={ps.panelFoot}>
          <button
            style={ps.cancelBtn}
            onClick={() => {
              setPanelOpen(false);
              setNewName("");
            }}
          >
            Cancel
          </button>
          <button
            style={{
              ...ps.confirmBtn,
              ...(!newSubjectName.trim() ? ps.confirmOff : {}),
            }}
            onClick={handleCreate}
            disabled={!newSubjectName.trim()}
          >
            Create Subject
          </button>
        </div>
      </div>

      {panelOpen && (
        <div style={ps.overlay} onClick={() => setPanelOpen(false)} />
      )}

      {/* ── Edit Modal ── */}
      {editModalOpen && subjectToEdit && (
        <div style={ps.modalBg} onClick={() => setEditOpen(false)}>
          <div style={ps.modal} onClick={(e) => e.stopPropagation()}>
            <button style={ps.iconCloseBtn} onClick={() => setEditOpen(false)}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 5L5 15M5 5l10 10" />
              </svg>
            </button>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  ...ps.modalIcon,
                  backgroundColor: hexToRgba(
                    getSubjectMeta(subjectToEdit.id).color,
                    0.12,
                  ),
                  color: getSubjectMeta(subjectToEdit.id).color,
                }}
              >
                <EditIcon size={20} />
              </div>
              <div>
                <h3 style={ps.modalTitle}>Edit Subject</h3>
                <p style={ps.modalSub}>Update name, colour, or icon</p>
              </div>
            </div>

            <label style={ps.label}>Subject Name</label>
            <input
              style={ps.input}
              value={editName}
              maxLength={60}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSaveEdit()}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#111827")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#d1d5db")}
            />

            <label style={{ ...ps.label, marginTop: 18 }}>Colour</label>
            <ColorPicker value={editColor} onChange={setEditColor} />

            <label style={{ ...ps.label, marginTop: 18 }}>Icon</label>
            <IconPicker value={editIcon} onChange={setEditIcon} />

            <div style={{ ...ps.rowBtns, marginTop: 28 }}>
              <button style={ps.cancelBtn} onClick={() => setEditOpen(false)}>
                Cancel
              </button>
              <button
                style={{
                  ...ps.confirmBtn,
                  ...(!editName.trim() ? ps.confirmOff : {}),
                }}
                onClick={handleSaveEdit}
                disabled={!editName.trim()}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Modal ── */}
      {deleteModalOpen && subjectToDelete && (
        <div style={ps.modalBg} onClick={handleCancelDelete}>
          <div style={ps.modal} onClick={(e) => e.stopPropagation()}>
            <button style={ps.iconCloseBtn} onClick={handleCancelDelete}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 5L5 15M5 5l10 10" />
              </svg>
            </button>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  ...ps.modalIcon,
                  backgroundColor: "#fef2f2",
                  color: "#dc2626",
                }}
              >
                <TrashIcon size={20} />
              </div>
              <div>
                <h3 style={ps.modalTitle}>Delete Subject</h3>
                <p style={ps.modalSub}>This cannot be undone</p>
              </div>
            </div>

            {/* Subject preview chip */}
            <div style={ps.subjectChip}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: getSubjectMeta(subjectToDelete.id).color,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontWeight: 600, color: "#111", fontSize: 15 }}>
                {subjectToDelete.subjectName}
              </span>
            </div>

            <div style={ps.infoBox}>
              <p
                style={{ margin: "0 0 6px 0", fontSize: 14, color: "#374151" }}
              >
                This subject will be{" "}
                <strong>removed from your active list</strong> and will no
                longer appear in the study timer dropdown.
              </p>
              <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>
                📌 Study sessions previously recorded under this subject will
                not be affected.
              </p>
            </div>

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 14,
                color: "#111",
                fontWeight: 500,
                cursor: "pointer",
                margin: "20px 0 24px",
                userSelect: "none",
              }}
            >
              <input
                type="checkbox"
                style={{
                  width: 17,
                  height: 17,
                  accentColor: "#dc2626",
                  cursor: "pointer",
                }}
                checked={understood}
                onChange={(e) => setUnderstood(e.target.checked)}
              />
              I understand this action cannot be undone
            </label>

            <div style={ps.rowBtns}>
              <button style={ps.cancelBtn} onClick={handleCancelDelete}>
                Cancel
              </button>
              <button
                style={{
                  ...ps.deleteBtn2,
                  ...(!understood ? ps.deleteBtnOff : {}),
                }}
                onClick={handleConfirmDelete}
                disabled={!understood}
              >
                <TrashIcon size={15} />
                Delete Subject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Toast (Task 4 — Angelina's hook-in point) ── */}
      {notification && (
        <div
          style={{
            ...ps.toast,
            backgroundColor:
              notification.type === "success" ? "#f0fdf4" : "#fef2f2",
            borderColor:
              notification.type === "success" ? "#86efac" : "#fca5a5",
            color: notification.type === "success" ? "#166534" : "#991b1b",
          }}
        >
          <span style={{ fontSize: 18, marginRight: 10 }}>
            {notification.type === "success" ? "✅" : "❌"}
          </span>
          {notification.message}
        </div>
      )}
    </div>
  );
}

// ── Card Styles (used in SubjectCard + preview) ────────────────────────────
const cs = {
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    border: "1px solid #f0f0f0",
    cursor: "default",
  },
  cardBanner: {
    height: 90,
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  decorCircle: {
    position: "absolute",
    borderRadius: "50%",
    pointerEvents: "none",
  },
  cardIconWrap: {
    color: "#fff",
    position: "relative",
    zIndex: 1,
    filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.15))",
  },
  cardBody: { padding: "14px 16px 16px" },
  cardName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    margin: "0 0 8px 0",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  accentLine: { height: 3, borderRadius: 2, width: 32, marginBottom: 12 },
  cardActions: { display: "flex", gap: 8, alignItems: "center" },
  editBtn: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: "7px 0",
    fontSize: 13,
    fontWeight: 600,
    border: "1px solid #e5e7eb",
    borderRadius: 7,
    backgroundColor: "#fff",
    color: "#374151",
    cursor: "pointer",
    transition: "all 0.15s",
  },
  deleteBtn: {
    width: 36,
    height: 34,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #fca5a5",
    borderRadius: 7,
    backgroundColor: "#fff5f5",
    color: "#dc2626",
    cursor: "pointer",
    transition: "all 0.15s",
    flexShrink: 0,
  },
};

// ── Page Styles ────────────────────────────────────────────────────────────
const ps = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    fontFamily: "'Inter', Arial, sans-serif",
    position: "relative",
    overflowX: "hidden",
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    padding: "18px 36px",
    marginTop: 64,
  },
  topBarIcon: { fontSize: 28, marginRight: 0 },
  topBarTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#fff",
    margin: "0 0 3px 0",
    letterSpacing: "-0.3px",
  },
  topBarSub: { fontSize: 13, color: "#94a3b8", margin: 0 },
  badge: {
    backgroundColor: "rgba(255,255,255,0.15)",
    color: "#fff",
    fontSize: 13,
    fontWeight: 700,
    padding: "4px 12px",
    borderRadius: 20,
  },
  newBtn: {
    display: "flex",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#ffffff",
    color: "#111827",
    fontWeight: 700,
    fontSize: 14,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
    transition: "background-color 0.15s",
  },
  newBtnOff: {
    backgroundColor: "#475569",
    color: "#94a3b8",
    cursor: "not-allowed",
    boxShadow: "none",
  },
  main: { padding: "28px 36px 60px" },
  limitBar: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#fef3c7",
    border: "1px solid #fcd34d",
    color: "#92400e",
    borderRadius: 8,
    padding: "10px 16px",
    fontSize: 13,
    fontWeight: 500,
    marginBottom: 20,
  },
  grid: { display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20 },
  emptyWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "100px 0",
    textAlign: "center",
  },
  emptyMsg: { fontSize: 15, color: "#9ca3af", margin: "4px 0 0 0" },
  spinner: {
    width: 36,
    height: 36,
    border: "3px solid #e5e7eb",
    borderTopColor: "#111827",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    marginBottom: 16,
  },

  // Panel
  panel: {
    position: "fixed",
    top: 0,
    right: -420,
    width: 400,
    height: "100vh",
    backgroundColor: "#fff",
    boxShadow: "-8px 0 32px rgba(0,0,0,0.1)",
    zIndex: 300,
    display: "flex",
    flexDirection: "column",
  },
  panelHead: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "24px 24px 18px",
    borderBottom: "1px solid #f0f0f0",
    marginTop: 64,
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: 800,
    color: "#111827",
    margin: "0 0 3px 0",
  },
  panelSub: { fontSize: 12, color: "#9ca3af", margin: 0 },
  panelBody: { flex: 1, overflowY: "auto", padding: "22px 24px" },
  panelFoot: {
    display: "flex",
    gap: 10,
    padding: "16px 24px",
    borderTop: "1px solid #f0f0f0",
  },
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(15,23,42,0.3)",
    backdropFilter: "blur(2px)",
    zIndex: 299,
  },

  // Shared fields
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 700,
    color: "#374151",
    marginBottom: 8,
    letterSpacing: "0.3px",
  },
  input: {
    width: "100%",
    padding: "11px 14px",
    fontSize: 14,
    border: "1px solid #d1d5db",
    borderRadius: 8,
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#f9fafb",
    color: "#111827",
    transition: "border-color 0.2s",
  },

  // Buttons
  cancelBtn: {
    flex: 1,
    padding: "10px 0",
    fontSize: 14,
    fontWeight: 600,
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    backgroundColor: "#fff",
    color: "#374151",
    cursor: "pointer",
  },
  confirmBtn: {
    flex: 1,
    padding: "10px 0",
    fontSize: 14,
    fontWeight: 700,
    borderRadius: 8,
    border: "none",
    background: "linear-gradient(135deg, #0f172a, #334155)",
    color: "#fff",
    cursor: "pointer",
  },
  confirmOff: {
    background: "#d1d5db",
    color: "#9ca3af",
    cursor: "not-allowed",
  },
  deleteBtn2: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: "10px 0",
    fontSize: 14,
    fontWeight: 700,
    borderRadius: 8,
    border: "none",
    backgroundColor: "#dc2626",
    color: "#fff",
    cursor: "pointer",
  },
  deleteBtnOff: { backgroundColor: "#fca5a5", cursor: "not-allowed" },
  iconCloseBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#9ca3af",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
    borderRadius: 6,
    flexShrink: 0,
  },
  rowBtns: { display: "flex", gap: 10 },

  // Modal
  modalBg: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(15,23,42,0.5)",
    backdropFilter: "blur(3px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: 20,
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: "28px 28px 28px",
    width: "100%",
    maxWidth: 440,
    position: "relative",
    boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
  },
  modalIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: 800,
    color: "#111827",
    margin: "0 0 2px 0",
  },
  modalSub: { fontSize: 12, color: "#9ca3af", margin: 0 },
  subjectChip: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: 8,
    padding: "10px 14px",
    marginBottom: 16,
  },
  infoBox: {
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: 8,
    padding: "12px 14px",
  },

  // Toast
  toast: {
    position: "fixed",
    bottom: 28,
    right: 28,
    display: "flex",
    alignItems: "center",
    padding: "14px 20px",
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 600,
    border: "1px solid",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    zIndex: 2000,
    maxWidth: 380,
    backdropFilter: "blur(8px)",
  },
};

export default SubjectsPage;
