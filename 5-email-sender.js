// Exercice 5: Envoyeur d'emails avec Nodemailer
// Assurez-vous d'avoir installé: npm install nodemailer

const nodemailer = require('nodemailer');

// IMPORTANT: Remplacez les informations suivantes avec vos propres données
// N'oubliez pas de supprimer vos informations personnelles avant de partager sur GitHub!

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'votre_email@gmail.com',        // Remplacez avec votre email
    pass: 'votre_mot_de_passe_app'        // Remplacez avec votre mot de passe d'application
  }
});

const mailOptions = {
  from: 'votre_email@gmail.com',          // Remplacez avec votre email
  to: 'destinataire@example.com',         // Remplacez avec l'email du destinataire
  subject: 'Test Email from Node.js',
  text: 'Ceci est un email de test envoyé depuis Node.js!'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Erreur lors de l\'envoi de l\'email:', error);
  } else {
    console.log('Email envoyé avec succès:', info.response);
  }
});

// Note: Pour utiliser Gmail, vous devez:
// 1. Activer l'authentification à deux facteurs
// 2. Générer un mot de passe d'application: https://myaccount.google.com/apppasswords
// 3. Utiliser ce mot de passe à la place de votre mot de passe Gmail réel
