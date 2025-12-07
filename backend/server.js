// server.js
// Express + Mongoose server (Atlas)
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const todosRouter = require('./routes/todos');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Todo API running'));

app.use('/api/todos', todosRouter);

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 4000;

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
