import express from 'express';
const app = express();

// Set the view engine
app.set('view engine', 'ejs');

const PORT = 3002;

app.get('/', (req, res) => {
    let user = {
        name: "Tina",
        color: "purple",
        food: "pizza",
        grade: 2.5,
        hobbies: ['roller derby', 'rock climbing', 'macarena']
    }
    res.render('home', { user });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});