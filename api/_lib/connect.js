const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    throw new Error('Please define the MONGO_URI environment variable inside Vercel or .env');
}

let cached = global._mongo;

if (!cached) {
    cached = global._mongo = { conn: null, promise: null };
}

async function connect() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
            // useNewUrlParser and useUnifiedTopology are default in recent mongoose
        };

        cached.promise = mongoose.connect(MONGO_URI, opts).then((mongooseInstance) => {
            return mongooseInstance;
        });
    }
    cached.conn = await cached.promise;
    return cached.conn;
}

module.exports = connect;