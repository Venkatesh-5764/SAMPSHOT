import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Mock database
  const db = {
    stories: [
      {
        id: '1',
        username: 'team_snaply',
        imageUrl: 'https://picsum.photos/seed/welcome/1080/1920',
        timestamp: Date.now(),
        type: 'image'
      }
    ],
    messages: [
      {
        id: '1',
        from: 'team_snaply',
        to: 'me',
        text: 'Welcome to Snaply! 👻',
        timestamp: Date.now()
      }
    ],
    friends: [
      { username: 'team_snaply', name: 'Snaply Team', avatar: 'https://picsum.photos/seed/snaply/200/200' },
      { username: 'alex', name: 'Alex Rivera', avatar: 'https://picsum.photos/seed/alex/200/200' },
      { username: 'jessi', name: 'Jessi Chen', avatar: 'https://picsum.photos/seed/jessi/200/200' }
    ]
  };

  // API Routes
  app.get('/api/stories', (req, res) => {
    res.json(db.stories);
  });

  app.post('/api/stories', (req, res) => {
    const { imageUrl, username } = req.body;
    if (!imageUrl) return res.status(400).json({ error: 'Image is required' });
    
    const newStory = {
      id: Math.random().toString(36).substr(2, 9),
      username: username || 'anonymous',
      imageUrl,
      timestamp: Date.now(),
      type: 'image'
    };
    db.stories.unshift(newStory);
    res.status(201).json(newStory);
  });

  app.get('/api/messages', (req, res) => {
    res.json(db.messages);
  });

  app.post('/api/messages', (req, res) => {
    const { to, text } = req.body;
    const newMessage = {
      id: Math.random().toString(36).substr(2, 9),
      from: 'me',
      to,
      text,
      timestamp: Date.now()
    };
    db.messages.push(newMessage);
    res.status(201).json(newMessage);
  });

  app.get('/api/friends', (req, res) => {
    res.json(db.friends);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
