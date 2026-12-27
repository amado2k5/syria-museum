# Two Stones: the journeys

26 December 2026. This document says how each kind of visitor moves through syria.islam.museum: where they arrive,
which control they use, what they read, and what they leave with. It follows from `01-concept.md`, which is the law,
and from `05-editorial-frames.md`. The page types and addresses it names are fixed in
`03-information-architecture.md`.

Words used here, all from the concept:

- **A light course tells.** It is the story in plain words. Its label on the page is "Told".
- **A dark course shows.** It is the object, the inscription, the document or the source. Its label is "Shown".
- **Tell / Show / Both** is the switch in the header. "Both" is the state when a page opens.
- **The last pair** is the end of every page, except a quiet page: two gates side by side, "By place" and "By age".
- **The joint line** stands above the title. It names the place and the age of the page, and each is a link.
- A name in `<angle brackets>` is a pattern. No fact is meant by it. `<n>` is a number that the build reads from the
  data.

## 1. Where visitors arrive

### The home page, `/`

The first screen gives, in this order:

1. The name "Two Stones" and one line: "The history of Syria, told and shown."
2. Two gates side by side: **By place** and **By age**. On a phone they stand one above the other.
3. The field **Name a place**, with its button "Find".

Below the first screen stand three pairs, each an object and its place, and then the last pair. The home page
explains the switch in one sentence: "A light course tells. The dark course under it shows what the telling stands
on."

### A record page, reached from a search engine

Most visitors arrive here. They have not seen the home page, so the record page must explain itself. Its first
screen gives:

1. The header, with the museum's name, the five words The wall, Places, Alphabets, Crafts, People, the switch and the
   search.
2. The joint line, for example "Place: Palmyra. Age: Roman, and Palmyra". It says where in the museum the visitor
   stands.
3. The title, the name line with the name in its other scripts, and what kind of thing this is.
4. The first light course: one or two plain sentences.
5. The top of the first dark course: the lead figure or the first evidence. It shows that there is evidence below.

A visitor who reads only this screen has the answer to "what is it, where and when".

### A link that someone shared

The preview shows the title, one line and a card. The card has a picture only when the record has an open picture
and no caution flag. A quiet page always shows the museum's own card, with no picture of the subject.

The link opens the same page that the sender saw. The switch opens in "Both", whatever the sender had chosen, so
that no visitor receives a page with half of it folded away. A link to a numbered source, `#src-<n>`, opens at that
row of the source list. The source list is never folded.

## 2. Eight journeys

### 2.1 A child of about ten

**Who.** A child who likes Zenobia and reads alone.

**Arrives** at `/`, from a parent or a school page.

1. On `/`, the child opens the gate **By age**.
2. On `/course/`, the wall of ages, the child reads the short line on each course and opens "Roman, and Palmyra".
3. On `/course/<slug>/`, the child sets the switch to **Tell**. The dark courses fold away. The light courses stay,
   in short sentences, with one picture between each two.
4. Under the text on the east, the child opens the gate "Three years".
5. On `/gate/three-years/`, the child reads the two halves, first one and then the other. The switch is still on
   **Tell**: short courses, and one picture between each two.
6. At a picture the child reads the caption, which says in one sentence what to look at.
7. In the last pair, the child opens **By place** and comes to `/place/palmyra/`.

**Leaves with** one story, one place and one object that belongs to them.

**What could stop them.** Long sentences: a light course is written in short ones. A hard name: the reading in Latin
letters stands beside every other script. A frightening page: a quiet page is never one of the three pairs on the
home page, and a link to it says what it is about. The switch: its three words are plain, and a wrong choice is
undone with one press.

### 2.2 A school student with homework

**Who.** A student of about fifteen who must write a page on one age and name the sources.

**Arrives** at `/course/<slug>/` from a search engine.

1. On `/course/<slug>/`, the student reads the joint line and the years of the course.
2. The student reads **the north** and **the south** side by side, then the coast, the Orontes and the east.
3. The student presses a note number in a light course. The page moves to that row of the source list.
4. The student opens "All of the south in this age" at `/course/<slug>/south/` and picks a monument.
5. On `/monument/<slug>/`, the student sets the switch to **Show** and reads only the evidence.
6. At the end of the source list, the student copies the line under "How to cite this page".
7. In the last pair, the student opens **By age** and is back at the course.

