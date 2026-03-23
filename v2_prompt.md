# Daily Safety Check-In (Version 2 Prompt)

## Background
I have a working V1 of an application called "Daily Safety Check-In" where a single button is clicked to notify me of safety.
For Version 2, I want a much more interactive and expressive experience using **Vite + React**. This version will focus on "Mood Tracking" in addition to the safety check-in.

## V2 Core Features & Logic
1. **Mood Selector (6 Face Buttons):** 
   - Instead of one big button, the UI must display **6 distinct face icons** (as shown in the provided image).
   - The faces represent a spectrum of mood: Great (Dark Green), Good (Light Green), Okay (Yellow), Sad (Orange), Bad (Red), and Awful/Distressed (Dark Red).
2. **Dynamic Notification:** 
   - When a face is clicked, send a push notification via `ntfy.sh` (Topic: `checkin-v2-99281`).
   - The notification body must explicitly state which mood was selected (e.g., *"Mom checked in and is feeling: Great! ❤️"*).
   - **Smart Tags:** Use specific tags for different moods (e.g., `warning,skull,sos` for "Awful" and `white_check_mark,heart` for "Great").
3. **Immediate Interaction Feedback:**
   - After clicking a face, the UI should show a "Check-in successful!" message for **15 seconds**.
   - After that period, the message should disappear, and the system should be **ready to accept another button click immediately**.
4. **Data Persistence (Local):**
   - Save the timestamp and selected mood to `localStorage` after a successful check-in.
   - Display the "Last Check-In" time and status on the main screen when in the `idle` state.
5. **Modern Premium UI/UX:**
   - Use absolute top-tier design: smooth hover animations on the faces, pulsing glows for the selected mood, and an elegant, mobile-friendly layout.
   - Transitions should be fluid (fading the message in and out).

## V2 Tech Stack
- **Framework:** Vite + React
- **Styling:** Vanilla CSS or TailwindCSS
- **Notifications:** `ntfy.sh` (as used in V1)

## Immediate Task for AI Assistant
Please scaffold out a new Vite project in a folder named `Daily-Safety-Check-In-V2`. 
Rewrite the logic from scratch to support these 6 moods and the new 15-second reset loop. Ensure the design is breathtakingly premium.
