module.exports = function authSession(req, res, next) {
  // Utilisateur connecté
  if (req.session && req.session.user) {
    return next();
  }

  // Requête API / AJAX → réponse JSON
  if (req.xhr || req.headers.accept?.includes('application/json')) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized'
    });
  }

  // Redirection vers le login (routes web)
  return res.redirect('/auth/login');
};
