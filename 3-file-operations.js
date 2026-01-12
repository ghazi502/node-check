// Exercice 3: Créer et lire des fichiers
const fs = require('fs');

// Première partie: Créer un fichier "welcome.txt" avec "Hello Node"
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) {
    console.error('Erreur lors de la création du fichier:', err);
    return;
  }
  console.log('Fichier welcome.txt créé avec succès');
  
  // Deuxième partie: Lire et afficher le contenu du fichier
  fs.readFile('welcome.txt', 'utf8', (err, data) => {
    if (err) {
      console.error('Erreur lors de la lecture du fichier:', err);
      return;
    }
    console.log('Contenu de welcome.txt:', data);
  });
});
