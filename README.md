# Anamika — portfolio

Open this folder in VS Code. In Terminal run:

    python -m http.server 5500 --bind 127.0.0.1

Visit http://127.0.0.1:5500/ and press Ctrl+C in the terminal to stop.
Alternatively use Live Server on index.html. No npm packages required.

Before publishing, confirm the spelling of your name, project descriptions and GitHub links in index.html. Edit the profile line in app.js with your email, full LinkedIn URL and resume filename (add resume.pdf beside index.html). Blank fields stay hidden. The sample chat is illustrative. Chart data is embedded in app.js from heritage.csv.

For Netlify, drag the extracted folder containing index.html into Netlify Drop.
For Vercel, import the folder as a GitHub repo, choose Other and leave the build command empty. The site root must contain index.html.


## TypeScript
Search and project filters live in navigation.ts. The browser-ready navigation.js is included.
After editing navigation.ts run node build.mjs with Node 24+ to regenerate it. This strips types without checking them.
Press Ctrl+K or Cmd+K to search. Use arrow keys and Enter to jump, Esc to cancel.
