# Project Name: So Menga

**Implemented solution.**  
Immersive storytelling experience that connects dialect expressions to real people, places, and cultural memories.

---

## Violations

### Prototype #1

- H3 – User control and freedom - (E1, E2)  
  **Where:** Notebook/Quaderno – Content View/Edit Screen  
  **What:** There is no explicit button or function to save the content entered in the "notebook."  
  **Why:** The lack of a clear save command forces the user to wonder if saving is automatic. Otherwise, they risk losing their work, violating the sense of control and freedom (H3).  
  **Severity:** 3  

- H3 – User control and freedom - (E1)  
  **Where:** Notebook Screen / Global Navigation  
  **What:** The "Back" arrow in the Notebook always redirects the user to the Home screen, regardless of the previous context. For example, if a user opens the notebook while watching a video lesson to take notes, pressing "Back" sends them to Home instead of returning to the video, causing them to lose their progress.  
  **Why:** By forcing a reset to the Home screen, the system strips the user of control over their navigation path and interrupts their current task , discouraging the use of the notebook as a supporting tool.  
  **Severity:** 3  


- H3 – User control and freedom – (E1)  
  **Where:** Challenge/Quiz – First Question Screen  
  **What:** Once the first question is displayed, there is no explicit option to "Surrender," "Cancel," or "Exit" the challenge. The user feels forced to proceed with the questions.  
  **Why:** Users often choose system functions by mistake or may decide to stop a task midway. They need a clearly marked "emergency exit" to leave the unwanted state (the quiz) without having to go through the extended dialogue or complete the challenge.  
  **Severity:** 3  

- H1 - Visibility of system status / H9 – Help user recognize, diagnose, and recover from errors (E1/E2)  
  **Where:** Challenge/Quiz – Question Screen  
  **What:** When the user selects an incorrect option during the quiz, the system provides no visual or audio feedback; nothing happens on the screen.  
  **Why:** Without feedback, the user cannot distinguish between a wrong answer, a missed tap, or a frozen application. This prevents the user from recognizing the error and trying again.  
  **Severity:** 3  

- H7 – Flexibility and efficiency of use (E1)  
  **Where:** Challenge Screen (List of Levels)  
  **What:** The list of monuments/challenges features an alphabetical index bar (A-Z) on the right side for sorting/navigation.  
  **Why:** In a location-based experience (AR city tour), sorting points of interest alphabetically is inefficient. Users typically need to find monuments based on "Proximity" (what is near me?) or "Difficulty." An alphabetical sort forces the user to know the exact name of the building to find it, rather than discovering what is geographically relevant.  

- H3 User Control and Freedom – (E2)  
  **Where:** Challenge answer submission.  
  **What:** Once an answer is tapped, it is submitted immediately without any way to undo or change the selection.  
  **Why:** Users cannot correct accidental taps or change their mind, forcing them to fail the challenge unintentionally.  
  **Severity:** 2  

- H9 Help User Recognize, Diagnose, and Recover from Error – (E2)  
  **Where:** Challenge Screen, locked items.  
  **What:** Tapping locked challenges triggers no response or explanation popup.  
  **Why:** Users are not informed why the item is locked or what steps are required to unlock it.  
  **Severity:** 2  

- H4 Consistency and Standards – (E2)  
  **Where:** Challenge page.  
  **What:** The Notebook feature is inaccessible during a challenge, unlike in the rest of the app.  
  **Why:** Inconsistency in feature availability confuses users who rely on the notebook across the application.  
  **Severity:** 1  

- H8 Aesthetic and Minimalist Design – (E2)  
  **Where:** Map and Challenge screens.  
  **What:** Text labels overlap with icons, and spacing is inconsistent.  
  **Why:** Excessive elements reduce clarity and create a fragmented user experience, which leads the user to have to navigate the application in order to understand what they want.  
  **Severity:** 2  

- H3 – User control and freedom - (E1)  
  **Where:** Map/AR View → Building History Detail Screen  
  **What:** After tapping on a building to understand its history, the detail screen opens without a "Close" button, "X" icon, or "Back" arrow.  
  **Why:** The user is effectively trapped in the detail view with no clear way to return to the map or the previous context. This prevents the user from leaving an unwanted state.  
  **Severity:** 3  

- H2 - Match between system and the real world - (E1)  
  **Where:** Home Page / Main AR Interface.  
  **What:** The homepage is intended to function as a live AR camera view to explore the city, but the interface looks static and lacks typical camera UI affordances (like a viewfinder frame, shutter button, or camera icons). I could not understand this interaction mode without verbal explanation.  
  **Why:** The system fails to "speak the users' language" by not using familiar metaphors. Users intuitively recognize a camera interface through specific visual conventions.  
  **Severity:** 3  

