const bcrypt = require('bcrypt');
const db = require('../database');

exports.showLogin = (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Login</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="d-flex align-items-center bg-light" style="height:100vh">
<div class="container col-md-4">
  <form method="POST" class="card card-body shadow">
    <h4 class="text-center mb-3">CRM Login</h4>
    <input name="email" type="email" class="form-control mb-2" placeholder="Email" required>
    <input name="password" type="password" class="form-control mb-3" placeholder="Mot de passe" required>
    <button class="btn btn-primary w-100">Connexion</button>
  </form>
</div>
</body>
</html>
`);
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await db.execute(
    'SELECT * FROM users WHERE email = ? LIMIT 1',
    [email]
  );

  if (!rows.length) return res.send('Invalid credentials');

  const user = rows[0];
  const valid = await bcrypt.compare(password, user.password);

  if (!valid) return res.send('Invalid credentials');

  req.session.user = { id: user.id, email: user.email };
  res.redirect('/app/dashboard');
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/auth/login'));
};
