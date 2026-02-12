const express = require ('express');

const app = express();

app.set('view engine','ejs');

app.get('/', (req,res) => {
    
    res.render('index')
})

app.get('/about', (req,res) => {
    
    res.render('about')
})

app.get('/a', (req,res) => {
    
    res.render(' ssssss')
})

app.get('/a', (req,res) => {
    
    res.render('PPPP')
})

app.listen(3000, () =>{
    console.log('1Сервер запущен')
})     