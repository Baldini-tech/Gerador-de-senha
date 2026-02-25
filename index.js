const passwordField = document.getElementById('password');
const copyBtn = document.getElementById('copy');
const lengthInput = document.getElementById('length');
const generateBtn = document.getElementById('generate');
const strengthText = document.getElementById('strength');

function generatePassword(length) {
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{};:,.<>?';
  const all = lower + upper + numbers + symbols;
  console.log('Caracteres disponíveis:', all);

  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * all.length);
    password += all[randomIndex];
  }

  console.log('Password gerada:', password);
  return password;
}

function checkStrength(password) {
  if (password.length < 8) return 'Fraca';
  if (password.length < 12) return 'Média';
  return 'Forte';
}

generateBtn.addEventListener('click', () => {
  const length = parseInt(lengthInput.value);
  const password = generatePassword(length);
  console.log('Gerando senha com comprimento:', length);
  passwordField.value = password;
  strengthText.textContent = `Força: ${checkStrength(password)}`;
  console.log('Força da senha:', checkStrength(password));
});

copyBtn.addEventListener('click', () => {
  if (!passwordField.value) return;
  navigator.clipboard.writeText(passwordField.value);
  copyBtn.textContent = 'Copiado!';
  setTimeout(() => copyBtn.textContent = 'Copiar', 1500);
  console.log('Senha copiada para a área de transferência:', passwordField.value);
});
