# Slide design rules

The skin is EXIOR's: graphite black canvas, metal greys, white type, and one electric-violet accent, with Inter, 1px borders, a quiet terminal and a quiet table. The teaching pattern comes from cohort courses and lecture decks. No third-party names or logos are added. Every word on a slide is the JSON, unchanged. A phrase may be emphasized only by color, weight, or a box around text that is already there.

## Canvas

- Page size is 1920×1080 (16:9). Margins are 80px left and right, 48px top, 36px bottom. Spacing steps are 4, 8, 12, 16, 24, 32, 48, the same rhythm as the sales page.
- One concept per slide. The JSON already splits concepts; the layout does not merge two ideas onto one frame (Harvard CS50 lectures, Egghead lessons, DeepLearning.AI short courses).
- Reading order is always the same: module label, title, key point, then the detail (Maven cohort lessons, Frontend Masters workshop slides).
- Body lines stay near 66 characters where the sentence is prose (Josh Comeau, CSS for JavaScript Developers and The Joy of React). Tables, code, and diagram labels use the full content width because the words are data, not paragraphs.
- Titles are at least 48px (cover 64px), weight 600, tracking −0.03em. Body and card text are at least 18px. Code and footnotes are 15px on the long frames (ONE-25, ONE-28, BIZ-30). Nothing is set smaller than 14px.

## Color and emphasis

- Graphite canvas `#0D0E11` (web course `#0C0D10`), card `#131418`, metal secondary `#D2D5DC` and `#9EA3AE`, tertiary `#767B86`, hairline `#2C2E35`. White text `#F5F6F8`. Big titles use a brushed-metal gradient (white to `#BFC3CC`) on screen and plain white in print. The accent is used the way CS50 uses its yellow: on the one idea, nowhere else.
- One accent, electric violet `#8B5CFF` (small accent text `#B9A0FF`, buttons `#7C4DFF` with white text), and only for the single key point on that slide. That key point is the subtitle already in the JSON: a 3px bar and primary text. Step numerals and the one highlighted code line use the same accent. Kickers, borders, arrows after the first, and closing lines stay grey.
- A cover may use the sales-page grid and one soft glow. Teaching slides do not. Decks that glow on every frame hide the point (the failure mode of the previous 150-page PDF).

## Components

- Progress cue: the JSON `module` on the left, the JSON `id` and `n / total` on the right, 15px, tertiary. Same corner every slide (Frontend Masters, Stanford CS224n and CS231n lecture decks, Epic Web workshop chrome). No logo.
- Cards: 1px border, 16px radius, 24px padding, title in primary, body in secondary. Equal height in the row so the frame is filled, not a cluster in the top third (Reforge framework slides, MasterClass chapter cards).
- Steps: a large numeral, then the step title, then the sentence. Numerals are the accent (Scrimba task steps, DeepLearning.AI labs, Hugging Face Deep RL “how to get the most from the course”).
- Diagrams: rounded nodes, 1px stroke, 12px radius, muted connectors. The first arrow is the accent path; the others stay grey. The caption under the picture is the sentence already in the JSON (Stanford lecture diagrams, Fast.ai “what this drawing is for”).
- Code: a quiet terminal (three dots, 1px border, no glow). Comments are tertiary, strings are primary, and exactly one line — the first line that is not a comment — gets a violet gutter and a tint (Josh Comeau and Fast.ai highlight the line that matters; Scrimba marks the line you are about to run).
- Tables: header in tertiary 14px, set as written, first column in primary, other cells secondary, 18px. A footnote sits under the table at 15px, not inside the grid (Stanford slide tables, Anthropic course comparison tables).
- Checklist: an empty 18px box, not a tick, because the sentence says to tick only what you did. Two columns when there are six or more items (Epic Web exercise lists, Egghead “you do this” checks).
- Recap: four numbered points, then the JSON `next` line under a rule. That closing line is the “where this goes” sentence (DeepLearning.AI end-of-section takeaway, Reforge “so what”).
- Two columns are a contrast, not a decoration: left and right titles from the JSON, items under them. A footer sentence, when the JSON has one, sits under the columns (Anthropic course good/bad columns, Reforge 2×2).
- Do not add labels that are not in the JSON (“why it matters”, “common mistake”, “tip”). The box does that job. The words inside it are already the warning, the reason, or the next step (MasterClass lesson cards, Maven module recaps).

## Fit

- Every region flexes so the detail block reaches the bottom margin. Empty black under a title is a failed slide.
- If a frame still clips, it is split into two slides that repeat the same words and share the work. The target counts are 77 (One) and 117 (One + Business). Splitting is a last resort, not a way to shorten copy.

## Story openers (added December 2026)

- Each module opens with a story screen, in the course and in the deck: a headline that is the lesson, a short real story with its source, one analogy (the accent bar), one scene in the second person, then key terms in plain words.
- Every fact, figure and quote on a story screen comes from the source printed under it. No invented anecdote, number or testimonial.
- Deck layouts: `story` (story left, scene card right, source line), `terms` (four to six cards), `resources` (three course cards and one callout). The free-courses slide always closes the deck.