**Leaves with** a comparison of two regions, and sources with page numbers.

**What could stop them.** A statement without a source: every light course carries note numbers, also in **Tell**. A
doubt about who wrote the text: the line under the account names the writer and the day. An age with little in it:
the course says so in words.

### 2.3 A teacher with a class and a projector

**Who.** A teacher who has twenty minutes and one screen.

**Arrives** at `/gate/three-years/` by a link from a colleague.

1. On `/gate/three-years/`, the teacher sees two halves side by side, each with one figure.
2. The teacher sets the switch to **Show**. The class sees the evidence and says what it thinks.
3. The teacher sets the switch to **Tell**. The class reads what the museum says about it.
4. The teacher sets the switch to **Both** and presses a note number to show where a sentence comes from.
5. The teacher opens the half's own place, `/place/palmyra/`, and goes to the part "Kept elsewhere".
6. The teacher opens one object, `/object/<slug>/`, and shows its two halves: the object, and the place it comes
   from.
7. The class gets the address of the page, which is short enough to write on a board.

**Leaves with** a lesson in three steps: look, read, check.

**What could stop them.** A weak projector: the courses carry the labels "Told" and "Shown", so the two grounds are
not the only sign. No network in the classroom after the page has loaded: the switch needs no network. A picture
that must not be shown to a class: remains are told in words, and any picture of them waits behind a notice.

### 2.4 A scholar

**Who.** A specialist who wants the inscription, its number and its edition.

**Arrives** at `/object/<slug>/`, a dated inscription in Greek and Palmyrene, from a search for its museum number.

1. On `/object/<slug>/`, the scholar sets the switch to **Show**. Only the dark courses stay.
2. The scholar reads the text in Greek and in Palmyrene, as text that can be copied, with its reading in Latin
   letters.
3. The scholar checks the holder, the holder's number, the provenance that the holder states, the edition and the
   licence.
4. The scholar opens the holder's own page through the link "The original at its holder".
5. The scholar opens `/script/<slug>/` from the script's name and reads its letters and its other texts.
6. The scholar opens `/az/object/` through **Lists A to Z** in the footer, to see what else the museum holds.
7. The scholar opens **Open data** in the footer, `/about/data/`, and takes the records as files.

**Leaves with** a text, its identifiers, its sources and a file.

**What could stop them.** A picture of text in place of text: every script here is text. A date with no basis: the
date says in which calendar the source gives it and which part is computed. A doubt that is hidden: the source's own
words of doubt stand beside the connection.

### 2.5 A traveller who is going there or is there now

**Who.** A person with a phone at the edge of a site, with a weak connection.

**Arrives** at `/`, or at `/place/<slug>/` from a map search.

1. On `/`, the traveller types a name in **Name a place** and presses "Find".
2. On `/search/#q=<name>&in=place`, the traveller chooses the right place. Places of the same name are told apart by
   their district.
3. On `/place/<slug>/`, the traveller reads the first gate, "What is told".
4. The traveller goes to the part "What stands, and what is lost".
5. The traveller opens "Near here", which gives other places with their distance.
6. The traveller goes to "Kept elsewhere" and learns what they will not see on the site, and where it is.
7. The traveller opens `/map/` from the footer to see the land around the place.

**Leaves with** what stands, what is lost, what is near and what is kept elsewhere.

**What could stop them.** A slow network: the text comes first and the page is complete without its pictures. A
wrong pin: a point that is rough or doubtful says so, and takes no part in "Near here". A wish for advice on safety,
opening hours or tickets: the museum gives none, and the page does not pretend to.

### 2.6 A person whose family left the country

**Who.** A grandchild who knows the name of a town and how the family said it.

**Arrives** at `/`, from a link sent by a cousin.

