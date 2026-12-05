# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 1: [November 30, 2026]
- **User story:** #1 View Latest Announcements
- **What I asked:**If i needed to create assets folder for my images and shared my project structure. 
- **What the AI suggested:** Keeping assets at the project root.
- **What I changed or rejected, and why:** I kkep my existing assets and pages structure at the root so images stay organized and load across pages.
- **How I tested it:** AC1 passed (5 newest announcements displayed). AC2 passed (title, short description and date shown). AC3 failed(modal opened on click and closed).
- **What I learned:** Relative paths keep image image folders organized across root and subfolder pages.


## Entry 2: [November 30, 2026]
- **User story:** US1: Homepage Html skeleton and modal structure
- **What I asked:** To start UI at homepage
- **What the AI suggested:** Provided an initial index.html with header, navigations , dashboard container and a modal.
- **What I changed or rejected, and why:** checked the markup against my UI mockup and waited for the css steps for the hero background image rather than adding inline styles.
- **How I tested it:** AC1 passed(5 newest announcements rendered). AC2 passed(title, short description and date visible). AC3 passed(modal opened on click and closed).
- **What I learned:** matching HTML IDs early makes DOM rendering and modal wiring straightforward.

## Entry 3: [November 30, 2026]
- **User story:** US1: Layout, Hero Campus gate background and branding
- **What I asked:** The background image of campus-hero.
- **What the AI suggested:** check for spelling if matches filenames.
- **What I changed or rejected, and why:** Logo ai provided, so it matches NBSC logo.
- **How I tested it:** AC1 passed(5 newest announcements rendered). AC2 passed(title, short description and date displayed). AC3 passed(modal opened on click and closed).
- **What I learned:**


## Entry 4: [December 3, 2026]
- **User story:** US1: Seeding, Sorting top 5 Announcements & Modal Logic.
- **What I asked:** I agreed to implement javaScript Logic after setting up the Html and Css.
- **What the AI suggested:** Default announcements in local storage, sort newest-first, show the top 5 items. display title title date, short description. open, close the details modal.
- **What I changed or rejected, and why:** I keep commented functions and local storage persistence so announcements stay saved across refreshes.
- **How I tested it:** AC1 passed (Announcements sorted, newest first). AC2 passed (title, short description date shown on each item). AC3 passed (modal opened with full deatails on click and closed via close button).
- **What I learned:** Sorting YYYY-MM-DD strings descending and slicing to 5 items enforces the top 5 list limit cleanly.

## Entry 5: [Decemeber 3, 2026]
- **User story:** US1: Layout Alignment for my Homepage
- **What I asked:** I shared my UI screenshots so the layout and modal matched my design.
- **What the AI suggested:** AI aligned the Homepage preview with my reference UI.
- **What I changed or rejected, and why:** used my reference UI screenshots as the strict guide for card layout and modal structure before moving past US1.
- **How I tested it:** AC1 passed(5 newest item shown). AC2 passed(title, short description and date displayed). AC3 passed.
- **What I learned:** Checking every acceptance criterion against the UI mockup confirms US1 is solid before starting US2.


## Entry 6: [December 5, 2026]
- **User story:** US2 Admin Announcements & Homepage Integration
- **What I asked:** How to fix the announcement modal not opening when clicked on the homepage, resolve the duplicate declaration error and widen the Latest Announcements column while making Quick Links more compact.
- **What the AI suggested:**removing duplicate announcement logic from script.js to share and updating  with a single-column and non-wrapping dates.
- **What I changed or rejected, and why:** Removed the duplicate rule in the CSS that was overriding the updated grid proportions, and deleted the redundant announcement functions in script.js  so announcements.js acts as the single source of truth without variable conflicts.
- **How I tested it:** AC1: passed (top/newest announcements shown cleanly without duplicate script errors). AC2: passed (wider Latest Announcements column, compact Quick Links, and single-line dates). AC3: passed (modal opens with full details and closes properly).
- **What I learned:** Loading two scripts that declare the same global identifiers or use different keys causes syntax errors and data mismatches.


## Entry 7: [December 6, 2026]
- **User story:** US2 Homepage Short Excerpt, Date Sorting, and Admin Controls
- **What I asked:** How to display only a short preview display of announcements on homepage.
- **What the AI suggested:** Add getShortDescription() to truncate homepage while keeping the full details.
- **What I changed or rejected, and why:** Replace the duplicate blocks with the consolidated version and added the button in so admin posting and deletion can be tested cleanly without manually clearing localStorage.
- **How I tested it:** AC1: passed (newest-first date sorting and clean feed). AC2: passed (short description on homepage cards). AC3: passed(full details in modal and working admin delete/reset controls).
- **What I learned:** Separating preview formatting from the stored body field keeps the data model simple while improving dashboard readability, and consolidating event listeners prevents double rendering across pages.

## Entry 8: []
- **User story:**
- **What I asked:**
- **What the AI suggested:**
- **What I changed or rejected, and why:**
- **How I tested it:**
- **What I learned:**

## Entry 9: []
- **User story:**
- **What I asked:**
- **What the AI suggested:**
- **What I changed or rejected, and why:**
- **How I tested it:**
- **What I learned:**

## Entry 10: []
- **User story:**
- **What I asked:**
- **What the AI suggested:**
- **What I changed or rejected, and why:**
- **How I tested it:**
- **What I learned:**

