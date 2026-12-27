# CSE Resume & Bio-data Website (BCSL504 Assignment)

A complete, responsive, editable Resume & Bio-data website built with pure **HTML, CSS, and JavaScript**. No Node.js, npm, build tools, or API keys are required.

## Project Structure

```
bcsl504-resume-vscode/
├── index.html          # Main HTML structure
├── styles.css          # Responsive blue & white CSS + print stylesheet
├── script.js           # Edit mode, filters, localStorage, modal, contact form
├── assets/
│   ├── portrait.jpg
│   ├── library-system.jpg
│   ├── student-portal.jpg
│   └── traffic-analyzer.jpg
├── .vscode/
│   └── settings.json   # Live Server configuration
└── README.md
```

## How to Run in VS Code

1. **Extract** this ZIP archive to any folder on your computer.
2. Open **Visual Studio Code**.
3. Go to **File → Open Folder...** and select the extracted `bcsl504-resume-vscode` folder.
4. Install the **Live Server** extension (`Ctrl+Shift+X` → search `Live Server` by Ritwick Dey).
5. Open `index.html` and click **Go Live** in the bottom-right corner of VS Code (or right-click `index.html` → **Open with Live Server**).

> **Quick Alternative:** You can also simply double-click `index.html` to open it directly in Chrome, Edge, or Firefox.

## Features Included

- **Edit Resume Mode:** Click **Edit Resume** in the header to edit any text field directly, upload your own photo, or add/remove rows in Education, Skills, Projects, Certifications, and Achievements.
- **Auto-Save:** All changes and contact form messages persist in your browser's `localStorage`.
- **Print / Save PDF:** Click **Print / Save PDF** to export a clean A4 PDF copy with print-only styling.
- **Backup & Restore:** Export or import your customized resume as a `.json` file.
- **Interactive Filters & Modal:** Filter Skills and Projects by category and inspect full project details in a modal popup.
