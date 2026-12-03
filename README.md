# Simple Calculator

A small calculator that runs in the browser, built with plain HTML, CSS and JavaScript. No installs, no libraries, no internet needed.

## How to run

1. Unzip `simple-calculator.zip`.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).

## Features

- Addition, subtraction, multiplication and division
- Percent (`%`), sign change (`+/−`), decimal point, backspace and clear
- Chained operations (for example `2 + 3 × 4` is worked out left to right: `(2 + 3) × 4 = 20`)
- Divide-by-zero message instead of a crash
- Rounds floating-point noise, so `0.1 + 0.2` shows `0.3`
- Works with mouse, touch and keyboard

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0`–`9`, `.` | Enter numbers |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Calculate |
| `%` | Percent |
| `Backspace` | Delete last digit |
| `Esc` or `Delete` | Clear all |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and calculator keys |
| `style.css` | Layout and colours |
| `script.js` | Calculator logic and keyboard handling |
| `README.md` | This file |

## Notes

The calculator evaluates one operation at a time, like a basic pocket calculator, so it does not apply operator precedence.
