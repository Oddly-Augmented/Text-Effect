# Text-Effect

A lightweight, interactive text animation effect that makes words jitter and wiggle with smooth transforms and glowing colors. Perfect for adding dynamic personality to web pages.

## Features

✨ **Smooth Jitter Animation** – Letters wobble with randomized movement and rotation

🌈 **Multiple Color Modes** – Yellow, Red, Blue, Green, Purple, and Rainbow options

💫 **Glowing Text** – Dynamic glow effects with customizable blur and intensity

⚙️ **Fully Configurable** – Adjust animation speed, movement range, and delays via CSS variables

🎯 **Per-Character Randomization** – Each letter gets unique timing and motion parameters

📱 **Responsive** – Works seamlessly on all screen sizes

## Demo

The project includes a storybook-style demo with example sentences featuring different text effect styles:

- Yellow Dog (yellow with glow)
- Red Fox (red with glow)
- Blue Star (blue with glow)
- Rainbow Bird (multi-colored with subtle glow)

## Quick Start

### Basic HTML

```html
<span class="jitter-text jitter-text-yellow" data-text="Your Text">Your Text</span>
<script src="script.js"></script>
<link rel="stylesheet" href="style.css" />
```

### CSS Classes

**Color variants:**
- `.jitter-text-yellow` – Golden yellow with warm glow
- `.jitter-text-red` – Vibrant red
- `.jitter-text-blue` – Bright blue
- `.jitter-text-green` – Fresh green
- `.jitter-text-purple` – Vivid purple
- `.jitter-text-rainbow` – Each letter cycles through rainbow colors

### JavaScript

Include `script.js` at the bottom of your HTML. It automatically processes all `.jitter-text` elements on page load.

```html
<script src="script.js"></script>
```

## Customization

All animation parameters are controlled via CSS variables on the `.jitter-text` class:

```css
.jitter-text {
  /* Movement range (in pixels) */
  --jitter-x-min: -1px;
  --jitter-x-max: 1px;
  --jitter-y-min: -1px;
  --jitter-y-max: 1px;

  /* Rotation range (in degrees) */
  --jitter-rot-min: -1deg;
  --jitter-rot-max: 1deg;

  /* Animation speed (seconds) */
  --dur-min: 0.10s;
  --dur-max: 0.26s;

  /* Delay between letter animations (seconds) */
  --delay-min: 0s;
  --delay-max: 0.30s;

  /* Base text color */
  --text-color: #ffd84d;

  /* Glow effect configuration */
  --glow-blur-1: 1px;
  --glow-blur-2: 3px;
  --glow-alpha-1: 0.45;
  --glow-alpha-2: 0.18;
}
```

### Example: More Intense Jitter

```css
.jitter-text.intense {
  --jitter-x-min: -3px;
  --jitter-x-max: 3px;
  --jitter-y-min: -3px;
  --jitter-y-max: 3px;
  --jitter-rot-min: -5deg;
  --jitter-rot-max: 5deg;
}
```

## How It Works

### JavaScript (`script.js`)

1. Reads CSS variables from each `.jitter-text` element
2. Splits text into individual character spans
3. Generates random animation parameters for each letter:
   - Duration, delay, and movement offsets
   - Four keyframe positions (x1-x4, y1-y4, r1-r4)
   - Colors for rainbow mode
4. Applies parameters as inline styles

### CSS Animation (`style.css`)

- Uses `@keyframes randomJitter` to animate between random positions
- Applies `text-shadow` for glowing effect
- `currentColor` ensures glow matches letter color
- `will-change: transform, text-shadow` optimizes performance

## File Structure

```
Text-Effect/
├── index.html    – HTML structure and demo content
├── script.js     – Animation initialization and randomization logic
├── style.css     – Styles, animations, and color themes
└── README.md     – This file
```

## Browser Support

Works in all modern browsers supporting:
- CSS Custom Properties (CSS Variables)
- CSS `color-mix()` function
- CSS Grid/Flexbox
- ES6 JavaScript (arrow functions, template literals)

## Performance

- Lightweight (~4 KB CSS + JS combined)
- Optimized with `will-change` hints
- No external dependencies
- Minimal repaints with transform-based animations

## License

Open source. Feel free to use, modify, and share!

## Contributing

Have ideas for improvements? Feel free to fork and experiment!
