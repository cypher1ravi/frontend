const { verify } = require('../utils/jwt');

module.exports = function requireAuthJwt(req, res, next) {
    try {
        const token = (req.cookies && req.cookies.token) || req.headers['authorization'] && req.headers['authorization'].split(' ')[1];
        if (!token) return res.status(401).json({ message: 'Unauthorized' });
        const payload = verify(token);
        req.user = payload;
        next();
    } catch (err) {
        console.error('JWT auth error', err);
        res.status(401).json({ message: 'Unauthorized' });
    }
};