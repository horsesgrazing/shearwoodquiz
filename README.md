# Christmas Quiz Live

Build a responsive web app called “The Shearwoods Christmas Quiz” designed for live quiz night on a TV where players use their phones to submit answers.

Core concept
	•	The quiz questions and correct answers are hardcoded in the app (not editable in MVP).
	•	Players do not create accounts. They “log in” by selecting a predefined profile name (example: Neil, Emma, etc.).
	•	Players join the official quiz night room and submit answers each question.
	•	The app instantly shows if their answer is right or wrong (green for correct, red for incorrect), locks their answer, and updates their score.
	•	A live leaderboard is available at any time.
	•	Host has a special login name (example: host1) that unlocks host controls including resetting the game and leaderboard.

Modes and Routes

Create these screens:
	1.	Home Screen

	•	Title: “The Shearwoods Christmas Quiz”
	•	Big buttons:
	•	“Join Quiz Night”
	•	“View Leaderboard”
	•	Festive, gameshow style UI (big buttons, sparkle accents, bold typography, confetti animation when correct)

	2.	Player Select Screen

	•	A list/grid of predefined player names (hardcoded list), each as a big tappable card:
	•	Neil, Geoff, Emma, Stuart, etc. (make it easy to edit the list in one file)
	•	Optional fun avatar icons (emoji like 🎄🦌🎅⭐️)
	•	Selecting a name takes them into the live game screen

	3.	Live Question Screen (Player View)

	•	Shows:
	•	Current question number and round name
	•	The question text
	•	Multiple choice answers A/B/C/D as big buttons
	•	Submit button (or submit on tap)
	•	After submit:
	•	Lock the selection
	•	Immediately reveal correct/incorrect with strong visual feedback:
	•	Correct: green background glow + “CORRECT!”
	•	Incorrect: red background glow + “Unlucky!” and highlight the correct option
	•	Show their current score and position on leaderboard
	•	“Next” button takes them to a waiting screen until the host advances the question

	4.	Waiting Screen

	•	Message like “Waiting for next question on the TV…”
	•	Show leaderboard preview and their score
	•	Auto-refresh when host advances the question

	5.	Leaderboard Screen

	•	Live updating ranking table:
	•	Rank, Name, Score
	•	Highlight the current player
	•	Allow access anytime from a persistent bottom nav

	6.	Host Screen (admin controls)
Access rule:

	•	If the selected name equals host1, show Host Controls.
	•	Host screen includes:
	•	Start game
	•	Next question
	•	Previous question (optional)
	•	End game
	•	Reset game + clear leaderboard (hard reset)
	•	Reset just scores (soft reset)
	•	Show current question and how many players have answered

Game logic rules
	•	Questions are hardcoded in code as an array:
	•	id, round, question, options {A,B,C,D}, correctOption
	•	Score:
	•	+1 for correct, 0 for incorrect
	•	Lock answers:
	•	A player can only submit once per question
	•	Leaderboard updates instantly after each submission
	•	The “Next” button for players should not actually change the global question, it only moves them to Waiting. Only the host advancing the game changes the live question for everyone.

Database (Lovable built-in DB)

Use the built-in database to store state so it works across multiple phones.

Tables:

game_state (single row for the live event)
	•	id (fixed, like 1)
	•	status (lobby | live | finished)
	•	current_question_index (int)
	•	updated_at (timestamp)

players
	•	id
	•	name (text, unique)
	•	avatar (text)
	•	score (int)
	•	joined_at (timestamp)
	•	last_seen_at (timestamp)

answers
	•	id
	•	player_name (text)
	•	question_id (int)
	•	selected_option (text)
	•	is_correct (boolean)
	•	answered_at (timestamp)

Constraints:
	•	unique(player_name, question_id) so no double answers

Realtime behaviour
	•	Player screens should subscribe to changes in game_state and update instantly when the host advances.
	•	Leaderboard should update live as scores change.

UX and Visual Style

Make it feel like a friendly TV gameshow:
	•	Big buttons, bold text, high contrast
	•	Festive theme (Christmas vibe without being tacky)
	•	Animations:
	•	Confetti burst on correct answer
	•	Subtle shake on wrong answer
	•	Smooth transitions between question and waiting
	•	Include a bottom navigation for:
	•	Game
	•	Leaderboard
	•	Home

Reset behaviour (host only)

Host control “Reset Game Night” must:
	•	Set game_state back to lobby, current_question_index = 0
	•	Clear answers table
	•	Reset all player scores to 0
	•	Keep the predefined name list intact

Security and simplicity
	•	No real authentication in MVP.
	•	“host1” is the only admin name.
	•	If someone selects host1, they can access host controls (acceptable for family setting).

Deliverable

Generate the full Lovable project with:
	•	All screens wired up
	•	Hardcoded questions file
	•	Built-in DB tables defined
	•	Live updates working
	•	Clean, fun UI

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://shearwoodquiz.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7654cbce-fcf3-4c39-846e-3cb432731ed4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