- H2 Match Between the System and the Real World - (E1, E2)  
  **Where:** Bottom right buttons on the main screen.  
  **What:** The icon used for the label does not match the standard convention for this action, it is unclear and does not make the users sure about the meaning of the button.  
  **Why:** It uses a misleading icon rather than a familiar one, this forces the users to guess the functionality of the button.  
  **Severity:** 1  


- H3 – User control and freedom (Primary) & H7 – Flexibility and efficiency of use (Secondary) - (E1)  
  **Where:** Monument Explanation / Video Lesson Screen  
  **What:** The video explanation lacks standard playback controls (timeline scrubbing, fast-forward) and a "Skip" button. The user is forced to watch the entire clip from start to finish, even if they have already viewed it in a previous session.  
  **Why:** The lack of media controls prevents the user from managing the pace of the interaction or exiting an unwanted state (H3). Furthermore, the system fails to accommodate experienced users (those who have already learned the lesson) by not providing a method to bypass known content, making the system inefficient to use repeatedly (H7).  
  **Severity:** 3  

- H8 – Aesthetic and minimalist design – (E1)  
  **Where:** Video Lesson / Monument Description Popup  
  **What:** The video content opens inside a small popup window overlaying the current screen, rather than opening in a dedicated page or full-screen mode.  
  **Why:** The small size of the popup makes it difficult to view the details of the video lesson, reducing the "signal-to-noise" ratio.  
  **Severity:** 2  


- H3 – User control and freedom & H7 – Flexibility and efficiency of use – (E1)  
  **Where:** Global Navigation / Most Internal Screens  
  **What:** Most screens in the application lack a direct "Home" button. To return to the main menu, the user is forced to tap the "Back" arrow multiple times, retracing their steps one by one.  
  **Why:** Users need a clearly marked "emergency exit" to leave the current state and return to the starting point without having to go through an extended dialogue or multiple navigation steps. The absence of a "Home" button restricts the user's freedom and significantly slows down the interaction, failing to provide an efficient accelerator for navigation.  
  **Severity:** 3  

- H1 - Visibility of system status – (E1)  
  **Where:** General Navigation / Main Menu  
  **What:** The application lacks a dedicated "User Profile," "Dashboard," or "My Progress" section. There is no way for the user to view a summary of completed challenges, badges earned, or the history of cities visited.  
  **Why:** Users need continuous feedback on their status to stay engaged and understand their progress within the gamified experience  
  **Severity:** 3  

- H7 – Flexibility and efficiency of use – (E1)  
  **Where:** General Application Concept / Access Mode  
  **What:** The application enforces strict location dependency, requiring the user to be physically present in the specific city to access educational content and learn the dialect. There is no "remote mode" or "off-site" option to access the lessons.  
  **Why:** The system lacks flexibility to accommodate different user contexts. By tying the content exclusively to physical coordinates, the app becomes useless for users who cannot travel due to distance, mobility issues, or financial constraints. A flexible system should allow users to consume educational content regardless of their physical location (for example , via a "virtual tour" mode).  
  **Severity:** 4  

- H7 Flexibility and Efficiency of Use – (E2)  
  **Where:** Navigation flow, clicking on the button challenges after the end of the lesson.  
  **What:** There are no shortcuts or swipe gestures to jump between challenges within the same section.  
  **Why:** Experienced users are slowed down unnecessarily, they have to complete all the challenges related to one place and not choose the ones in which they are interested in.  
  **Severity:** 1  

- H2 – Match between system and the real world – (E1)  
  **Where:** Upload Section / "Add Your Story" Screen  
  **What:** The input field is labeled simply as "NAME." It is unclear whether the system is asking for the user's name, the title of the story being uploaded, or the name of the specific location on the map.  
  **Why:** The system fails to speak the user's language clearly. By using a generic term ("Name") instead of a specific label (for example "Story Title" or "Author Name"), the system creates ambiguity.  
  **Severity:** 2  

- H6 – Recognition rather than recall – (E1)  
  **Where:** Upload Section / Map Area  
  **What:** The glass icon placed on the map is confusing. Its function is not immediately intuitive: the user cannot tell if it triggers a "Search" bar to find a location or if it acts as a "Zoom In" tool.  
  **Why:** The interface lacks clear affordance. Users should be able to recognize the function of a button by looking at it without having to experiment or recall non-standard interactions.  
  **Severity:** 2  

- H4 – Consistency and standards – (E1)  
  **Where:** Upload Section / File Input Area  
  **What:** The application implements a "Drag and Drop" mechanism for file uploading on a smartphone interface as the primary input method.  
  **Why:** This interaction pattern fundamentally violates mobile platform standards and renders the feature unusable for most users. "Drag and Drop" is a desktop-centric interaction. On smartphones, users typically cannot drag files from other apps easily. Since this prevents the user from completing the core task of uploading a story, it is a critical failure that must be fixed before release.  
  **Severity:** 4  

