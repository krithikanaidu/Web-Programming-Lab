# Web Programming Practical: Offline Practice Kit

Everything here works with **no internet**. Each task is in its own file or folder, with a comment at the top saying what the task is, which files to edit, and how to run it.

## How to use this kit

1. Unzip the folder, open it in VS Code (or any editor).
2. Go topic by topic, in the order below.
3. For each task: **read it once, close the file, rebuild it from memory**, then compare with the original.
4. Time yourself (targets are in the table).

## Topic map

| Folder | What is inside | Files per task | How to run | Exp |
|---|---|---|---|---|
| `01-html/` | skeleton, marks table with total, lists, name-required alert, registration form, links/images | 1 file each | double-click the `.html` | 1 |
| `02-css/` | hover links, navbar, dropdown index, card grid, table and list styling, form styling, full website, hover effects | `index.html` + `style.css` | open `index.html` | 1 |
| `03-javascript/` | calculator, show/hide, hover/click colour, dynamic list, zoom image, name required, age checker, marks total/average, currency converter, plus predicted tasks 10 to 19 | `index.html` + `script.js` (uses `common.css`) | open `index.html` | 3, 4 |
| `03-javascript/00-node-scripts/` | loops and control flow, event loop, arrays/objects/functions, event loop visualizer | 1 file each | `node file.js` (the `.html` opens in browser) | 3, 5 |
| `04-react/` | hello world, counter, TODO, temperature, props (Book), parent/child, name required, currency, age, marks, doubler, toggle, calculator, plus predicted tasks 14 to 18 | 1 `.html` each (uses `lib/` folder) | double-click the `.html` | 7, 8 |
| `05-node/` | HTTP server, routes, Express basics, CRUD API, curl test commands, fs/events | 1 `.js` each | `node file.js` | 6, 9, 10 |
| `06-tailwind/` | Tailwind page with prebuilt `output.css` and build commands | `index.html` + `output.css` | open `index.html` | 2 |
| `07-mongodb/` | Mongoose CRUD, native driver CRUD, Express + Mongo API | 1 `.js` each | start `mongod`, then `node file.js` | 11 |
| `08-auth-jwt/` | register/login/JWT/protected routes/roles | `server.js` + `test-commands.txt` | `node server.js` | Unit 6 |
| `09-react-node-integration/` | **Mini project**: React task manager talking to an Express API | `server.js` + `client.html` | `node server.js`, then open `client.html` | 12 |

## Starting a terminal (for Node tasks)

```
cd path/to/web-practical
node 05-node/01-hello-http-server.js
```

`node_modules` is already in this folder (express, cors, mongoose, jsonwebtoken, bcryptjs, tailwindcss), so Node files in any subfolder find it automatically. Stop a running server with `Ctrl + C`.

## Study order and time targets

| Order | Folder | Target time per task |
|---|---|---|
| 1 | `01-html` | 5 min |
| 2 | `02-css` | 8 to 10 min (focus on 01, 02, 03 first: hover link, navbar, dropdown) |
| 3 | `03-javascript` tasks 01 to 09 | 8 min each |
| 4 | `04-react` tasks 01 to 13 | 8 min each |
| 5 | `05-node` 01 and 04 | 10 min each |
| 6 | `03-javascript` tasks 10 to 19, `04-react` 14 to 18 (predicted) | 10 min each |
| 7 | `06-tailwind`, `07-mongodb`, `08-auth-jwt`, `09-react-node-integration` | once or twice each |

## Questions reported by classmates (all covered)

| Reported question | Where it is |
|---|---|
| React: counter / TODO / button that doubles input | `04-react/02`, `03`, `11` |
| React: props, Book component with title and author | `04-react/05` |
| React: parent and child components | `04-react/06` |
| React: dollar to rupee converter (1 USD = 80, try 800) | `04-react/08` (plain JS version: `03-javascript/09`) |
| React: age minor/adult | `04-react/09` (plain JS: `03-javascript/07`) |
| React: 3 subjects total and average | `04-react/10` (plain JS: `03-javascript/08`) |
| React: display name, else "Name is required" | `04-react/07` |
| HTML: name field with required alert | `01-html/04` (JS version: `03-javascript/06`) |
| HTML: table of students and marks with total | `01-html/02` |
| HTML: ordered and unordered lists with CSS | `01-html/03` and `02-css/05` |
| HTML: navbar | `02-css/02` |
| HTML/CSS/JS: zoom button and image placeholder | `03-javascript/05` |
| Hyperlink colour on hover | `02-css/01` |
| Index dropdown | `02-css/03` |
| State change, on-click show something | `04-react/12`, `03-javascript/02` |
| Calculation of two numbers | `03-javascript/01`, `04-react/13` |

## Predicted extras (same pattern as the reported questions)

- JavaScript: BMI, digital clock, dark mode toggle, character/word counter, search filter, password show/hide and validation, even/odd + prime + factorial, multiplication table, string tools (reverse, palindrome, vowels), tabs and popup.
- React: list rendering with `map` and conditional rendering, controlled form with validation, `useEffect` timer, theme toggle with `props.children`, routing idea.
- CSS: card grid and hover effects, form styling, full landing page.

## Offline checklist for the exam day

- Check Node works: `node -v` and `npm -v`.
- If the lab has no `node_modules`, you can only use plain `http` module and plain React files; Express needs to be installed already.
- If the lab has no browser dev tools, `console.log` output appears in the terminal only for Node files.
- For React in the lab: if Vite or CRA is set up, paste components into `src/App.jsx` (instructions are at the top of each React file).
- Test MongoDB: `mongod --version`. If not installed, do the Mongo task using the code only and explain.