1. On `/`, the visitor types the town's name in **Name a place**, in Arabic or in Latin letters.
2. If the spelling is not the museum's, `/search/` shows it under "Similar spellings".
3. On `/place/<slug>/`, the visitor reads the name line: the town's name in each script that a source gives.
4. The visitor reads "What is told", then the list of the town's ages.
5. In "Peoples of this place", the visitor opens their community, `/group/<slug>/`.
6. On `/group/<slug>/`, a page in the full look of the museum, the visitor reads the community's own account first,
   under its label, with the academic account below it.
7. The visitor finds the town in the line "Back to" above the last pair, and returns to it.
8. The visitor opens "Kept elsewhere" and sees which museum, perhaps in their own city, holds something from the
   town.

**Leaves with** the name in its own letters, the town's ages, and the community's account in its own words.

**What could stop them.** A name written in another way: the search folds spellings and also reads the Arabic name.
A town with little told of it: the page says so, and still gives its names, its land and what is near. A name given
by others: the community stands under the name it uses for itself.

### 2.7 A member of a community who looks for their own people's strand

**Who.** A person from Salamiyya, or whose family is from Masyaf, who wants to know how Ismailis are told here.

**Arrives** at `/`, or at `/group/<slug>/` from a search engine.

1. In the header, the visitor opens **People**, `/person/`.
2. On `/person/`, two gates stand side by side: "Persons" and "Communities". The visitor opens "Communities". The
   list is in the order of the alphabet, and the page says so.
3. On `/group/<slug>/`, the visitor reads the first account. Its label is the community's own account. The page has
   the green, the switch and the pairs of every other page.
4. Below it, on every screen, stands "Academic consensus". The two have the same width and the same type.
5. The visitor presses a note number and sees that the account comes from the community's own published sources.
6. The visitor opens a place from "Places of this community", for example `/place/<slug>/` of Masyaf.
7. The visitor returns by the line "Back to", goes on by the last pair, or opens the same people in a sister museum
   if that sister is live.

**Leaves with** their people told in full, under a label, from sources they can check.

**What could stop them.** A fear of being told by others: the community's account stands first on its own page. A
wrong name: the names given by others are left to those who use them. A picture of a holy person: none is shown, and
the page says why in one sentence.

### 2.8 A person who looks for their own city, town or village

**Who.** A person who lives in a village that no guidebook names.

**Arrives** at `/search/`, or at `/place/<slug>/` from a search engine.

1. In the header, the visitor opens **Places**, `/place/`.
2. On `/place/`, the visitor types the name in **Name a place**. Or the visitor opens a land, then a governorate,
   then a district, down to the list of villages. This second way needs no script.
3. On `/place/<slug>/`, two gates stand at the top: "What is told" and "What was found". The visitor opens one.
4. The visitor reads which units hold the village: its district, its governorate and its land.
5. The visitor reads "This land in each course", which lists every age and leads to `/course/<age>/<land>/`.
6. The visitor opens the nearest ancient place from "Near here".
7. In the last pair, the visitor opens **By age** and sees what else stood in the land at that time.

**Leaves with** proof that the village is in the museum, and one thing about its land that they did not know.

**What could stop them.** An empty page: a village with no account still has its names, its units, its land's ages and
what is near. The museum writes, "This museum has no account of this place yet." Two villages with one name: the title
adds the district.

## 3. The same journey under hard conditions

The journey used here is 2.8: from the home page to a village, with the switch, the source list and the last pair.

### With no scripts

**Stays.** Every page and every text. The switch Tell / Show / Both: it is three radio buttons and works with styles
alone. The two gates. The alphabet rail, which is text. The way Places, land, governorate, district, village. The
lists A to Z. The locator drawing. The notice before a picture of human remains, which opens and closes.

**Absent.** The search answers. The field still opens `/search/`, without its word, and that page says: "The search
needs a script, and the script is off in this browser, so the word you typed was not looked up. The lists from A to Z
below hold every record." The moving map: `/map/` shows its drawing and the list of lands. The path between two
records on `/pair/`. The theme switch: the page follows the device. The memory of the switch: each new page opens in
"Both".

### On a slow phone connection with late pictures

**Stays.** The text comes first. Every figure keeps its space from the start, with its caption and credit in place,
so nothing on the page moves when the picture comes. The page has no picture as a background.

**Absent.** Only the picture, until it comes. Its alt text stands in its place. Films, sounds and models are asked
for only when the visitor starts them.