- H3 User Control and Freedom – (E2)  
  **Where:** “Add your story” section.  
  **What:** Users cannot manage their stories when they are uploaded (edit or delete).  
  **Why:** The inability to correct or remove unwanted content make the users unsure about what they have done and reduces the trust in the system.  
  **Severity:** 3  

- H5- Error Prevention- (E1, E2)  
  **Where:** Upload section / File Input Area  
  **What:** There is no input validation or constraint on the file upload function. The system allows the user to select and upload any file type (for example documents, unknown formats) instead of restricting the selection to supported media formats (for example MP3 only).  
  **Why:** By failing to filter file types in the selection dialog, the system allows the user to commit an error that will likely cause the upload to fail or the application to crash later.  
  **Severity:** 4  

- H1 – Visibility of system status & H4 – Consistency and standards – (E1, E2)  
  **Where:** Upload Section / "Save" Action  
  **What:** Upon clicking "Save and Share Story," it is unclear where the content is stored (as there is no visible gallery or profile) and who the audience for the "Share" action is (public, friends, or developers).  
  **Why:** The system fails to provide visibility regarding the outcome of the user's action. Users need to know the destination of their data. Using the term "Share" without defining the audience (for example "Share with Community") creates uncertainty about privacy.  
  **Severity:** 4  

- H1 Visibility of the System Status- (E2)  
  **Where:** “Add your story” section (upload).  
  **What:** There is not a confirmation message after uploading a file, whether for success of failure.  
  **Why:** Users cannot distinguish between a successful upload or a system failure.  
  **Severity:** 4  

- H1 Visibility of the System Status - (E2)  
  **Where:** “Add your story” section (submission).  
  **What:** After clicking “Save and Share”, the app gives no feedback, the interface remains static without any changes.  
  **Why:** Users cannot know if the content was actually saved and shared, potentially leading to multiple submissions.  
  **Severity:** 4  

---

### Prototype #2

**Listening page**

- H6 Recognition rather than recall – (E3)  
  **Where:** story/cooking recipe listening page  
  **What:** The story is available only in audio version, without a text version.  
  **Why:** It is easier for users to follow the story if they can read a transcript while listening to the story. Moreover, it would make the app more inclusive towards people with hearing defects.  
  **Severity:** 2  

**Dictionary**

- H7 Flexibility and efficiency of use – (E3)  
  **Where:** Dictionary section  
  **What:** The dictionary lacks a search bar or a filtering mechanism  
  **Why:** Users are forced to scroll manually the list of words. If the list is long, this action can be very time-consuming.  
  **Severity:** 3  

**Quiz page**

- H4 Consistency and standards - (E3, E4)  
  **Where:** Region Quiz page and Food quiz page.  
  **What:** The title "Quiz Time" is enclosed in a rectangular border, visually identical to a clickable button, but it is actually static text.  
  **Why:** The design creates a false affordance by violating UI standards. Users are conditioned to interpret boxed text as button.  
  **Severity:** 2  

- H1 Visibility of system status – (E3)  
  **Where:** “Test your skills” page  
  **What:** There is a timer, but it is not clear what happens when it ends.  
  **Why:** The system does not say what happens when the timer expires, so users may wonder if their answer was auto-submitted or if it was counted as an error.  
  **Severity:** 3  

- H3 User control and freedom – (E3, E4)  
  **Where:** Quiz completion pop-up.  
  **What:** The "Exit" button forces a redirection to the homepage, requiring the user to repeat the entire navigation path to retry the quiz. There is no "Retry" or "Back to Region" button  
  **Why:** The system restricts user freedom by enforcing a single, inefficient navigation path. It fails to support a quick "redo" of the task.  
  **Severity:** 3  

- H4 Consistency and standards – (E3, E4)  
  **Where:** Food quiz page.  
  **What:** The "Food" quiz includes a countdown timer ("60s"), whereas the previously navigated "History" quiz had no time constraints.  
  **Why:** The application lacks internal consistency across similar tasks. Users expect identical activities to function under the same rules.  
  **Severity:** 2  

- H4 Consistency and standards – (E3)  
  **Where:** “Test your skills” page  
  **What:** The questions in the Food section are written in a different language from the ones in the History section.  
  **Why:** The interface should keep a linguistic consistency. Changing languages can confuse users.  
  **Severity:** 2  

- H1 Visibility of system status – (E3)  
  **Where:** Food section, History section - quiz  
  **What:** After finishing the quiz, there is no screen summarizing the score.  
  **Why:** Users complete a task without receiving feedback on the outcome. It’s important to always inform users about the result of their actions.  
  **Severity:** 2  

