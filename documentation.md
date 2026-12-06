# Features

- Centralized layout tokens and theme hooks
- Decoupled, schema-driven data stores
- Fixed multi-state Navbar complete with an automated class-driven Theme Switcher

**Proposed Changes**

- New project name
- Hero image too big
- Change theme

**Suggested features**

- Implement a Writing section

## Hero Section

 **Bugs**

- title lacks clarity 
- fails to capture user's attention

## Projects Section

- Visual projects presentation lacks sauce

## About Section

- positioned above projects 

**Fix**

- place About section below projects section - success

## Writing Section

**Problem 1**

Articles need to become data the UI can consume. They should be discovered automatically, validated, sorted and filtered without a single React component knowing about individual files.

**Tasks**

- split the metadata block from the body - frontmatter.js
- estimate reading time - readingTime.js
- validate, build and sort articles - articles.js
- discover files and expose query functions - writing.js
- test for pure logic - writing-test.js

**Design decisions**

1. The filename becomes the slug - storing the slug inside the file too would let the two disagree and result in a URL that does not match the file being edited. The trade off is that renaming a file changes its URL.
2. The code is split in 2 on purpose - *articles.js* is a pure function: files go in articles come out, and it knows nothing about Vite. *writing.js* is a thin wrapper around *import.meta.glob*. Splitting them is what makes the tests possible
3. *import.meta.glob* is a build-time macro, not a runtime call - vite rewrites it into an object mapping each matching path to its content. With eager: true, the text is bundled directly into the JS. With query: '?raw' the file arrives as a string instead of being parsed as a module. That's why adding a .md file requires no code change
4. Bad articles are skipped and reported, not fatal - a typo in one article's date shouldn't white-screen the whole section. In dev you get a console warning listing exacly what's wrong. The trade-off is that in production a broken article silently doesn't appear.
5. Drafts show in dev only - *status: draft* articles appear while you run a local server so you can preview them and are always excluded from production builds. *import.meta.env.DEV* is replaced with a literal false at build time so that is guaranteed by the build and not by a runtime check

**Problem 2**

The site is one page with anchor links. To have /writing and /writing/some-articles it needs a router and every existing link and behaviour that assumed one page has to keep working

**Design decisions**

1. Link and not <a> - <a> makes the browser reload the whole page. Link changes the URL and swaps components with no reload so the theme, scroll state and loaded JS all survive. The trade-off is that you take over jobs the browser used to do, such as scrolling, which is why ScrollManager exists
2. Why /#about and not #about: #about means the element is on this page which only exists on the home page. /#about means go home then scroll from there.
3. Code splitting tells vite to put writing pages in separate files that download only when visited.