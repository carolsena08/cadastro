const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.urlencoded({ extended: true })); 
app.use(express.static(path.join(__dirname, 'public')));


const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',          
  database: 'crud',
  port: '3009'
});

app.post('/cadastro', (req, res) => {
  const { id, nome, preco, quantidade, data} = req.body;

  const sql = "INSERT INTO produto (id, nome, preco, quantidade, data) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [id, nome, preco, quantidade, data], (err, result) => {
    if (err) throw err;
    res.send("Usuário cadastrado com sucesso!");
  });
});


app.listen(3009, () => {
  console.log("Servidor rodando em http://localhost:3009");
});