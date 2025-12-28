const { verify } = require('../utils/jwt');

module.exports = function requireAuth(req, res, next) {
    // allow old session-based auth
    if (req.session && req.session.user) {
        return next();
    }

    // allow JWT cookie-based auth
    try {
        const token = (req.cookies && req.cookies.token) || (req.headers['authorization'] && req.headers['authorization'].split(' ')[1]);
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const payload = verify(token);
        req.user = payload;
        return next();
    } catch (err) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
};
