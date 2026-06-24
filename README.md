# TODO App

A clean todo list web application built with vanilla HTML, CSS, and JavaScript. It lets you add tasks, mark tasks as done, label importance, filter by status, and store tasks in localStorage.

## Features

- Add new tasks to your list
- Prevent empty tasks and duplicate task names
- Mark tasks as complete with checkboxes
- Mark tasks as important or not important
- Filter tasks by important, not important, done, or not done
- Remove tasks from the list
- Prompt to load previously saved tasks from localStorage on page load
- Double-click anywhere on the page to toggle dark mode
- Visual feedback for completed tasks with strikethrough text
- Category buttons with CSS accent dots and hover states
- Custom favicon linked in the page head
- Clean, modern UI with responsive layout and gradient backgrounds
- Responsive design for mobile and desktop
- No dependencies; pure frontend implementation

## Interface

The app features a clean interface with:

- A soft gradient background for light mode and a darker theme for dark mode
- Card-style task composer, category filters, and todo display area
- Smooth animations and hover effects
- Teal primary accents with category-specific filter colors
- A small SVG favicon for browser tabs
- Empty-state message when there are no tasks

## Tech Stack

- **HTML5** - Structure
- **CSS3** - Styling with custom properties (CSS variables)
- **Vanilla JavaScript** - Functionality

## Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in your web browser

Or simply:
```bash
xdg-open index.html
```

### Using a Local Server (Recommended)

For best results, serve the files using a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000/index.html` in your browser.

## Project Structure

```
todo_website/
├── assets/
│   └── favicon.svg # Browser tab icon
├── index.html    # Main HTML structure
├── style.css     # All styles and theming
├── script.js     # Todo functionality
└── README.md     # This file
```

## Usage

1. Type your task in the input field
2. Click the "Add" button
3. Your task appears in the list below
4. Click the checkbox to mark it as done or not done
5. Use the importance buttons on a task to label it as important or not important
6. Use the category buttons to filter the list
7. Use "remove" to delete a task from the currently displayed list
8. Refreshing the page shows a modal that lets you load saved tasks or start empty
9. Double-click anywhere on the page to toggle dark mode

## Customization

### Theming

Edit the CSS variables in `style.css` to change the color scheme:

```css
:root {
    --ink: #1f2430;           /* Primary text color */
    --muted: #697386;        /* Secondary text color */
    --line: #d9e1e8;          /* Border color */
    --paper: #ffffff;         /* Background color */
    --soft: #f5f7fb;          /* Soft background */
    --accent: #157f72;        /* Primary accent (green) */
    --accent-dark: #0f665c;   /* Darker accent */
    --danger: #c4513f;        /* Error/warning color */
}
```

## Data Storage

- Todos are saved in `localStorage` under the key `todos`
- Theme preference is stored in `localStorage` under the key `dark-mode`
- On page load, if saved todos exist, the app shows a modal with two options:
    - **Load saved todos**: loads and renders saved tasks
    - **Start empty**: leaves the current in-memory list empty

## Notes

- Dark mode toggling is implemented and preference is written to localStorage when toggled.
- The current dark-mode load check in `script.js` expects a value with a trailing space (`enabled `), so previously saved `enabled` may not auto-apply dark mode on reload.
- Task updates (done/important/not important/remove while filtering) currently update the in-memory list; not every interaction re-saves to localStorage.

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome for Android)

## License

This project is open source and available for personal and commercial use.

## Credits

Designed and built with vanilla web technologies. No frameworks or libraries used.
