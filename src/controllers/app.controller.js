const db = require('../database');

exports.renderDashboard = async (req, res) => {
  const [leads] = await db.execute(
    'SELECT * FROM leads ORDER BY created_at DESC'
  );

  const rows = leads.map(l => `
    <tr>
      <td>${l.id}</td>
      <td>${l.name || ''}</td>
      <td>${l.email}</td>
      <td>${l.phone || ''}</td>
      <td>${new Date(l.created_at).toLocaleString()}</td>
    </tr>
  `).join('');

  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>CRM Dashboard</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">

<nav class="navbar navbar-dark bg-dark px-4">
  <span class="navbar-brand">CRM Marion</span>
  <a href="/auth/logout" class="btn btn-outline-light btn-sm">Logout</a>
</nav>

<div class="container mt-4">
  <table class="table table-striped">
    <thead class="table-dark">
      <tr>
        <th>#</th>
        <th>Nom</th>
        <th>Email</th>
        <th>Téléphone</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      ${rows || '<tr><td colspan="5">Aucun lead</td></tr>'}
    </tbody>
  </table>
</div>

</body>
</html>
`);
};
