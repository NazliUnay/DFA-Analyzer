# DFA Analyzer

<a href="README.md"><img src="docs/lang-tr-off.svg" alt="Türkçe" height="28"></a> <a href="README.en.md"><img src="docs/lang-en-on.svg" alt="English" height="28"></a>

A web app that compares two deterministic finite automata (DFAs). It finds out whether they
accept a common word and whether they recognize the same language, and backs its answer with
**the shortest example word**.

<img src="docs/ekran-goruntusu.png" width="560" alt="Two different automata compared, the result says they are equivalent">

The interface is in Turkish. In this example two automata with a different number of states
turn out to be equivalent.

## What does it do?

| Question | Answer |
| --- | --- |
| **Intersection:** is there a word that both accept? | The shortest one, or that the intersection is empty |
| **Equivalence:** do both recognize the same language? | If not, the shortest counterexample |

- Draws the automata as interactive graphs.
- Explains every step of the algorithm.
- Rejects files with missing transitions or undefined states and says why.

## Running it

You need [Node.js](https://nodejs.org), and an internet connection for the graphs.

```bash
git clone https://github.com/NazliUnay/DFA-Analyzer.git
cd DFA-Analyzer
npm install
npm start
```

The app opens at `http://localhost:3000/public/`. To try it, choose two files from the `data`
folder: `sonu_a_biten.json` and `sonu_a_biten_artı_bir_durumlu.json` look different but are
equivalent.

## How does it work?

Both automata read the same letters at the same time. Each pair of states they reach is one
state of the **product automaton**. The pairs are visited with **breadth-first search (BFS)**:

- **Intersection:** looks for a pair where both accept.
- **Equivalence:** looks for a pair where one accepts and the other rejects.

BFS tries shorter words first, so the first word it finds is the shortest. Each pair is
visited once, so the search always ends.

## File format

```json
{
  "states": ["q0", "q1"],
  "alphabet": ["a", "b"],
  "start_state": "q0",
  "accept_states": ["q1"],
  "transitions": {
    "q0": { "a": "q1", "b": "q0" },
    "q1": { "a": "q1", "b": "q0" }
  }
}
```

This example accepts the words that end with `a`.

## Tests

```bash
npm test
```

Every pair of the 11 automata in `data` is compared. The results are checked against trying
every word of up to 6 letters one by one.

## Built with

JavaScript (ES modules), [vis-network](https://github.com/visjs/vis-network), HTML, CSS, Node.js

Developed for a course on formal languages and automata theory.
