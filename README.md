# Ear Trainer

Double-click `index.html` to open it in your browser. Nothing to install, and it works offline.

Keys during a quiz: `1`–`7` to answer, `R` to hear it again, `Enter` for the next question.

## Put it on your phone with GitHub Pages

1. On github.com, create a new **public** repository, for example `ear-trainer`.
2. Choose **uploading an existing file**, drag in everything inside this folder, and commit.
3. Go to **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then save.
4. After a minute or two, that page shows your link. Open it on your phone.
5. iPhone (Safari): **Share > Add to Home Screen**. Android (Chrome): **menu > Add to Home screen**.

Open it once from the new icon while online. After that it works offline.
To update it, upload the changed files again, then reopen the app while online.

## What each file does

| File | Job |
|---|---|
| `index.html` | The three screens: setup, quiz, results |
| `style.css` | How it looks |
| `js/theory.js` | Chords, note names, choosing questions |
| `js/synth.js` | Creates the piano and guitar sounds |
| `js/player.js` | Sends sounds to your speakers |
| `js/app.js` | Runs the quiz and saves your progress |
| `manifest.webmanifest`, `icons/` | App name and icon for your phone |
| `sw.js` | Keeps a copy so the app works offline |
| `tests/index.html` | Open this to check the music logic and tuning |

Progress is saved in the browser you use, so stick with one browser.
