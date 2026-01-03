const db = require('../database');

exports.renderLeadsPage = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT id, name, email, phone, created_at
       FROM leads
       ORDER BY created_at DESC`
    );

    // HTML simple (DEV)
    let html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>CRM – Leads</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #f6f7f9;
            padding: 30px;
          }
          h1 {
            margin-bottom: 20px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            background: #fff;
          }
          th, td {
            padding: 12px;
            border-bottom: 1px solid #ddd;
            text-align: left;
          }
          th {
            background: #222;
            color: #fff;
          }
          tr:hover {
            background: #f1f1f1;
          }
        </style>
      </head>
      <body>
        <h1>📋 Leads (DEV)</h1>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
    `;

    for (const lead of rows) {
      html += `
        <tr>
          <td>${lead.id}</td>
          <td>${lead.name || ''}</td>
          <td>${lead.email || ''}</td>
          <td>${lead.phone || ''}</td>
          <td>${new Date(lead.created_at).toLocaleString()}</td>
        </tr>
      `;
    }

    html += `
          </tbody>
        </table>
      </body>
      </html>
    `;

    res.send(html);

  } catch (error) {
    console.error('❌ Erreur affichage leads :', error);
    res.status(500).send('Internal Server Error');
  }
};
