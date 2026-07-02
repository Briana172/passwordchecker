// --- STRENGTH CHECKER LOGIC ---
const checkerInput = document.getElementById('checker-input');
const strengthBar = document.getElementById('strength-bar');
const strengthLabel = document.getElementById('strength-label');
const feedbackList = document.getElementById('feedback-list');

checkerInput.addEventListener('input', () => {
  const val = checkerInput.value;
  let score = 0;
  let feedback = [];

  if (!val) {
    updateUI(0, 'Empty', '#d8dadd', []);
    return;
  }

  // Check criteria
  if (val.length >= 8) score++; else feedback.push('Make it at least 8 characters long');
  if (/[A-Z]/.test(val)) score++; else feedback.push('Add an uppercase letter');
  if (/[0-9]/.test(val)) score++; else feedback.push('Add a number');
  if (/[^A-Za-z0-9]/.test(val)) score++; else feedback.push('Add a special character');

  const statuses = [
    { label: 'Very Weak', color: '#ffb7b2' },  // Soft Pastel Red
    { label: 'Weak', color: '#ffdac1' },       // Soft Pastel Orange
    { label: 'Medium', color: '#e2f0cb' },     // Soft Pastel Yellow-Green
    { label: 'Strong', color: '#b5ead7' },     // Pastel Mint
    { label: 'Very Strong', color: '#88d8b0' } // Slightly darker mint
  ];

  const currentStatus = statuses[score];
  const percentage = (score / 4) * 100;

  updateUI(percentage, currentStatus.label, currentStatus.color, feedback);
});

function updateUI(percent, text, color, feedback) {
  strengthBar.style.width = percent + '%';
  strengthBar.style.backgroundColor = color;
  strengthLabel.textContent = text;
  strengthLabel.style.color = color === '#d8dadd' ? '#9ca3af' : color;
  
  feedbackList.innerHTML = '';
  feedback.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    feedbackList.appendChild(li);
  });
}


// --- GENERATOR LOGIC ---
const generateBtn = document.getElementById('generate-btn');
const generatorOutput = document.getElementById('generator-output');
const generatorSuggestion = document.getElementById('generator-suggestion');

generateBtn.addEventListener('click', () => {
  const lengthInput = document.querySelector('input[name="length"]:checked');
  const typeInput = document.querySelector('input[name="type"]:checked');
  
  if (!lengthInput || !typeInput) return;

  let length = parseInt(lengthInput.value);
  const type = typeInput.value;
  
  const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';
  
  let charset = letters + numbers;
  if (type === 'symbols') charset += symbols;

  // Process suggestion safely
  let suggestion = generatorSuggestion.value.trim();
  
  // Clean suggestion based on chosen rules (e.g., strip symbols if 'alphanumeric' is selected)
  if (type === 'alphanumeric') {
    suggestion = suggestion.replace(/[^A-Za-z0-9]/g, '');
  } else {
    // Just remove whitespace spaces
    suggestion = suggestion.replace(/\s+/g, '');
  }

  // If suggestion length exceeds targeted generation length, dynamically expand target length
  if (suggestion.length >= length) {
    length = suggestion.length + 4; // Pads 4 extra characters for custom long phrases
  }

  let password = suggestion;
  const remainingLength = length - suggestion.length;

  // Complete remaining layout with random character fills
  for (let i = 0; i < remainingLength; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    // Mix randomly alternating positions (some characters at the start, some at the end)
    if (Math.random() > 0.5) {
      password = charset[randomIndex] + password;
    } else {
      password = password + charset[randomIndex];
    }
  }

  generatorOutput.value = password;
  
  // Visual feedback for auto-copying to clipboard
  generatorOutput.select();
  try {
    document.execCommand('copy');
    const originalPlaceholder = generatorOutput.placeholder;
    generatorOutput.placeholder = "Copied to clipboard! ✨";
    setTimeout(() => {
      generatorOutput.placeholder = originalPlaceholder;
    }, 2000);
  } catch (err) {
    // Silently fail if copy isn't supported by browser setup
  }
});