**Sprint Retrospective Meeting Document**<br>
Project Name: StudyTrackr<br>
Version: 1.0<br>

## Meeting Details<br>
Date: March 8, 2026<br>
Time: 6:30PM  - 7:30PM<br>
Location: Discord Call<br>

## Participants
| Name | Attended |
| ------ | ------ |
| Dennis Ali  | Yes   |
| Angelina De Santis   | Yes|
| Edward Xu| Yes|
| Akshansh Verma| Yes|
| Zenith Saw| Yes |

---
## Unfinished Tasks
1. **User Story 8 - Task 5**
- This task was for creating a new study session object upon clicking the “start session” button on the study timer.
- *New User Story: As a user, when I start the study timer, I want to start a new study session so I can log and view my session later.*

1. **User Story 8 - Task 6**
- This task was for ensuring that selecting the subject in the drop-down menu updates the study session object created.
- *New User Story: As someone who selected the wrong subject when I started my study session, I want to easily select the correct subject so that my study session is accurate.*

### Reason for Incompletion
User Story 8 turned out to be larger and more complex than we initially estimated, since it involves complex backend behaviour to create and initialize the study session object. During this sprint, we prioritized delivering a functional study timer on the frontend since it represents the core user-facing feature for this story. To avoid rushing the implementation, which could result in bugs from incomplete testing, we decided to move these tasks to the next sprint. Since the timer is already implemented, the next sprint can focus more on the backend session creation and updates.

---
## Practices to Continue Next Sprint
1. **Productive Standups**<br>
Our standups were usually really long and productive, which made it really easy to assess where everyone was at, demonstrate our features to others, debug our code, and merge branches on GitHub safely.

1. **Completing Tasks Before Deadlines**<br>
In this sprint, all team members finished their tasks before the sprint deadline. This gave us breathing room for merging our code, completing the remaining sprint documents, and filming our demo video.

1. **Conducting Necessary Research Before Starting New Work**<br>
Team members showed initiative by researching unfamiliar technologies before starting tasks that they haven’t done before. This allowed everyone to work independently and continuing this habit will help us handle more complex features planned for the next sprint.

1. **Maintaining High Quality Standards**<br>
The team produced high-quality work in both the frontend and backend. The UI was a particular highlight this sprint, since it was polished and visually appealing. Keeping up this level of quality next sprint will make it much easier to extend existing features and build new ones without having to fix earlier implementations. 

---

## Practices to Improve/Adopt Next Sprint
1. **Expand the Sprint Backlog Dynamically**<br>
During this sprint, some team members finished their assigned tasks earlier than others, while some were blocked waiting for another task to be completed. To improve productivity and reduce idle time, we should dynamically expand the sprint backlog when team members are available. This allows team members who finish early or who are temporarily blocked to pick up additional user stories. As a result, the team can complete more work overall rather than adhering rigidly to the initial sprint plan. 

1. **Delegation of Tasks**<br>
Some tasks in this sprint were not grouped or delegated in a way that reflected their natural relationships to each other. For example, splitting the login UI and register UI between two different people made the work more fragmented and harder to coordinate, since these screens are very similar. Similarly, assigning the registration backend and login backend to different teammates introduced avoidable confusion. In future sprints, we should group related tasks and assign them to the same person when possible. If this results in an uneven workload distribution, we can introduce additional user stories to balance out the sprint.

1. **Communication Between Standups**<br>
Our standups were effective at keeping everyone aligned, however communication between standups was sometimes limited. This occasionally led to small misunderstandings or duplicated work. Next sprint, we should aim to communicate more between sprints to help keep everyone on the same page and reduce the chance of surprises.

---

## Practices to Stop Next Sprint
1. **Pushing Mixed Frontend and Backend Changes in the Same Branch**<br>
During this sprint, some merge conflicts occurred because branches contained changes to both the frontend and backend. This sometimes made it harder to review, test, and integrate code. To reduce merge complexity, team members should avoid combining frontend and backend modifications in a single branch. Instead, separate branches should be created when possible so that changes remain isolated, easier to review, and simpler to merge.

--- 

## Best & Worst Experience This Sprint
#### Best Experience:
The best experience during this sprint was the fact that everyone did their fair share of the work, completed their tasks on time, and completed it with good quality. This made the sprint way less stressful, because we had time to debug, merge our code, and complete the other documents for sprint 1. 

#### Worst Experience:
The worst experience of sprint 1 was our ineffective delegation of tasks. When we did our sprint 1 planning meeting, we didn’t account for relationships between tasks that would make it easier for one person to just do both of them, rather than have two people do them. This resulted in duplicate work, complicated merges from two different implementations, and changing task assignments on the fly. 
