# ML, from 0 to boss

A free course in machine learning for people who start with nothing: https://jahidul68.github.io/mltopics/

- **31 lessons on one route.** The first ten build the maths. Then data, prediction, honest testing, ensembles, neural networks, clustering, density and autoencoders.
- **Every lesson works the same way:** why it matters, a video, plain text with drawings you can move, examples by hand, explain it back, and questions that are turned around on purpose. Every option says why it is right or wrong.
- **More to use:** playground, glossary, printable cheat sheet, library of free videos and books, search, flash cards, mixed practice, and a final round of 27 questions.
- **No account.** Progress stays in your browser, and a code moves it to another device. After the first visit it works offline, except the videos.

## Change something

Everything is built into one file, `index.html`. Do not edit it by hand.

| File | What it holds |
|---|---|
| `src/lessons/*.js` | the lessons and questions |
| `src/reads.js` | free reading for every lesson |
| `src/words.js` | the glossary |
| `src/widgets.js` | the drawings |
| `src/app.js`, `src/style.css` | pages and looks |

```
npm install
npm run build
```

Then commit `index.html` and `sw.js` together with your change. Found a mistake? Open an issue.

Made by [Md Jahidul Islam](https://jahidul68.github.io/).

The linked videos, books and articles belong to their authors.
