import React, { useState, useEffect } from "react";
import NavigationBar from "../components/NavigationBar";
import "./styles/SubjectsPage.css";

const MAX_SUBJECTS = 10;

function SubjectsPage() {
  const [subjects, setSubjects] = useState([]);
  const [newSubjectName, setNewSubjectName] = useState("");
  const [loading, setLoading] = useState(true);

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [subjectToDelete, setSubjectToDelete] = useState(null);
  const [understood, setUnderstood] = useState(false);

  // Notification state (Task 4 - Angelina's hook-in point)
  const [notification, setNotification] = useState(null); // { message, type: "success" | "error" }

  const token = localStorage.getItem("token");

  // ── Helpers ──────────────────────────────────────────────────────────────

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Only show non-deleted subjects on this page
  const activeSubjects = subjects.filter((s) => !s.deleted);
  const atLimit = activeSubjects.length >= MAX_SUBJECTS;

  // ── API Calls ─────────────────────────────────────────────────────────────

  const fetchSubjects = () => {
    setLoading(true);
    fetch("http://localhost:8080/api/subjects/get", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch subjects");
        return res.json();
      })
      .then((data) => {
        setSubjects(data);
        setLoading(false);
      })
      .catch(() => {
        showNotification(
          "Could not load subjects. Is the server running?",
          "error",
        );
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  // Task 1 + US17 T5: Add subject with limit check
  const handleAddSubject = () => {
    const trimmed = newSubjectName.trim();
    if (!trimmed) return;

    if (atLimit) {
      showNotification(
        "You've reached the 10-subject limit. Delete a subject to add a new one.",
        "error",
      );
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
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || "Failed to create subject");
        }
        return res.json();
      })
      .then((newSubject) => {
        // US17 T3: Update state dynamically — no page refresh needed
        setSubjects((prev) => [...prev, newSubject]);
        setNewSubjectName("");
        showNotification(
          `"${newSubject.subjectName}" added successfully!`,
          "success",
        );
      })
      .catch((err) => {
        showNotification(err.message || "Error adding subject.", "error");
      });
  };

  // Task 2: Open delete confirmation modal
  const handleDeleteClick = (subject) => {
    setSubjectToDelete(subject);
    setUnderstood(false);
    setDeleteModalOpen(true);
  };

  // Task 2 + Task 5 (Angelina): Soft-delete via DELETE endpoint
  // Backend sets deleted=true (no cascade), returns updated SubjectResponseDTO
  const handleConfirmDelete = () => {
    if (!understood || !subjectToDelete) return;

    fetch(`http://localhost:8080/api/subjects/delete/${subjectToDelete.id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || "Failed to delete subject");
        }
        return res.json(); // returns updated SubjectResponseDTO with deleted=true
      })
      .then((updatedSubject) => {
        // US17 T3: Replace old subject with updated one (deleted=true) — dynamic update
        // Task 6: Subject will disappear from dropdown in StudyTimer (filtered by deleted=false)
        setSubjects((prev) =>
          prev.map((s) => (s.id === updatedSubject.id ? updatedSubject : s)),
        );
        setDeleteModalOpen(false);
        setSubjectToDelete(null);
        showNotification(
          `"${updatedSubject.subjectName}" has been removed.`,
          "success",
        );
      })
      .catch((err) => {
        setDeleteModalOpen(false);
        showNotification(err.message || "Error deleting subject.", "error");
      });
  };

  const handleCancelDelete = () => {
    setDeleteModalOpen(false);
    setSubjectToDelete(null);
    setUnderstood(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAddSubject();
  };

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="subjects-container">
      <NavigationBar />

      <div className="subjects-content">
        {/* Header */}
        <div className="subjects-header">
          <h1 className="subjects-title">My Subjects</h1>
          <p className="subjects-subtitle">
            Manage your courses and subjects for study tracking
          </p>
        </div>

        {/* Add Subject Card */}
        <div className="subjects-card">
          <h2 className="card-title">Add a Subject</h2>
          <div className="card-divider" />

          <div className="add-subject-row">
            <input
              className={`subject-input ${atLimit ? "subject-input-disabled" : ""}`}
              type="text"
              placeholder={
                atLimit
                  ? "Subject limit reached (10/10)"
                  : "Enter subject name (e.g. Calculus, Biology...)"
              }
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={atLimit}
              maxLength={60}
            />
            <button
              className={`add-button ${atLimit ? "add-button-disabled" : ""}`}
              onClick={handleAddSubject}
              disabled={atLimit || !newSubjectName.trim()}
            >
              + Add Subject
            </button>
          </div>

          {/* US17 T5: Limit warning */}
          {atLimit && (
            <p className="limit-warning">
              ⚠️ You have reached the maximum of 10 active subjects. Delete one
              to add a new subject.
            </p>
          )}

          <p className="subject-counter">
            {activeSubjects.length} / {MAX_SUBJECTS} subjects used
          </p>
        </div>

        {/* Subjects List Card */}
        <div className="subjects-card">
          <h2 className="card-title">Your Subjects</h2>
          <div className="card-divider" />

          {loading ? (
            <p className="empty-message">Loading subjects...</p>
          ) : activeSubjects.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📚</div>
              <p className="empty-message">No subjects yet.</p>
              <p className="empty-hint">
                Add your first subject above to get started!
              </p>
            </div>
          ) : (
            <ul className="subjects-list">
              {activeSubjects.map((subject) => (
                <li key={subject.id} className="subject-item">
                  <div className="subject-info">
                    <span className="subject-dot" />
                    <span className="subject-name">{subject.subjectName}</span>
                  </div>

                  {/* Task 2: Delete button */}
                  <button
                    className="delete-button"
                    onClick={() => handleDeleteClick(subject)}
                    title={`Delete ${subject.subjectName}`}
                    aria-label={`Delete ${subject.subjectName}`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6M14 11v6" />
                      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                    </svg>
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Task 3: Confirmation Modal with "I understand" checkbox */}
      {deleteModalOpen && subjectToDelete && (
        <div className="modal-overlay" onClick={handleCancelDelete}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            {/* Close button */}
            <button className="modal-close" onClick={handleCancelDelete}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 5L5 15M5 5l10 10" />
              </svg>
            </button>

            {/* Warning icon */}
            <div className="modal-icon">🗑️</div>

            <h3 className="modal-title">Delete Subject</h3>
            <p className="modal-subject-name">
              "{subjectToDelete.subjectName}"
            </p>

            <p className="modal-body">
              This subject will be removed from your active subjects list and
              will no longer appear in the study timer dropdown.
            </p>
            <p className="modal-body modal-note">
              <strong>Note:</strong> Any study sessions previously recorded
              under this subject will not be affected.
            </p>

            {/* "I understand" checkbox */}
            <label className="understand-label">
              <input
                type="checkbox"
                className="understand-checkbox"
                checked={understood}
                onChange={(e) => setUnderstood(e.target.checked)}
              />
              I understand this action cannot be undone
            </label>

            {/* Modal action buttons */}
            <div className="modal-actions">
              <button className="modal-cancel-btn" onClick={handleCancelDelete}>
                Cancel
              </button>
              <button
                className={`modal-confirm-btn ${!understood ? "modal-confirm-disabled" : ""}`}
                onClick={handleConfirmDelete}
                disabled={!understood}
              >
                Delete Subject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Task 4: Success/Error Notification (Angelina's hook-in point) */}
      {notification && (
        <div
          className={`notification ${
            notification.type === "success"
              ? "notification-success"
              : "notification-error"
          }`}
        >
          <span className="notification-icon">
            {notification.type === "success" ? "✓" : "✕"}
          </span>
          {notification.message}
        </div>
      )}
    </div>
  );
}

export default SubjectsPage;
