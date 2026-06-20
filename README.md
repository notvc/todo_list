# TODO App

A simple, elegant todo list web application built with vanilla HTML, CSS, and JavaScript.

## Features

- Add new tasks to your list
- Mark tasks as complete with checkboxes
- Visual feedback for completed tasks (strikethrough text)
- Clean, modern UI with gradient background
- Responsive design for mobile and desktop
- No dependencies — pure frontend implementation

## Screenshot

The app features a clean interface with:
- A gradient background in soft blues and whites
- Card-based task composer and display areas
- Smooth animations and hover effects
- Green accent color scheme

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
├── index.html    # Main HTML structure
├── style.css     # All styles and theming
├── script.js     # Todo functionality
└── README.md     # This file
```

## Usage

1. Type your task in the input field
2. Click the "Add" button
3. Your task appears in the list below
4. Click the checkbox to mark it as done/undone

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