- H5 Error prevention – (E3, E4)  
  **Where:** “Test your skills” page  
  **What:** The system does not provide a message if users try to return to the Home page during the quiz.  
  **Why:** Users may return to the homepage by mistake, so the system should provide a way to resume the quiz or a confirmation message before exiting.  
  **Severity:** 3  

- H5 Error prevention – (E4)  
  **Where:** Region Quiz page and Food quiz page.  
  **What:** Selecting an answer triggers an immediate submission without a "Confirm" or "Check" button.  
  **Why:** The immediate submission design fails to prevent accidental clicks.  
  **Severity:** 3  

- H1 Visibility of system status – (E4)  
  **Where:** Region Quiz page and Food quiz page, after submitting the first answer.  
  **What:** The quiz ends immediately after the first question, contradicting the progress indicator which clearly displays "1/3".  
  **Why:** The system status indicator is inaccurate and misleading. It sets an expectation of a three-step process leaving the user confused about whether the task was successfully completed  
  **Severity:** 3  

- H1 Visibility of system status – (E4)  
  **Where:** Region Quiz page and Food quiz page, "Hint" button after first use.  
  **What:** After clicking the "Hint" button, the visual appearance of the button remains unchanged but it becomes unresponsive to subsequent clicks..  
  **Why:** The system fails to communicate the change in status. This lack of feedback misleads users into believing the feature is still available.  
  **Severity:** 1  

- H4 Consistency and standards – (E4)  
  **Where:** Quiz page, "Hint" pop-up.  
  **What:** The "X" button to close the hint is placed in an unconventional position inside the bubble, rather than in the standard top-right corner.  
  **Why:** The design fails to follow platform conventions for closing dialogs.  
  **Severity:** 1  

- H2 Match between system and the real world – (E49)  
  **Where:** Food page, interactive map.  
  **What:** The text explicitly instructs users to "Choose your region," yet the map displays no regional boundaries or clickable territories, only scattered food icons.  
  **Why:** The system creates a mismatch between the instruction and the visual representation.  
  **Severity:** 3  

- H4 Consistency and standards  
  **Where:** Food page, map labels.  
  **What:** The labeling format is inconsistent across the map. For example, the label for Piedmont displays "Region + Dish Name" while other labels only show the region name.  
  **Why:** The interface fails to maintain a consistent standard for displaying information.  
  **Severity:** 1  

**Upload**

- H5 Error prevention – (E3)  
  **Where:** Upload Story - Upload file  
  **What:** The system allows users to upload files, however does not perform any verification on the type of file inserted.  
  **Why:** The system should prevent users from uploading invalid files, immediately informing them of the error.  
  **Severity:** 3  

- H3 User control and freedom – (E3, E4)  
  **Where:** Upload Story - audio recording  
  **What:** Once users record or upload the audio file, there is no option to delete it. Additionally, it is unclear whether the system supports single or multiple file uploads.  
  **Why:** Users could make mistakes and want to change the file with a correct version, but at the moment they are forced to restart the whole process in order to do that.  
  **Severity:** 3  

- H6 Recognition rather than recall – (E3)  
  **Where:** Upload Story  
  **What:** The system allows users to upload a file, however it does not provide any information on what they should upload.  
  **Why:** Users are left wondering what they should do on that page, while a brief explanation of the purpose of that page would help them in the process.  
  **Severity:** 2  

- H5 Error prevention – (E3, E4)  
  **Where:** Upload Story page.  
  **What:** Clicking the "Home" icon while filling out the form discards all entered data immediately, without asking for confirmation.  
  **Why:** The system fails to prevent accidental data loss. It allows a destructive action without a confirmation dialog, failing to warn the user that their effort will be permanently lost.  
  **Severity:** 3  

- H9 Help users recognize, diagnose, and recover from errors – (E3)  
  **Where:** Upload Story  
  **What:** When the “There is something missing” popup appears, it does not highlight the specific missing field.  
  **Why:** Due to the error message being too generic, users are forced to check the form again in order to find the missing field.  
  **Severity:** 3  

- H4 Consistency and standards – (E3)  
  **Where:** Upload Story  
  **What:** The application allows users to upload their own stories, but that is not possible for personal cooking recipes.  
  **Why:** Users could expect to be able to upload their cooking recipes as they do with their personal stories.  
  **Severity:** 3  

- H3 User control and freedom – (E4)  
  **Where:** Upload Story page.  
  **What:** Clicking the "+" button adds a new question but provides no way to navigate back to review or edit the previously inserted question.  
  **Why:** The system forces a rigid, one-way workflow that restricts user control. It fails to support navigation between steps preventing users from reviewing their work or correcting mistakes in prior entries.  
  **Severity:** 3  

