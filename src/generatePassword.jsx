function generatePassword({ length, uppercase, lowercase, number, symbols }) {
  let generatedPassword = "";
  const lowerCaseValues = "abcdefghijklmnopqrstuvwxyz";
  const upperCaseValues = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberValues = "0123456789";
  const specialCharacters = "!@#$*";

  while (generatedPassword.length < length) {
    if (uppercase) {
      let random = Math.floor(Math.random() * 26);
      generatedPassword += upperCaseValues.charAt(random);
    }
    if (lowercase) {
      let random = Math.floor(Math.random() * 26);
      generatedPassword += lowerCaseValues.charAt(random);
    }
    if (number) {
      let random = Math.floor(Math.random() * 10);
      generatedPassword += numberValues.charAt(random);
    }
    if (symbols) {
      let random = Math.floor(Math.random() * specialCharacters.length);
      generatedPassword += specialCharacters.charAt(random);
    }
  }
  return generatedPassword.slice(0, length);
}

export default generatePassword;
