const generatePassword = require("generate-password");

function makePassword() {
  const password = generatePassword.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true,
  });
  return password;
}

console.log("Generated password:", makePassword());