- H9 Help users recognize, diagnose, and recover from errors – (E4)  
  **Where:** Upload Story page.  
  **What:** If the user fills in all text fields but leaves the "Allow community" checkbox unchecked, the system displays a generic "missing information" error instead of explicitly stating that the terms must be accepted.  
  **Why:** The error message fails to precisely indicate the problem. By grouping the missing checkbox with generic missing fields, the system does not help the user diagnose the specific issues.  
  **Severity:** 2  

- H3 User control and freedom – (E4)  
  **Where:** Upload Story page.  
  **What:** After recording a voice message, there are no visible controls to delete, re-record, or preview the audio clip.  
  **Why:** The system fails to provide "undo" or "redo" capabilities for the recording task. Users are locked into their first attempt without the freedom to discard an unsatisfactory recording, forcing them to accept errors or refresh the page to try again.  
  **Severity:** 4  

- H2 Match between system and the real world – (E4)  
  **Where:** Homepage.  
  **What:** The labels "HISTORY" and "FOOD" are ambiguous. They describe topics but fail to communicate that clicking them initiates a dialect learning session or an exercise.  
  **Why:** The labels describe static topics rather than actions, failing to match the user's mental model for a learning task. This ambiguity hides the core functionality  
  **Severity:** 3  

- H2 Match between system and the real world – (E4)  
  **Where:** Region selection page, map interaction.  
  **What:** When the user selects the region of Umbria (visually highlighted on the map), the system displays the text "You choose Lazio".  
  **Why:** The system contradicts real-world geography, breaking the mapping between the visual map and the correct region name  
  **Severity:** 4  

- H1 Visibility of system status – (E4)  
  **Where:** Region selection page, map interaction.  
  **What:** Clicking on any region other than Umbria results in absolutely no system response. There is no error message, no "coming soon" pop-up, no any visual feedback indicating interaction.  
  **Why:** The system not provide any feedback on user interaction, so user cannot know if there is a lag, a broken system…  
  **Severity:** 3  

---

## Prototype Selection

### The Choice

After conducting the heuristic evaluation of both prototypes and analyzing all identified violations, Prototype #2 was selected as the foundation for the medium-fidelity and high-fidelity redesign. This decision is based on clear differences in severity, conceptual risk, and recoverability between the two prototypes.

Prototype #1 presents an appealing idea based on location-aware storytelling and augmented reality, but its core interaction model relies on the user being physically present in a specific city to access lessons and learn the dialect. This strict location dependency emerged as one of the most critical violations (Severity 4). The absence of any “remote mode” or “off-site access” severely limits the app’s usability, accessibility, and longevity. An application that requires users to travel to particular physical places inevitably restricts the potential user base to:

- people who live in, or can easily reach, those locations,  
- users who happen to be traveling at the right moment,  
- short time windows in which the experience is feasible.

Similar location-dependent applications (for example Pokémon Go) have shown that engagement tends to drop significantly once novelty fades, especially when the experience becomes difficult to access, inconsistent across locations, or dependent on real-world mobility. This conceptual limitation is structural, not superficial: fixing it in a high-fidelity redesign would require redefining the core purpose of the prototype, not simply adjusting screens or interactions.

Beyond this major issue, Prototype #1 also presents multiple Severity-4 violations in essential user flows — particularly in the story uploading feature. These include:

- lack of feedback after pressing “Save and Share story”,  
- absence of validation on uploaded files,  
- unclear visibility of where stories are saved or who can see them,    
- limited control over personal submissions (no edit/delete),  
- no confirmation after critical actions.

Since user-generated stories are a central element of the application’s narrative experience, these issues significantly undermine the reliability, safety, and clarity of a core feature. Additionally, broad structural problems, such as missing playback controls in lessons (Severity 3), insufficient navigation (no direct access to Home), and missing exit controls in challenges, make the prototype harder to correct without redesigning fundamental interaction flows.

In contrast, Prototype #2 shows fewer high-severity violations, and those identified are localized rather than structural. Issues such as:

- inconsistent feedback in quizzes,  
- unclear region selection on the map,  
- missing validations in the upload flow,  
- lack of search tools in the dictionary,  
- absence of confirmation messages or consistent navigation patterns,  
- limited control over voice recordings,

are all significant but solvable through interface refinement, content restructuring, and the introduction of standard interaction patterns. Importantly, Prototype #2 does not rely on restrictive contextual requirements, making it more flexible, scalable, and inclusive. Its learning model structured around listening, quizzes, dictionary access, and story/recipe sharing is more stable conceptually and can be safely improved without altering its core identity.

From a design and development perspective, Prototype #2 offers a much clearer path to:

