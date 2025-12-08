# 🧠 Memory Card Game (React Challenge)

A fun and interactive **Memory Card Game** (also known as Concentration) built with **React** and **TypeScript**. The goal is to match all card pairs before the timer runs out across multiple difficulty levels.

---

## 🔥 Features

* **Multiple Difficulty Levels:** Challenge yourself with different grid sizes:
    * **4x4** (Easy)
    * **6x6** (Medium)
    * **8x8** (Hard)
* **Countdown Before Game Starts:** A 3-second visual countdown to prepare the player.
* **Real-Time Game Timer:** Each mode is timed, adding a layer of challenge.
* **Win / Lose Modal System:** Clear feedback and options to restart or return home upon game completion.
* **Global Score Tracking:** Your persistent score is tracked across games using the **Context API**.
* **Smooth Animations and Hover Effects:** Engaging card flip and hover transitions for a polished feel.
* **Fully Responsive UI:** Optimized layout for seamless play on different screen sizes.

---

## 🛠 Tech Stack

* **Frontend Framework:** React (using functional components and Hooks like `useEffect`, `useState`, and `useParams`).
* **Language:** **TypeScript** for type safety and better code organization.
* **Routing:** React Router DOM for managing application views (Home, Game/:mode).
* **State Management:** **Context API** for global state persistence (score).
* **Styling:** **Tailwind CSS** for rapid and utility-first styling.

---

## 🧩 Game Rules

* Click on two cards to reveal them.
* If both cards **match** (have the same symbol), they stay visible, and you gain a point.
* If they **don't match**, they automatically flip back after a short delay (1 second).
* The objective is to complete the entire board (match all pairs) before the game timer reaches zero.

---

## ⚙️ Design Decisions

* **Global State:** Used the **Context API** (`GameContextProvider`) to manage and persist the player's overall score across different game sessions.
* **Card Shuffling:** Cards are randomly shuffled using a custom `sortChange` function (a standard array shuffle implementation) every time a new game starts.
* **Dynamic Layout:** **Grid size** (`cardsGridStyles`) and the **starting timer** are dynamically set based on the difficulty mode selected from the URL parameter (`/game/:mode`).
* **UI/UX:** Utilized a dark theme with vibrant purple/blue accents and subtle shadow effects powered by Tailwind CSS for a clean, modern, and focused playing experience.

---

## 🚀 Future Improvements

* **Card Flip Animations:** Implement more sophisticated 3D flip animations for the cards.
* **Sound Effects:** Add subtle sounds for card flips, matches, wins, and losses to enhance engagement.
* **High Score Persistence:** Use **LocalStorage** to store the global score permanently, even after the browser is closed.
* **Leaderboard System:** Implement a simple in-game leaderboard to track and display top scores for each mode.

---

## ▶️ How to Run

Follow these steps to get the game running locally:

1.  **Clone the repository:**
    ```bash
    git clone [YOUR_REPOSITORY_URL]
    cd memory-card-game
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or use yarn if preferred
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

The game should now be accessible in your browser at the local host address provided (e.g., `http://localhost:5173`).

---

##  Be in touch
* **Email:** mohammadjahann2@gmail.com
* **Phone:** 09397608409


---
