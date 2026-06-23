// Character sets
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

// DOM elements
const lengthSlider = document.getElementById('length-slider');
const lengthDisplay = document.getElementById('length-display');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');
const passwordOutput = document.getElementById('password-output');
const copyBtn = document.getElementById('copy-btn');
const copyMessage = document.getElementById('copy-message');
const strengthDisplay = document.getElementById('strength-display');

// Update length display when slider moves
lengthSlider.addEventListener('input', () => {
    lengthDisplay.textContent = lengthSlider.value;
});

// Generate password
function generatePassword() {
    let charset = '';
    let password = '';
    
    // Build the character set based on selected options
    if (uppercaseEl.checked) charset += uppercaseChars;
    if (lowercaseEl.checked) charset += lowercaseChars;
    if (numbersEl.checked) charset += numberChars;
    if (symbolsEl.checked) charset += symbolChars;

    // Check if at least one option is selected
    if (charset === '') {
        alert('Please select at least one character type.');
        return;
    }

    const length = parseInt(lengthSlider.value);
    
    // Create random password
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }

    passwordOutput.value = password;
    updateStrength(password);
}

// Evaluate and display password strength
function updateStrength(password) {
    let score = 0;

    // Calculate score based on length and variety
    if (password.length > 8) score++;
    if (password.length >= 14) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    // Update UI based on score
    strengthDisplay.className = '';
    if (score < 3) {
        strengthDisplay.textContent = 'Weak';
        strengthDisplay.classList.add('strength-weak');
    } else if (score < 5) {
        strengthDisplay.textContent = 'Medium';
        strengthDisplay.classList.add('strength-medium');
    } else {
        strengthDisplay.textContent = 'Strong';
        strengthDisplay.classList.add('strength-strong');
    }
}

// Copy to clipboard
function copyToClipboard() {
    const password = passwordOutput.value;
    
    if (!password) {
        return;
    }

    // Modern clipboard API
    navigator.clipboard.writeText(password).then(() => {
        // Show confirmation message
        copyMessage.classList.remove('hidden');
        
        // Hide it after 2 seconds
        setTimeout(() => {
            copyMessage.classList.add('hidden');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy password: ', err);
        alert('Failed to copy password.');
    });
}

// Event listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Generate an initial password on page load
generatePassword();
