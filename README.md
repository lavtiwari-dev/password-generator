# Password Generator

A simple, clean, and responsive web application that generates secure passwords and allows users to copy them to their clipboard. Built as a portfolio project.

## Features

- Generate random passwords with customizable lengths (6–20 characters).
- Choose character types to include:
  - Uppercase letters
  - Lowercase letters
  - Numbers
  - Symbols
- Live password strength indicator (Weak, Medium, Strong).
- One-click copy to clipboard with a small confirmation message.
- Input validation (prevents generation if no character types are selected).

## Tech Stack

- **HTML5**: semantic structure.
- **CSS3**: minimal, responsive styling without frameworks.
- **JavaScript (ES6+)**: logic for generation, strength evaluation, and clipboard interaction.

## How to run locally

This project doesn't require any build tools or local servers. You can run it directly in your browser:

1. Clone or download this repository.
2. Open the project folder.
3. Double-click on `index.html` to open it in your default web browser.

## Password Strength Logic

The password strength is determined by a simple point-based scoring system (from 0 to 5) based on the password's length and character variety.

**Points are awarded as follows:**
- **+1 point** if the password is longer than 8 characters.
- **+1 point** if the password is 14 characters or longer.
- **+1 point** if it contains **both** uppercase and lowercase letters.
- **+1 point** if it contains at least one number.
- **+1 point** if it contains at least one symbol.

**Strength Categories:**
- **Weak:** Score of 0, 1, or 2 (e.g., a short password with only lowercase letters).
- **Medium:** Score of 3 or 4 (e.g., a 10-character password with letters and numbers, but no symbols).
- **Strong:** Perfect score of 5 (e.g., a 14+ character password that includes upper, lower, numbers, and symbols).

## Future Improvements

- Add an option to exclude similar characters (e.g., `i`, `l`, `1`, `L`, `o`, `0`, `O`).
- Keep track of password generation history during the session.
- Add light/dark mode toggling.
