import React, { useState, useEffect, useCallback, useRef } from "react";
import "./styles/StudyGoals.css";
import NavigationBar from "../components/NavigationBar";

const API_BASE = "http://localhost:8080";

const PERIODS = [
  { value: "daily", label: "Today" },
  { value: "weekly", label: "Weekly" },
];

const SESSION_COMPLETED_EVENT = "studytrackr-session-completed";

function mapSubjectsFromApi(data) {
  const meta = JSON.parse(localStorage.getItem("studytrackr_subject_meta") || "{}");
  return (data || []).map((s) => {
    const subjectMeta = meta[s.id] || {};
    return {
      id: s.id,
      name: s.subjectName,
      color: subjectMeta.color || "#3B82F6",
    };
  });
}

function colorBySubjectId(subjects) {
  const m = new Map();
  subjects.forEach((s) => m.set(Number(s.id), s.color));
  return m;
}

function nameBySubjectId(subjects) {
  const m = new Map();
  subjects.forEach((s) => m.set(Number(s.id), s.name));
  return m;
}

function normalizeGoal(dto, colorMap, nameMap) {
  const sid = Number(dto.subjectId);
  const gt = (dto.goalType || "").toLowerCase();
  // Backend: target = minutes (from goal form); status = sum of session activeDuration in seconds
  const studiedSeconds = Number(dto.status);
  return {
    id: dto.goalId,
    subjectId: sid,
    subjectName: dto.subjectName || nameMap.get(sid) || "Subject",
    accent: colorMap.get(sid) || "#3B82F6",
    periodLabel: gt === "daily" ? "Today" : "This week",
    goalType: gt,
    targetMinutes: Number(dto.target),
    studiedSeconds,
  };
}

function formatStudiedForGoal(studiedSeconds) {
  if (studiedSeconds < 60) return `${studiedSeconds} sec`;
  const minutes = studiedSeconds / 60;
  const rounded = minutes >= 10 ? Math.round(minutes) : Math.round(minutes * 10) / 10;
  return `${rounded} min`;
}

function PlusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 11v6M14 11v6" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg className="study-goals-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg
      className="study-goals-empty-icon"
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="36" cy="36" r="28" stroke="#D1D5DB" strokeWidth="2" />
      <circle cx="36" cy="36" r="16" stroke="#D1D5DB" strokeWidth="2" />
      <circle cx="36" cy="36" r="5" fill="#D1D5DB" />
    </svg>
  );
}

function goalProgressPercent(studiedSeconds, targetMinutes) {
  const targetSec = targetMinutes * 60;
  if (targetSec <= 0) return 0;
  return Math.min(100, Math.round((studiedSeconds / targetSec) * 100));
}

function GoalCard({ goal, onDelete, deletingId }) {
  const { accent, subjectName, periodLabel, targetMinutes, studiedSeconds } = goal;
  const targetSeconds = targetMinutes * 60;
  const pct = goalProgressPercent(studiedSeconds, targetMinutes);
  const completed = studiedSeconds >= targetSeconds;
  const remainingSeconds = Math.max(0, targetSeconds - studiedSeconds);
  const remainingLabel =
    remainingSeconds >= 60
      ? `${Math.ceil(remainingSeconds / 60)} min`
      : `${remainingSeconds} sec`;
  const busy = deletingId === goal.id;

  return (
    <article className="goal-card" style={{ "--goal-accent": accent }}>
      <header className="goal-card-header">
        <div className="goal-card-title-row">
          <span className="goal-card-dot" aria-hidden />
          <h2 className="goal-card-title">{subjectName}</h2>
          <button
            type="button"
            className="goal-card-delete"
            aria-label={`Delete ${subjectName} goal`}
            disabled={busy}
            onClick={() => onDelete(goal.id)}
          >
            <TrashIcon />
          </button>
        </div>
        <p className="goal-card-meta">
          {periodLabel} <span className="goal-card-meta-sep">•</span> Target: {targetMinutes} minutes
        </p>
      </header>

      <div className="goal-progress-block">
        <div className="goal-progress-row">
          <span className="goal-progress-label">Progress</span>
          <span className="goal-progress-fraction">
            {formatStudiedForGoal(studiedSeconds)} / {targetMinutes} min
          </span>
        </div>
        <div className="goal-progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Study progress">
          <div className="goal-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <p className="goal-progress-percent">{pct}% complete</p>
      </div>

      {completed ? (
        <div className="goal-status goal-status--success">
          <CheckIcon />
          <div>
            <strong>Goal Completed!</strong>
            <span> Keep up the great work!</span>
          </div>
        </div>
      ) : (
        <div className="goal-status goal-status--info">
          <ArrowUpRightIcon />
          <div>
            <strong>{remainingLabel} to go!</strong>
            <span> You&apos;re making progress!</span>
          </div>
        </div>
      )}
    </article>
  );
}

