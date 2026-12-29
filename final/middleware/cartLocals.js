/**
 * Custom middleware registered before routes to expose cart count badge
 * and one-time flash messages to all EJS templates via res.locals.
 */
function cartLocals(req, res, next) {
  const cart = Array.isArray(req.session && req.session.cart)
    ? req.session.cart
    : [];

  res.locals.cartCount = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
  res.locals.flash = {
    success: req.flash ? req.flash('success') : [],
    error: req.flash ? req.flash('error') : [],
  };

  next();
}

module.exports = cartLocals;
