// Exercice 4: Générateur de mots de passe aléatoires
// Assurez-vous d'avoir installé: npm install generate-password

const generatePassword = require('generate-password');

// Créer une fonction qui génère un mot de passe aléatoire
function generateRandomPassword() {
  const password = generatePassword.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    excludeAmbiguous: true
  });
  
  console.log('Mot de passe généré:', password);
  return password;
}

// Appeler la fonction
generateRandomPassword();