- addressing all Severity 3–4 violations,  
- achieving a coherent, accessible, and robust high-fidelity version,  
- demonstrating effective application of usability principles within the constraints of the assignment.

For these reasons, Prototype #2 was selected as the foundation for the medium-fidelity redesign and as the most appropriate base for the high-fidelity prototype plan.

---

## Selected Medium-Fidelity Screens (Prototype)

For the medium-fidelity prototype, the **Upload Story** page and the **Quiz / Test Your Skills** page from Prototype #2 were selected. These two screens contain the highest number of Severity 3–4 violations and represent the most critical user interactions in the application.

### Upload Story page

![Upload Page](images/upload.png)

This screen is central to the app’s narrative-based learning approach, because it is where users can upload their own dialect stories (and possibly cooking recipes) and create quizzes based on them. During the heuristic evaluation, this page concentrated several Severity 3–4 problems: missing file-type validation (H5), lack of controls to delete or replace uploaded/recorded audio (H3), risk of accidental data loss when tapping the Home icon (H5), generic error feedback when required fields are missing (H9), inconsistent treatment of personal stories vs. cooking recipes (H4), and no way to navigate back and edit previously added quiz questions (H3).

In the medium-fidelity prototype (designed in Figma), all these Severity 3–4 violations are explicitly addressed: file uploads are validated and restricted to supported formats, users can delete or replace audio files, leaving the page while the form contains data always requires confirmation, the “Allow community” checkbox is explained clearly, personal stories and recipes are handled through a consistent upload flow, and quiz questions can be reviewed and edited. In addition, the publish button is disabled until all required fields are complete and the expected file formats are made explicit, so that the overall upload process becomes safer, clearer, and easier to control.

### Quiz / Test Your Skills page

![Upload Page](images/quiz.png)

Quizzes play a key role in assessing learning outcomes and keeping users engaged, so problems on this screen have a direct impact on the perceived quality of the app. The heuristic evaluation revealed multiple Severity 3 violations along this flow: an unclear timer that does not say what happens when time runs out (H1), the absence of an exit confirmation when returning to the Home page during a quiz (H5), the “Exit” button that always sends users back to the homepage without offering a quick way to retry the quiz (H3), immediate answer submission without a “Next” or “Confirm” step (H5), and quizzes that stop after the first question even if the progress indicator shows “1/3” (H1). 

In the medium-fidelity prototype, all these issues are explicitly fixed: the confusing timer is removed, exiting an ongoing quiz always triggers a confirmation pop-up, the completion screen offers clear options to retry the same quiz or go back to the selected region, answers are confirmed via a dedicated “Next” button, the quiz always presents all planned questions in line with the progress indicator, and the map is redesigned with clear regional borders to match the “choose your region” instruction.

### Why these two screens

Both screens are central to the app’s learning model: one supports content creation, the other knowledge assessment. They are highly interaction-intensive and currently affected by several critical usability problems. Improving them offers the greatest potential impact on overall usability and provides meaningful evidence of design improvement in the medium-fidelity prototype.

The medium-fidelity prototype was implemented using **Figma**, and the final interactive screens can be accessed through the following link:  
`https://www.figma.com/site/6CD5BTiQWlMMpw4sxGSJRC/Untitled?node-id=0-1&t=o9uCXeeeQZafpQ5q-1`


---

## Hi-fi Plan for Prototype #2

This section first reports the high-fidelity changes planned for the most severe heuristic violations (mainly those with Severity 3–4) with focus on the two selected screens (Upload Story and Quiz / Test Your Skills). After listing these solutions, it also presents a small set of additional design improvements proposed by our team, which are not tied to a single violation but are meant to generally improve the usability, navigation, and visual consistency of the app.

## Dictionary

- **H7 – Flexibility and efficiency of use (E3)**  
  **Where:** Dictionary section  
  **What:** The dictionary lacks a search bar or any filtering mechanism.  
  **Why:** Users are forced to scroll manually through the list of words. If the list is long, this action can be very time-consuming.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Add a search bar at the top of the page with a placeholder such as “Search a word or expression…”, doing so the user can filter the list of words in real time.
---

## Quiz page

- **H1 – Visibility of system status (E3)**  
  **Where:** “Test your skills” page  
  **What:** There is a timer, but it is not clear what happens when it ends.  
  **Why:** The system does not say what happens when the timer expires, so users may wonder if their answer was auto-submitted or if it was counted as an error.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Remove the timer, so that users can complete the quiz at their own pace without time pressure, however the presence of the timer in the current prototype is a leftover from an earlier version and was kept by mistake.

