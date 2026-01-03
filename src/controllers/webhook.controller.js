const db = require('../database');

exports.receiveElementorLead = async (req, res) => {
  try {
    /**
     * Mapping Elementor EXACT
     * Attention aux majuscules + accents
     */
    const name = req.body.Name || null;
    const email = req.body.Email || null;
    const phone = req.body['Téléphone'] || null;

    console.log('📥 Lead Elementor reçu :', {
      name,
      email,
      phone
    });

    // Sécurité minimale DEV
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email manquant'
      });
    }

    // Insert DB
    await db.execute(
      `INSERT INTO leads (name, email, phone)
       VALUES (?, ?, ?)`,
      [name, email, phone]
    );

    console.log('✅ Lead inséré en DB :', email);

    return res.status(200).json({
      success: true,
      message: 'Lead saved'
    });

  } catch (error) {
    console.error('❌ Erreur insertion lead :', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
