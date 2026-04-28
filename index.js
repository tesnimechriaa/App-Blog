const express = require('express');
const database = require('./src/database/db.config');
require('dotenv').config();

const app = express();

// CORS
const cors = require('cors');
app.use(cors());

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Connexion MongoDB (Mongoose 8 - sans options obsolètes)
database.mongoose.connect(database.url)
  .then(() => {
    console.log('connected to database');
  })
  .catch(err => {
    console.log('Database connection error:', err);
    process.exit();
  });

// Route par défaut
app.get('/', (req, res) => {
  res.send({ message: 'Hello, World!' });
});

// Routes API
require('./src/api/routes/routes')(app);

// Démarrage
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('listening on port', PORT);
});