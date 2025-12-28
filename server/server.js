const express = require('express');
const mongoose = require('mongoose');

require('dotenv').config();


const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = process.env.PORT || 3001;
const uri = process.env.MONGO_URI;

// Connect to MongoDB
mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// Cookie parser for JWT cookie
app.use(cookieParser());

// Simple CORS for development (allow frontend dev server to send credentials)
if (process.env.NODE_ENV !== 'production') {
    app.use((req, res, next) => {
        res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
        res.header('Access-Control-Allow-Credentials', 'true');
        res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
        res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        if (req.method === 'OPTIONS') {
            res.sendStatus(200);
            return;
        }
        next();
    });
}

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('../frontend/src/'));



app.get('/', (req, res) => {
    console.log(__dirname);
    
    res.sendFile(__dirname + '/src/index.html');
});
// Registration endpoint
app.use('/api/register', require('./routes/register'))

// Login endpoint
app.use('/api/login', require('./routes/login'))

//addproject endpoint
app.use('/api/addProject', require('./routes/project'))

//addSkill endpiont
app.use('/api/addSkill', require('./routes/skill'))

//get project 
app.use('/api/getProjects', require('./routes/getApi/getProjects'))

//get Skills 
app.use('/api/getSkills', require('./routes/getApi/getSkills'))

//get Profile
app.use('/api/getProfile', require('./routes/getApi/getProfile'))

//set Profile (admin)
app.use('/api/setProfile', require('./routes/profile'))

// contact endpoints
app.use('/api/contact', require('./routes/contact'))

app.post('/api/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ message: 'Logged out' });
});

app.get('/logout', (req, res) => {
    res.clearCookie('token');
    res.redirect('/');
});

// me route to check auth
app.use('/api/me', require('./routes/me'));


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