### On a low, wide phone screen (740 × 360 and 844 × 390)

**Stays.** Everything stands in one column, as on an upright phone: the two gates of the home page, the north and the
south, and the halves of an object follow each other in turns. The header takes one line and scrolls away with the
page. A figure is never higher than the screen, so its caption can be reached with one short movement.

**Absent.** Two long columns side by side: the screen is too low to compare them. Nothing is fixed to the top or the
foot of the screen.

### On a classroom projector

**Stays.** Two columns side by side. The labels "Told" and "Shown" on the courses, the joint between them, and
underlined links in the text. The visible ring around the control in use.

**Absent.** Any sign that is made by colour alone. No page has a separate form for the projector: the switch does
that work.

### On a large TV from three metres with a remote control

**Stays.** The whole page, set larger, with the text held to a readable width. Every control can be reached with the
arrows and the OK key, in the order of the page. The control in use has a thick ring that can be seen from three
metres. The home page starts with two large gates, so the first press leads somewhere.

**Absent.** Anything that needs a pointer to rest on it. Nothing is hidden behind such a movement on any screen.
Typing with a remote control is slow, so **Places** and the lists A to Z lead to every place without typing.

### With a screen reader

**Stays.** One title, then headings in order. Each course is a section named "Told: <subject>" or "Shown: <subject>".
The switch is read as one group, "What this page shows", with three choices. A text in another script is marked with
its language, so the voice changes. Its reading in Latin letters follows it. A letter on the rail is read as "A, <n>
places" and then "from alep". The accounts of a contested page are read one after the other, each with its label as
its heading.

**Absent.** Folded courses are not read: what the switch folds away is hidden from the voice as well. Ornament has
no name and is not read.

### With the keyboard only

**Stays.** The first press of Tab shows the link "Skip to the first course". Tab reaches the switch once, and the
arrow keys change it. A note number leads to its source, and the browser's Back key returns to the sentence. The
line "Change Tell / Show / Both" before the last pair leads back to the switch.

**Absent.** Key commands of the museum's own. No part of a page holds the keyboard.

### With reduced motion

**Stays.** The switch does the same work: the courses of the other kind are gone at once.

**Absent.** The one movement of this museum, the folding of the courses. Jumps within a page are made at once,
without a glide.

## 4. A journey through painful history

This journey uses the thin slice: what happened at Palmyra in 2015. The page stands under the frame "The destruction
at Palmyra, Aleppo, Bosra, the limestone villages and the Crac des Chevaliers". Its form is the quiet page.

### How the visitor reaches it

1. The visitor is on `/place/palmyra/`, an ordinary page.
2. In "What stands, and what is lost", two sentences say what was destroyed in 2015 and by whom, with the words "an
   armed group". Each sentence has its source.
3. After the two sentences stands a plain link with the subject and the year as its words. The link has no picture
   and no mark of alarm.
4. A visitor who does not want to read it goes on with the place. Nothing on the page asks them to.

A quiet page is never among the three pairs of the home page. The search shows it under its plain title, with no
picture.

### What the visitor sees, in order

The page is `/event/<slug>/`. It has no gold line, no green and no folding. The switch does not stand on it. In
its place the header says: "On this page, telling and evidence stand together."

1. **The joint line,** the title in plain words, the date and the place.
2. **The agreed core.** Dated facts and counted figures, each with who counted or reported it. The museum's own
   verbs are those of the frame: destroyed, blew up, shelled, looted. The one who did it is "an armed group", "the
   army" or "an air strike of <state>", as the report states. A group's stated reasons are not repeated.
3. **The sentence on order:** "The order of these accounts is fixed and says nothing about their weight."
4. **The labelled perspectives** in equal blocks, one above the other, in the order of the frame: Finding of UNESCO;
   Academic consensus; Official position of Syria, dated.
5. **A tension card,** only where one fact is read in two ways. It gives the question, what is agreed, what is open,
   and at least two labelled readings with sources.
6. **What can be shown.** A map, a document, a building. No photograph of the dead, the wounded or the detained. No
   picture of ruins as decoration. No "before and after".
