const lengthSlider = document.getElementById('character-length');
const lengthValue = document.querySelector('.character-counter');
const passwordDisplay = document.querySelector('.password-preview-text');
const bars = document.querySelectorAll('.password-strength-scale-element');
const strengthLabel = document.querySelector('.password-strength-status');
const strengthContainer = document.querySelector('.password-preview-strength-container');
const strengthStatusContainer = document.querySelector('.password-strength-status-container')
const copyPasswordBtn = document.querySelector(".btn-copy");
const generateBtn = document.querySelector(".generate-password-button");

    lengthSlider.addEventListener('input', () => {
      lengthValue.textContent = lengthSlider.value;
    });

    generateBtn.addEventListener("click", () => {
      const length = parseInt(lengthSlider.value);
      const useUpper = document.querySelector('.uppercase').checked;
      const useLower = document.querySelector('.lowercase').checked;
      const useNumbers = document.querySelector('.numbers').checked;
      const useSymbols = document.querySelector('.symbols').checked;

      const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const lower = 'abcdefghijklmnopqrstuvwxyz';
      const numbers = '0123456789';
      const symbols = '!@#$%^&*()_+[]{}|;:,.<>?';

      let chars = '';
      if (useUpper) chars += upper;
      if (useLower) chars += lower;
      if (useNumbers) chars += numbers;
      if (useSymbols) chars += symbols;

      if (!chars) {
        passwordDisplay.textContent = 'P4$5W0rD!';
        return;
      }

      let password = '';
      for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
      }

      passwordDisplay.textContent = password;
      passwordDisplay.style.color = "white";
      updateStrength(length, useUpper, useLower, useNumbers, useSymbols);
    });

    copyPasswordBtn.addEventListener("click", () => {
      const text = passwordDisplay.textContent;
      navigator.clipboard.writeText(text).then(() => {
        
      });
    });

    function updateStrength(length, upper, lower, numbers, symbols) {
  let score = 0;
  if (length >= 12) score++;
  if (upper) score++;
  if (lower) score++;
  if (numbers) score++;
  if (symbols) score++;

  strengthStatusContainer .classList.remove('too-weak', 'weak', 'medium', 'strong');

  if (score === 0 || score === 1) {
    strengthStatusContainer.classList.add('too-weak');
    strengthLabel.textContent = 'TOO WEAK!';
  } else if (score === 2) {
    strengthStatusContainer.classList.add('weak');
    strengthLabel.textContent = 'WEAK';
  } else if (score === 3) {
    strengthStatusContainer.classList.add('medium');
    strengthLabel.textContent = 'MEDIUM';
  } else if (score >= 4) {
    strengthStatusContainer.classList.add('strong');
    strengthLabel.textContent = 'STRONG';
  }

  bars.forEach((bar, index) => {
    bar.classList.toggle('active', index < score);
  });
}
