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

*Objective*

Add a Writing section without compromising the architecture and design of the current application.

**Process*

1. *Understand* - Explain current application's functionalities
2. *Plan* - Identify files and components
3. *Implement* - Write the code
4. *Test* - Verify the feature works
5. *Review* - Explain what works, how it works and relevant edgecases

**Stage 1: Understand**

*current tech stack*

- Vite - development environment and build tool
- React - component-based UI library
- JavaScript - logic
- Tailwind CSS - styling

*Understand how the current stack is organized in the application*

*findings*

- uses single-page architecture
- content is centralized in `src/data/portfolioData.json`
- page is composed of independent sections
- contains reusable components
- theme uses a custom context and local storage
- design system uses a deep forest background, off-white typography and lime accents
- uses TailwindCSS v4 and React 19

*conclusion*

Cannot immediately introduce a separate blogging framework. Investigate whether to extend existing single-page architecture while giving individual articles their own URLs.

*architecture*
 
- App.jsx - renders all homepage sections
- Navbar.jsx - uses anchor links
- Section.jsx - provides reusable section layout
- SectionHeader.jsx - provides consistent section headings
- portfolioData.jsx - holds all presentation content
- index.css - defines design tokens and global styles
- main.jsx - initializes React and ThemeProvider

*Concerns*

Current application does not have a routing system. Sections are rendered using anchor links.

*proposed features*

1. Implement  3 routes

|  URL  |  Purpose  |
|  ---  |  -----  |
|  /  |  Homepage  |
|  /writing  |  writing index  |
|  /writing/:slug  |  individual article  |

Use  React Router to manage routes

**2. Stage 2 Plan**

Before writing the Writing components, I should introduce routing.

*implementation*

1. create new branch
2. install react-router


