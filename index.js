import express from 'express';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send("<h1>Hello World!</h1>");
});

app.get('/AboutMe', (req, res) => {
  res.send("<h1>About Me</h1><p>Nama saya adalah Wisnu. Saya seorang mahasiswa yang sedang belajar pemrograman web.</p>");
});

app.post('/user/wisnu', (req, res) => {
  res.sendStatus(200);
});

app.get('/user/wisnu', (req, res) => {
  res.sendStatus(200);
});

app.delete('/user/wisnu', (req, res) => {
  res.sendStatus(200);
});

app.patch('/user/wisnu', (req, res) => {
  res.sendStatus(200);
});

app.put('/user/wisnu', (req, res) => {
  res.sendStatus(200);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
