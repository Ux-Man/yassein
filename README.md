# Math Lab · Grade 6

A colourful, responsive maths revision website for 12-year-old learners, covering Units 1–5 of Grade 6 Term 1.

- 21 revision topics with worked examples
- 83 original practice questions and answer explanations
- Randomized 10-question unit quizzes
- Balanced 20-question mixed tests, with four questions from each unit
- Topic checklists and best scores saved locally in the browser
- Keyboard-accessible controls and reduced-motion support

## Preview

No installation or build is needed. Serve the `dist` directory with any static web server, for example:

```sh
python3 -m http.server 8000 --directory dist
```

Then visit http://localhost:8000.

## Files

`dist/content.js` contains revision notes, `dist/questions.js` contains the question bank, and `dist/app.js` handles the learning flows. `style.css` provides the layout and `kids.css` the colourful theme.

The topic structure follows the supplied Al-Moasser Grade 6 Term 1 book contents. Notes and questions are original learning aids, not a full reproduction of the book. The source PDF is not included.

Progress stays in the current browser and device. Clearing browser storage removes it. Google Fonts are optional; system fonts work when offline.