- **H3 – User control and freedom (E3, E4)**  
  **Where:** Quiz completion pop-up  
  **What:** The “Exit” button forces a redirection to the homepage, requiring the user to repeat the entire navigation path to retry the quiz. There is no “Retry” or “Back to Region” button.  
  **Why:** The system restricts user freedom by enforcing a single, inefficient navigation path. It fails to support a quick “redo” of the task.  
  **Severity:** 3  

  **Hi-fi solution:**
  - After the quiz ends, show a completion screen with two options:
    - review the correct answers and the user’s mistakes, with the possibility to immediately retry the same quiz.
    - go back to the selected region to choose another quiz.

- **H1 – Visibility of system status (E3)**  
  **Where:** Food section, History section – quiz  
  **What:** After finishing the quiz, there is no screen summarizing the score.  
  **Why:** Users complete a task without receiving feedback on the outcome. It is important to always inform users about the result of their actions.  
  **Severity:** 2  

  **Hi-fi solution:**
  - Add a result screen that shows the total score at the end of the quiz, with the option to review the answers the user submitted.

- **H5 – Error prevention (E3, E4)**  
  **Where:** “Test your skills” page  
  **What:** The system does not provide a message if users try to return to the Home page during the quiz.  
  **Why:** Users may return to the homepage by mistake, so the system should provide a way to confirm this action before losing their progress.  
  **Severity:** 3  

  **Hi-fi solution:**
  - When the user tries to go back to the Home page during a quiz, show a pop-up asking if they are sure they want to stop the quiz and clearly warning that their progress will be lost.

- **H5 – Error prevention (E4)**  
  **Where:** Region Quiz page and Food quiz page  
  **What:** Selecting an answer triggers an immediate submission without a “Confirm” or “Check” button.  
  **Why:** The immediate submission design fails to prevent accidental clicks.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Add a “Next” button so that the user can move to the next question only when they are sure about their choice.

- **H1 – Visibility of system status (E4)**  
  **Where:** Region Quiz page and Food quiz page, after submitting the first answer  
  **What:** The quiz ends immediately after the first question, contradicting the progress indicator, which clearly displays “1/3”.  
  **Why:** The system status indicator is inaccurate and misleading. It sets an expectation of a three-step process, leaving the user confused about whether the task was successfully completed.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Ensure that the quiz continues until all the planned questions have been presented, so that the number of questions matches the progress indicator.

- **H2 – Match between system and the real world (E4)**  
  **Where:** Food page, interactive map  
  **What:** The text explicitly instructs users to “Choose your region”, yet the map displays no regional boundaries or clickable territories, only scattered food icons.  
  **Why:** The system creates a mismatch between the instruction and the visual representation.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Clearly delineate each region on the map so that territorial boundaries are visible and the user’s choice of region is explicit.

---

## Upload

- **H5 – Error prevention (E3)**  
  **Where:** Upload Story – upload file  
  **What:** The system allows users to upload files, however it does not perform any verification on the type of file.  
  **Why:** The system should prevent users from uploading invalid files, immediately informing them of the error.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Validate the file type before upload and accept only supported formats; show an error message if the selected file is not valid.

- **H3 – User control and freedom (E3, E4)**  
  **Where:** Upload Story – audio recording  
  **What:** Once users record or upload the audio file, there is no option to delete it. Additionally, it is unclear whether the system supports single or multiple file uploads.  
  **Why:** Users could make mistakes and want to change the file with a correct version, but at the moment they are forced to restart the whole process to do that.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Allow users to delete the uploaded file via a clear “Delete” action next to the audio item.

- **H6 – Recognition rather than recall (E3)**  
  **Where:** Upload Story  
  **What:** The system allows users to upload a file, however it does not provide any information on what they should upload.  
  **Why:** Users are left wondering what they should do on the page, while a brief explanation of the purpose would help them in the process.  
  **Severity:** 2  

  **Hi-fi solution:**
  - Make the expected file type explicit "Accepted Format: MP3, MP4" and configure the system to accept audio files only.

- **H5 – Error prevention (E3, E4)**  
  **Where:** Upload Story page  
  **What:** Clicking the “Home” icon while filling out the form discards all entered data immediately, without asking for confirmation.  
  **Why:** The system fails to prevent accidental data loss. It allows a destructive action without a confirmation dialog, failing to warn the user that their work will be lost.  
  **Severity:** 3  

  **Hi-fi solution:**
  - When the user taps the Home icon while the form contains data, show a confirmation dialog asking if they really want to leave the upload page and informing them that progress will be lost.

- **H9 – Help users recognize, diagnose, and recover from errors (E3)**  
  **Where:** Upload Story  
  **What:** When the “There is something missing” popup appears, it does not highlight the specific missing field.  
  **Why:** Because the error message is too generic, users are forced to re-check the entire form to find the missing field.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Disable the publish button until all required fields are completed, so that users cannot submit an incomplete form and do not receive a generic error.

