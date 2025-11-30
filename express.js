const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());

app.use(function(req, res, next){
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods',
    'GET,PUT,POST,PATCH,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers',
    'Content-Type, Authorization, Content-Length, X-Requested-With');
  if (req.method === "OPTIONS") res.sendStatus(200);
  else next();
});

let books = [
  { id: "1", title: "Reactions in REACT", author: "Ben Dover", publisher: "Random House", isbn: "978-3-16-148410-0", avail: true, who: null, due: null },
  { id: "2", title: "Express-sions", author: "Frieda Livery", publisher: "Chaotic House", isbn: "978-3-16-148410-2", avail: true, who: null, due: null },
  { id: "3", title: "Restful REST", author: " Al Gorithm", publisher: "ACM", isbn: "978-3-16-143310-1", avail: true, who: null, due: null },
  { id: "4", title: "See Essess", author: "Anna log", publisher: "O'Reilly", isbn: "987-6-54-148220-1", avail: false, who: "Homer", due: "1/1/23" },
  { id: "5", title: "Scripting in JS", author: "Dee Gital", publisher: "IEEE", isbn: "987-6-54-321123-1", avail: false, who: "Marge", due:"1/2/23" },
  { id: "6", title: "Be An HTML Hero", author: "Jen Neric", publisher: "Coders-R-Us", isbn: "987-6-54-321123-2", avail: false, who: "Lisa", due: "1/3/23" }   
];

app.get('/books', (req, res) => {
  const { avail } = req.query;
  
  if (avail === undefined) {
    const bookList = books.map(book => ({
      title: book.title,
      id: book.id
    }));
    return res.status(200).json(bookList);
  }
  
  const isAvail = avail === 'true';
  const filtered = books
    .filter(book => book.avail === isAvail)
    .map(book => ({
      title: book.title,
      id: book.id
    }));
  
  return res.status(200).json(filtered);
});

app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === req.params.id);
  
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  
  return res.status(200).json(book);
});

app.post('/books', (req, res) => {
  const newBook = req.body;
  
  const exists = books.find(b => b.id === newBook.id);
  
  if (exists) {
    return res.status(403).json({ error: 'Book already exists' });
  }
  
  books.push(newBook);
  return res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const bookIndex = books.findIndex(b => b.id === req.params.id);
  
  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }
  
  books[bookIndex] = { ...books[bookIndex], ...req.body };
  
  return res.status(200).json(books[bookIndex]);
});

app.delete('/books/:id', (req, res) => {
  const bookIndex = books.findIndex(b => b.id === req.params.id);
  
  if (bookIndex === -1) {
    return res.status(204).send();
  }
  
  books.splice(bookIndex, 1);
  return res.status(200).json({ message: 'Book deleted' });
});

app.listen(PORT, () => {
  console.log(`Library API server running on http://localhost:${PORT}`);
});
