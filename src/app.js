const express = require('express');
const session = require('express-session');

const authRoutes = require('./routes/auth.routes');
const appRoutes = require('./routes/app.routes');
const webhookRoutes = require('./routes/webhook.routes');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
  name: 'crm_session',
  secret: process.env.SESSION_SECRET || 'dev_secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,
    maxAge: 1000 * 60 * 60 * 8
  }
}));

// ROUTES (SANS CONFLIT)
app.use('/webhook', webhookRoutes);
app.use('/auth', authRoutes);
app.use('/app', appRoutes);

// Redirect racine
app.get('/', (req, res) => res.redirect('/app/dashboard'));

module.exports = app;
