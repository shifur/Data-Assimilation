# Field Notes • Data Assimilation

How can one weather station tell us something about a town ten miles away? Start with a map, work through the clues and test your answer on each page.

[Open the interactive course](https://shifur.github.io/Data-Assimilation/)

**Offline study** • Extract the whole archive and open **index.html** in a browser. Keep the files together. No installation is needed. Choose a lecture or dated class, open its lab, then work through the slides. Original page images are only available in the private offline edition. Use **Review a miss** to revisit mistakes. Progress is local to the browser when available.

**Reading on GitHub** • Open a chapter below. Each check has a folded answer. Page numbers include the title page. Watch for a one-page difference from the number printed in a slide footer.

| Chapter | PDF pages and questions |
| --- | ---: |
| [L1 · Making a weather map](L1.md) | 29 |
| [L2 · Best linear unbiased estimates](L2.md) | 50 |
| [L3 · Thinking in probabilities](L3.md) | 51 |
| [L4 · Following a changing world](L4.md) | 47 |
| [L5 · Kalman filtering](L5.md) | 57 |
| [L6 · Ensemble forecasting](L6.md) | 24 |
| [L7 · Ensemble Kalman filters](L7.md) | 50 |
| [L8 · When the ensemble misleads](L8.md) | 34 |
| [L9 · Serial and local algorithms](L9.md) | 38 |

## Coverage and sources

This independent study companion follows Dr. Hristo G. Chipilski’s Spring 2025 Data Assimilation lectures. The nine decks contain 380 PDF pages. The 18 dated classroom files add 444 pages, including annotated repeats and handwritten derivations. The [page map](coverage.csv) lists all 824 page visits. Seven identical file copies in the outer folder are counted once. The dated route reuses the closest concept check, sometimes as a related review question. Handwritten steps are preserved visually in the offline edition and are not individually transcribed. Logistics and outline pages use orientation or preview questions. Exercises are original teaching examples, not new research findings. Homework submissions, reference books and standalone notebooks are outside the lecture sequence.

The private offline package includes page images. The Git project deliberately excludes them. To add the images locally, run **python render.py "/path/to/Lecture Notes/Lecture notes"** with PyMuPDF and Pillow installed. Without them, use the numbered PDF alongside the lessons. Keep the original teaching material private.

## Maintenance

Edit data.js for cards, titles and the page map. The first option in the source is correct and the application shuffles choices. Edit guide.js for worked examples and research links. Run **node test.cjs** for data and interaction checks with a simulated document and **node book.cjs** to rebuild the Markdown chapters. The tests do not evaluate layout or mathematical correctness.
