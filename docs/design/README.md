# Design

Static exports of the design canvas. A file is one screen at 1440 px; a file with the `-mobil`
suffix is the same screen at 390 px. The exports are binding on values: colour, spacing, radius,
font size and icon come from here. The canvas is drawn in Inter; the app uses the system font
stack. The data on the screens is real questions and verified comments; the answers and statistics
are made up.

Open a file directly in a browser. Links and forms do nothing.

| File | Screen | Route |
| --- | --- | --- |
| [`prehled.html`](prehled.html), [`prehled-mobil.html`](prehled-mobil.html) | Overview with per-category statistics | `/` |
| [`otazky.html`](otazky.html), [`otazky-mobil.html`](otazky-mobil.html) | Question list with search and filters | `/otazky` |
| [`otazky-tezke.html`](otazky-tezke.html), [`otazky-tezke-mobil.html`](otazky-tezke-mobil.html) | Question list with the hard filter and label | `/otazky` |
| [`detail.html`](detail.html), [`detail-mobil.html`](detail-mobil.html) | Question detail with comment and own answers | `/otazky/:id` |
| [`detail-vyrazena.html`](detail-vyrazena.html), [`detail-vyrazena-mobil.html`](detail-vyrazena-mobil.html) | Question detail of a question excluded from testing | `/otazky/:id` |
| [`detail-tezka.html`](detail-tezka.html), [`detail-tezka-mobil.html`](detail-tezka-mobil.html) | Question detail of a question marked as hard | `/otazky/:id` |
| [`vyradit.html`](vyradit.html), [`vyradit-mobil.html`](vyradit-mobil.html) | Exclude from testing confirmation | detail, quiz |
| [`upozorneni.html`](upozorneni.html) | The "Pozor" note on an outdated or disputed answer | detail, quiz |
| [`kviz-nastaveni.html`](kviz-nastaveni.html), [`kviz-nastaveni-mobil.html`](kviz-nastaveni-mobil.html) | Quiz setup | `/kviz` |
| [`kviz-nastaveni-historie.html`](kviz-nastaveni-historie.html), [`kviz-nastaveni-historie-mobil.html`](kviz-nastaveni-historie-mobil.html) | Quiz setup with past quizzes | `/kviz` |
| [`kviz-otazka.html`](kviz-otazka.html), [`kviz-otazka-mobil.html`](kviz-otazka-mobil.html) | Quiz question before answering | `/kviz` |
| [`kviz-tezka.html`](kviz-tezka.html), [`kviz-tezka-mobil.html`](kviz-tezka-mobil.html) | Quiz question with the hard mark toggle | `/kviz` |
| [`kviz-tezka-po-odpovedi.html`](kviz-tezka-po-odpovedi.html), [`kviz-tezka-po-odpovedi-mobil.html`](kviz-tezka-po-odpovedi-mobil.html) | Quiz after an answer to a question marked as hard | `/kviz` |
| [`kviz-spravne.html`](kviz-spravne.html), [`kviz-spravne-mobil.html`](kviz-spravne-mobil.html) | Quiz after a right answer | `/kviz` |
| [`kviz-spatne.html`](kviz-spatne.html), [`kviz-spatne-mobil.html`](kviz-spatne-mobil.html) | Quiz after a wrong answer | `/kviz` |
| [`kviz-historie.html`](kviz-historie.html), [`kviz-historie-mobil.html`](kviz-historie-mobil.html) | Quiz browsing back to an answered question of the run | `/kviz` |
| [`kviz-nastaveni-behu.html`](kviz-nastaveni-behu.html), [`kviz-nastaveni-behu-mobil.html`](kviz-nastaveni-behu-mobil.html) | Settings of the running quiz | `/kviz` |
| [`kviz-vysledek.html`](kviz-vysledek.html), [`kviz-vysledek-mobil.html`](kviz-vysledek-mobil.html) | Quiz result | `/kviz/:id` |
| [`kviz-vysledek-dosly.html`](kviz-vysledek-dosly.html), [`kviz-vysledek-dosly-mobil.html`](kviz-vysledek-dosly-mobil.html) | Quiz result of a quiz that ran out of questions | `/kviz/:id` |
| [`test-uvod.html`](test-uvod.html), [`test-uvod-mobil.html`](test-uvod-mobil.html) | Practice test start | `/cvicny-test` |
| [`test-uvod-historie.html`](test-uvod-historie.html), [`test-uvod-historie-mobil.html`](test-uvod-historie-mobil.html) | Practice test start with past tests | `/cvicny-test` |
| [`test-probiha.html`](test-probiha.html), [`test-probiha-mobil.html`](test-probiha-mobil.html) | Practice test in progress | `/cvicny-test` |
| [`test-odevzdat.html`](test-odevzdat.html), [`test-odevzdat-mobil.html`](test-odevzdat-mobil.html) | Practice test submit confirmation | `/cvicny-test` |
| [`test-vysledek.html`](test-vysledek.html), [`test-vysledek-mobil.html`](test-vysledek-mobil.html) | Practice test result with the hard mark of each wrong answer | `/cvicny-test/:id` |
| [`historie.html`](historie.html), [`historie-mobil.html`](historie-mobil.html) | Answer history with the hard mark of each row | `/historie` |
| [`historie-smazat.html`](historie-smazat.html), [`historie-smazat-mobil.html`](historie-smazat-mobil.html) | Delete history confirmation | `/historie` |
| [`radky.html`](radky.html), [`radky-mobil.html`](radky-mobil.html) | Hover, press and focus of a clickable row | `/otazky`, `/historie` |
| [`logo.html`](logo.html) | Logo variants; the app uses variant 4 | `public/favicon.svg` |
