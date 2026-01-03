module.exports = function webhookAuth(req, res, next) {
  const token =
    req.headers['x-webhook-token'] ||
    req.query.token ||
    req.body?.token;

  if (!token || token !== process.env.WEBHOOK_TOKEN) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized webhook'
    });
  }

  next();
};