7. **The sources,** in full. A line says that a second reader read the page, and that this reader is an AI model.
8. **The way back.** It names the town and the age that lead to this page, each a plain link: "Back to Palmyra" and
   "Back to the Republic".

### How the visitor leaves

The quiet page has no last pair and no other suggestions. It ends with the way back: to the town or to the age,
whichever the visitor came from. Both are calmer pages. The header stays, so a visitor can leave at any moment.
Nothing asks the visitor to share the page or to react to it.

### What the same form does for the other painful subjects

- **A painful event,** such as Hama in February 1982: the agreed core, the counts with who counted, the accounts,
  then how it is remembered. The page says that the counts differ and gives each one. No organisation is named.
- **A contested land,** the Golan: the status comes first, as the UN and each side state it. Every map carries the
  same note.
- **The war in Syria since 2011:** dated facts and UN figures, then the perspectives. The page says: "This museum
  names an armed group of the modern period only if it became a government, an army or a legal party, or signed a
  published agreement with a state, and no official list of terrorist organisations holds it. For every other group it
  tells what was done, where, when and to whom."

### Framed pages that are not quiet

These pages have labelled accounts too, in the full look of the museum, with the switch and the last pair.

- **A community's own strand:** the community's own account stands first, and the academic account below it.
- **Belief and history,** such as the head of John the Baptist: each account stands under its label. No picture of a
  prophet is shown.
- **Difference inside Islam,** such as Siffin: Sunni sources first, then the academic view, then each other account.
- **Collections and remains,** such as the finds of Dura-Europos: what each holder states stands in the agreed core;
  then the academic view, then the official position of Syria. Human remains are told in words.

## 5. Journeys between museums

### Out: from Syria to a subject's home museum

A shared subject has one home museum. The Ayyubids ruled here, and the registry gives them Egypt's museum as their
home.

1. The visitor is on `/course/<slug>/`, "Crusaders, Zengids and Ayyubids", and opens the Ayyubids.
2. On `/state/<slug>/`, the page is short. It gives the name, the years and one paragraph on what this state did in
   Syria, with the places and monuments of this museum that belong to it.
3. A notice says: "The whole account of this subject belongs to the museum of Egypt. This page says what it did in
   Syria."
4. If Egypt's museum is live, the notice ends with the link "Read the full record at the museum of Egypt". It opens
   Egypt's page of the subject.
5. If it is not live, the notice has no link. The short page stands alone and still ends with the last pair.

A record that islam.museum owns works the same way, with the words "Kept by islam.museum".

### In: from a sister museum to Syria

The Umayyad caliphate has its home here, because Damascus was its centre.

1. A visitor of a sister museum reads that museum's short page and opens its link to this one.
2. The link is `https://syria.islam.museum/state/<slug>/`. The class word is the same in every museum.
3. The page opens like any record page. Its joint line and its first light course explain where the visitor is.
4. The last pair leads on: **By place** to Damascus, **By age** to "The coming of Muslim rule and the Umayyad
   caliphate at Damascus".

A link to an alphabet arrives at `/topic/<slug>/` and is sent on at once to `/script/<slug>/`, the alphabet's one
page here.

**The rule for both.** A sister that is not live yet is not linked. Links to sisters stand only in the footer and on
shared subjects.

## 6. What the museum never asks of a visitor

- **No account.** There is nothing to sign in to.
- **No cookie banner,** because the museum sets no cookies.
- **No tracking.** What a visitor types in the search is not sent to the museum: the words stand behind the sign # of
  the address, and a browser keeps that part. The chosen theme and the choice of the switch stay on the visitor's
  device.
- **One honest exception, said on the page** `/about/privacy/`: the host of the site adds one script to each page,
  `/.webmcp/bridge.js`. Without scripts, a typed word is not sent at all.
- **No AI at run time.** The texts were written before, from named sources, and each says by whom and when. Nothing
  a visitor does starts a model.
- **No dead end.** Every page ends with the last pair, By place and By age. A quiet page ends with the way back to
  the town or the age that the visitor came from. A wrong address gets the page "No stone here", with the search and
  the lists.
- **No demand.** No page asks a visitor to rate, to share, to subscribe or to stay.
