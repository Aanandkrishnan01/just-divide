# Just Divide - Kid Mode 🐱🎮

A premium math puzzle game for children aged 7–12. Built with ReactJS and vanilla CSS, focusing on mental division, strategic thinking, and a "wow" aesthetic.

## 🧠 Technical Overview

### 1. State Management Rationale
The application follows a **Centralized State Pattern** in `App.jsx`. I chose this over distributing state into individual components for several reasons:
*   **Synchronization:** Coordinates the grid, the 3-tile queue, and the Keep/Trash slots seamlessly. When a tile is moved from the Queue to the Grid, multiple states must update in a single render cycle to prevent UI "jitter."
*   **Undo Logic:** By keeping the state centralized, the **Undo System** is trivial to implement. I maintain an `undoStack` of the last 10 full-state snapshots. Performing an undo is simply popping the top of the stack and resetting the state.
*   **Predictability:** For a game with recursive logic, having a single "Source of Truth" makes debugging the merge chains much more reliable.

### 2. Recursive Merge Resolution
The most complex part of the engine is handling **chain reactions**.
*   **The Logic:** When a tile is dropped, the `processMerges` function begins a recursive scan.
*   **Global Re-checking:** Unlike simpler games that only check the immediate neighbor of the last move, `Just Divide` performs a **Grid-Wide Scan** after every successful merge. 
*   **The Algorithm:** If a merge occurs (Rule 1 or 2), the function sets a `merged` flag and triggers a fresh pass over every non-empty cell in the 4x4 grid. This ensures that if a merge at `(0,0)` creates a number that can now merge with a neighbor at `(1,0)`, the chain reaction is caught even if they weren't part of the original placement.
*   **Termination:** The recursion stops only when a full pass over the grid results in zero new merges.

### 3. Future Improvements
*   **Smoother Animations:** While CSS keyframes handle the "pop," moving to a library like **Framer Motion** would allow for actual tile sliding (layout transitions) when tiles are removed, making the board feel more fluid.
*   **Difficulty Scaling:** Currently, level-up increases number bias. A future version could implement "Challenge Tiles" (e.g., Prime numbers that can only be removed via equality) or a "Stress Mode" with a shrinking timer.
*   **Multiplayer:** A turn-based "Battle Mode" via Socket.io where clearing large numbers sends "junk tiles" to the opponent's board.

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   npm

### Installation & Run
1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
