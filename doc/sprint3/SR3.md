# Sprint Retrospective Meeting Document
**Project Name:** StudyTrackr | **Version:** 1.0

---

## Meeting Details

| Field | Details |
|-------|---------|
| **Date** | April 6, 2026 |
| **Time** | 6:30 PM |
| **Location** | Discord Call |

---

## Participants

| Name | Attended |
|------|----------|
| Dennis Ali | ✅ Yes |
| Angelina De Santis | ✅ Yes |
| Edward Xu | ✅ Yes |
| Akshansh Verma | ✅ Yes |
| Zenith Saw | ✅ Yes |

---

## Unfinished Tasks

**N/A** — The team successfully managed the workload and delivered all prioritized user stories for this sprint, including the full dashboard, study goals, and the priority session features.

### Reason for Incompletion
**N/A**

---

## Practices to Continue Next Sprint

- **Merging Feature Branches Sooner:** Taking the advice from our last retrospective, merging and testing code as soon as features like the study goals or priority sessions were completed prevented the massive, stressful merge conflicts we experienced in Sprint 1.

- **Writing Standups As We Go:** Updating our Discord standups concurrently with our daily work gave everyone a highly accurate, real-time picture of progress and blockers, rather than rushing to write them at the end of the sprint.

- **Holding Brief Touchpoint Calls/Messages:** We adopted this from our Sprint 2 "Improve" list, and it made a huge difference. Jumping on a quick voice call/messaging helped us immediately align on how the new back-end endpoints for study goals would connect to the front-end dashboard UI, testing and checking different teams' parts as we were building, saving us hours.

- **Delegating Tasks by User Story:** Continuing to assign cohesive user stories to one or two people (e.g., Zenith handling the entire Study Goals UI and logic) kept the codebase clean, allowed for deep focus, and minimized communication overhead.

---

## Practices to Improve/Adopt Next Sprint

- **Testing with Larger Mock Datasets:** While the dashboard and charts look great with a few recent study sessions, we need to start testing our UI with a much larger, extended history of mock data. This will help us ensure the responsive grid scales properly and that the visual indicators don't become cluttered for a long-term user.

- **Standardizing Empty States:** We need to improve how the app looks for a brand new user. When navigating to the dashboard or study goals page for the first time, we should ensure the UI handles these "empty states" gracefully with helpful prompts.

- **Implementing Stricter Code Reviews:** Instead of just approving pull requests to get them merged quickly, taking the time to thoroughly review each other's logic will help catch bugs earlier and ensure the whole team understands how different parts of the system work.

---

## Practices to Stop Next Sprint

- **Adding Unplanned "Nice-to-Have" Features:** While it's easy to add extra animations, tweak minor design elements, or build out small enhancements that weren't in the original plan, doing this mid-sprint takes valuable time away from the core requirements. We need to stop adding unapproved scope to our current sprint and instead put those ideas into the product backlog for future consideration.

---

## Best & Worst Experience This Sprint

### Best Experience
Successfully delivering the main dashboard and seeing all the metrics, charts, and study goals come to life. Seeing the entire application come together as a fully functional tool just as we envisioned at the beginning of the project was incredibly rewarding. Everyone pulled their weight, and our improved habit of merging code early made the final integration the smoothest one yet.

### Worst Experience
The repetitive process of manually entering fake study sessions just to see if the dashboard and progress bars were updating correctly. We didn't have an automated way to generate a large history of mock data, which made testing UI for issues a bit more time consuming. Managing this project workload alongside a very busy part of the semester with our other courses made the middle of the sprint a bit stressful, though the team adapted well and pushed through.
