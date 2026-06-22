# TODO App

A clean todo list web application built with vanilla HTML, CSS, and JavaScript. It lets you add tasks, mark them as done, label importance, filter by status, and switch between light and dark themes.

## Features

- Add new tasks to your list
- Prevent empty tasks and duplicate task names
- Mark tasks as complete with checkboxes
- Mark tasks as important or not important
- Filter tasks by important, not important, done, or not done
- Remove tasks from the list
- Double-click the page to toggle dark mode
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
double click index.html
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

Then open `http://localhost:8000` in your browser.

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
5. Use the importance buttons on a task to label it
6. Use the category buttons to filter the list
7. Double-click anywhere on the page to toggle dark mode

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