function CreateGoalModal({ open, onClose, eligibleSubjects, totalSubjectCount, onSubmit }) {
  const [subjectId, setSubjectId] = useState("");
  const [targetMinutes, setTargetMinutes] = useState(60);
  const [periodValue, setPeriodValue] = useState("weekly");
  const [saving, setSaving] = useState(false);

  const selectedSubject =
    eligibleSubjects.find((s) => String(s.id) === String(subjectId)) ?? eligibleSubjects[0];

  const noSubjectsYet = totalSubjectCount === 0;
  const everySubjectHasGoal = totalSubjectCount > 0 && eligibleSubjects.length === 0;

  useEffect(() => {
    if (open && eligibleSubjects.length > 0) {
      setSubjectId(String(eligibleSubjects[0].id));
      setTargetMinutes(60);
      setPeriodValue("weekly");
      setSaving(false);
    }
  }, [open, eligibleSubjects]);

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onKeyDown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSubject || saving) return;
    setSaving(true);
    try {
      await onSubmit({
        subjectId: selectedSubject.id,
        target: Math.max(1, Number(targetMinutes) || 1),
        goalType: periodValue,
        startTime: new Date().toISOString(),
      });
      onClose();
    } catch {
      /* parent shows error */
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <div className="goal-modal-backdrop" role="presentation" onClick={saving ? undefined : onClose}>
      <div
        className="goal-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="goal-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="goal-modal-title" className="goal-modal-title">
          Create a New Goal
        </h2>
        <p className="goal-modal-subtitle">Set a study time target for a specific subject and time period.</p>

        {noSubjectsYet ? (
          <p className="study-goals-inline-msg">Add subjects first, then you can attach goals to them.</p>
        ) : everySubjectHasGoal ? (
          <p className="study-goals-inline-msg">
            You already have one study goal for each subject. Add another subject, or delete an existing goal, to create a new one.
          </p>
        ) : (
          <form className="goal-modal-form" onSubmit={handleSubmit}>
            <div className="goal-modal-field">
              <label className="goal-modal-label" htmlFor="goal-subject">
                Subject
              </label>
              <div className="goal-modal-select-shell">
                {selectedSubject && <span className="goal-modal-subject-dot" style={{ backgroundColor: selectedSubject.color }} aria-hidden />}
                <select id="goal-subject" className="goal-modal-select" value={String(subjectId)} onChange={(e) => setSubjectId(e.target.value)}>
                  {eligibleSubjects.map((s) => (
                    <option key={s.id} value={String(s.id)}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <ChevronIcon />
              </div>
            </div>

            <div className="goal-modal-field">
              <label className="goal-modal-label" htmlFor="goal-target">
                Target (minutes)
              </label>
              <input
                id="goal-target"
                type="number"
                min={1}
                className="goal-modal-input"
                value={targetMinutes}
                onChange={(e) => setTargetMinutes(e.target.value)}
              />
            </div>

            <div className="goal-modal-field">
              <label className="goal-modal-label" htmlFor="goal-period">
                Time Period
              </label>
              <div className="goal-modal-select-shell goal-modal-select-shell--no-dot">
                <select id="goal-period" className="goal-modal-select" value={periodValue} onChange={(e) => setPeriodValue(e.target.value)}>
                  {PERIODS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <ChevronIcon />
              </div>
            </div>

            <div className="goal-modal-actions">
              <button type="button" className="goal-modal-btn goal-modal-btn--secondary" disabled={saving} onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="goal-modal-btn goal-modal-btn--primary" disabled={saving}>
                {saving ? "Saving…" : "Create Goal"}
              </button>
            </div>
          </form>
        )}

        {(noSubjectsYet || everySubjectHasGoal) && (
          <div className="goal-modal-actions">
            <button type="button" className="goal-modal-btn goal-modal-btn--secondary" onClick={onClose}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StudyGoals() {
  const [goals, setGoals] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const subjectsRef = useRef([]);

  useEffect(() => {
    subjectsRef.current = subjects;
  }, [subjects]);

  const authHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const refreshGoalsFromApi = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    const res = await fetch(`${API_BASE}/api/goals/get`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) return;
    const data = await res.json();
    if (!Array.isArray(data)) {
      setGoals([]);
      return;
    }
    const colorMap = colorBySubjectId(subjectsRef.current);
    const nameMap = nameBySubjectId(subjectsRef.current);
    setGoals(data.map((dto) => normalizeGoal(dto, colorMap, nameMap)));
  }, []);

  const refreshAll = useCallback(async () => {
    setError(null);
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const subRes = await fetch(`${API_BASE}/api/subjects/get`, { headers: { Authorization: `Bearer ${token}` } });
      if (!subRes.ok) {
        const text = await subRes.text();
        throw new Error(text || "Could not load subjects.");
      }
      const subData = await subRes.json();
      const mapped = mapSubjectsFromApi(subData);
      setSubjects(mapped);
      subjectsRef.current = mapped;

      const goalsRes = await fetch(`${API_BASE}/api/goals/get`, { headers: { Authorization: `Bearer ${token}` } });
      if (!goalsRes.ok) {
        const text = await goalsRes.text();
        throw new Error(text || "Could not load goals.");
      }
      const goalsData = await goalsRes.json();
      const colorMap = colorBySubjectId(mapped);
      const nameMap = nameBySubjectId(mapped);
      setGoals(Array.isArray(goalsData) ? goalsData.map((dto) => normalizeGoal(dto, colorMap, nameMap)) : []);
    } catch (err) {
      setError(err.message || "Failed to load data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  useEffect(() => {
    const onSessionDone = () => {
      refreshGoalsFromApi();
    };
    window.addEventListener(SESSION_COMPLETED_EVENT, onSessionDone);
    return () => window.removeEventListener(SESSION_COMPLETED_EVENT, onSessionDone);
  }, [refreshGoalsFromApi]);

  const subjectIdsWithGoals = new Set(goals.map((g) => Number(g.subjectId)));
  const subjectsEligibleForNewGoal = subjects.filter((s) => !subjectIdsWithGoals.has(Number(s.id)));

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const handleCreate = async (body) => {
    const res = await fetch(`${API_BASE}/api/goals/create`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      setError(text || "Could not create goal.");
      throw new Error(text);
    }
    setError(null);
    await refreshGoalsFromApi();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this goal?")) return;
    setDeletingId(id);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/goals/delete/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!res.ok) {
        const text = await res.text();
        setError(text || "Could not delete goal.");
        return;
      }
      setGoals((prev) => prev.filter((g) => g.id !== id));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="study-goals-container">
      <NavigationBar />
      <br />
      <br />
      <br />
      <br />

      <div className="study-goals-inner study-goals-inner--wide">
        <header className="study-goals-page-header">
          <div className="study-goals-titles">
            <h1 className="study-goals-title study-goals-title--underlined">Study Goals</h1>
            <p className="study-goals-subtitle">Set targets and stay motivated to achieve them.</p>
          </div>
          <button type="button" className="study-goals-btn study-goals-btn-header" onClick={openModal} disabled={loading}>
            <PlusIcon />
            New Goal
          </button>
        </header>

        {error && (
          <div className="study-goals-error" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <section className="study-goals-card study-goals-card--empty-wrap" aria-busy="true">
            <p className="study-goals-loading-msg">Loading goals…</p>
          </section>
        ) : goals.length === 0 ? (
          <section className="study-goals-card study-goals-card--empty-wrap" aria-label="Your study goals">
            <div className="study-goals-empty">
              <TargetIcon />
              <h2 className="study-goals-empty-title">No goals yet</h2>
              <p className="study-goals-empty-text">Set study goals to track your progress and stay motivated!</p>
              <button type="button" className="study-goals-btn study-goals-btn-cta" onClick={openModal}>
                <PlusIcon />
                Create Your First Goal
              </button>
            </div>
          </section>
        ) : (
          <section className="goals-grid" aria-label="Your study goals">
            {goals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} onDelete={handleDelete} deletingId={deletingId} />
            ))}
          </section>
        )}
      </div>

      <CreateGoalModal
        open={modalOpen}
        onClose={closeModal}
        eligibleSubjects={subjectsEligibleForNewGoal}
        totalSubjectCount={subjects.length}
        onSubmit={handleCreate}
      />
    </div>
  );
}

export default StudyGoals;
