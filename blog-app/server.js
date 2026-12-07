const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const uri = 'mongodb+srv://maxkucheruk09_db_user:lvXK2fOsURxQsYLJ@dbstock.usyyfdd.mongodb.net/blog_system';
const client = new MongoClient(uri);

app.use(express.static('public')); // у цій теці лежить index.html

app.get('/api/posts', async (req, res) => {
  try {
    const posts = await client.db('blog_system').collection('posts')
      .find({ status: 'published' })
      .sort({ created_at: -1 })
      .limit(50)
      .toArray();
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Не вдалося отримати пости' });
  }
});

client.connect().then(() => {
  app.listen(3000, () => console.log('Сервер працює: http://localhost:3000'));
});