- **H4 – Consistency and standards (E3)**  
  **Where:** Upload Story  
  **What:** The application allows users to upload their own stories, but that is not possible for personal cooking recipes.  
  **Why:** Users might expect to be able to upload their cooking recipes in the same way as personal stories.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Handle personal stories and cooking recipes in the same way, allowing users to upload both types of content through a consistent flow.

- **H3 – User control and freedom (E4)**  
  **Where:** Upload Story page  
  **What:** Clicking the “+” button adds a new question but provides no way to navigate back to review or edit previously inserted questions.  
  **Why:** The system forces a rigid, one-way workflow that restricts user control. It does not allow users to review or correct earlier entries.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Allow users to go back to the questions section and manage previously created questions.

- **H9 – Help users recognize, diagnose, and recover from errors (E4)**  
  **Where:** Upload Story page  
  **What:** If the user fills in all text fields but leaves the “Allow community” checkbox unchecked, the system displays a generic “missing information” error instead of explicitly stating that the terms must be accepted.  
  **Why:** The error message does not precisely indicate the problem. By treating the checkbox like any other missing field, the system does not help the user understand the specific issue.  
  **Severity:** 2  

  **Hi-fi solution:**
  - Provide a more precise explanation about the “Allow community” checkbox, stating clearly that it must be selected in order to publish the story.

- **H3 – User control and freedom (E4)**  
  **Where:** Upload Story page  
  **What:** After recording a voice message, there are no visible controls to delete, re-record, or preview the audio clip.  
  **Why:** The system does not provide “undo” or “redo” capabilities for the recording task. Users are locked into their first attempt and may have to refresh the page to try again.  
  **Severity:** 4  

  **Hi-fi solution:**
  - Remove in-app audio recording and allow users to upload pre-recorded audio files instead. This simplifies the flow and gives users more flexibility, while eliminating ambiguities related to recording controls.
---
## HomePage
- **H2 – Match between system and the real world (E4)**  
  **Where:** Homepage  
  **What:** The labels “HISTORY” and “FOOD” are ambiguous. They describe topics but do not clearly communicate that clicking them starts a dialect learning session or an exercise.  
  **Why:** The labels describe static topics rather than actions, which does not match the user’s mental model for a learning task and hides the core functionality.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Expand the text of the “HISTORY” and “FOOD” labels to make their function clearer (for example, by indicating that they lead to lessons and quizzes).

---
## Region selection page

- **H2 – Match between system and the real world (E4)**  
  **Where:** Region selection page, map interaction  
  **What:** When the user selects the region of Umbria (visually highlighted on the map), the system displays the text “You choose Lazio”.  
  **Why:** The system contradicts real-world geography, breaking the mapping between the visual region and its correct name.  
  **Severity:** 4  

  **Hi-fi solution:**
  - Ensure that the selected region is consistent with the text displayed, so that the region name always matches the highlighted area.

- **H1 – Visibility of system status (E4)**  
  **Where:** Region selection page, map interaction  
  **What:** Clicking on any region other than Umbria results in no system response. There is no error message, no “coming soon” pop-up, and no visual feedback indicating interaction.  
  **Why:** The system does not provide any feedback on user interaction, so users cannot know if there is a lag, a broken system, or simply no content.  
  **Severity:** 3  

  **Hi-fi solution:**
  - Add pop-ups or messages that inform users whether a region is available or not “Content coming soon for this region”, and provide immediate visual feedback when a region is tapped.

## Additional improvements

Beyond the fixes directly linked to the identified violations, the high-fidelity prototype also introduces some extra improvements that aim to make the learning experience clearer and more motivating.

**Filtering the lessons**

When the user selects a region to listen to a lesson, the lesson list now includes simple controls to filter and understand the available content more easily:

- The lesson list can be filtered, so that users can quickly choose which lesson to do next without scrolling through the entire list or random lesson.
- Completed lessons are clearly marked ( with a checkmark or a different visual style), while not-yet-done lessons remain visually prominent.
- The current lesson is always highlighted, helping users understand where they are in the learning path for that region.

**Global Progress Overview**

The high-fidelity prototype also introduces a simple progress tracker at application level. The overview will:

- show completed quizzes,
- show uploaded stories,
- and possibly show badges or achievements earned by the user,

so that users always have a clear sense of where they are in their learning path.

Together, these two improvements are not strictly required to fix single heuristic violations, but they support the same principles in a more global way. They strengthen visibility of system status by making progress explicit at both screen and app level, and they improve flexibility and efficiency of use by helping users decide what to do next without searching blindly. At the same time, they increase coherence in the learning experience and help maintain motivation, because users can easily see what they have already done and what is still available.
