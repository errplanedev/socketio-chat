import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static("html"));

io.on('connection', (socket) => {
  console.log('a user connected');
  io.emit('join leave', { e: 'joined' });
  socket.on('disconnect', () => {
    console.log('user disconnected');
    io.emit('join leave', { e: 'left' });
  });

  socket.on('chat message', (msg) => {
    console.log(`Message from "${msg.username}"> ${msg.content}`);
    io.emit('chat message', msg);
  });
});

server.listen(3000, () => {
  console.log('server running at http://localhost:3000');
});