const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve the static files from the 'public' folder
app.use(express.static('public'));

let gameState = {
    currentPlayer: 1, // 1 = Anhad, 2 = Anjali
    positions: { 1: 0, 2: 0 }
};

io.on('connection', (socket) => {
    console.log('A player connected.');
    
    // Send the current state to whoever just connected
    socket.emit('sync-state', gameState);

    // When a player rolls the dice, broadcast it to the other player
    socket.on('roll-dice', (data) => {
        io.emit('dice-rolled', data);
    });

    // When a token finishes moving, update the master server state
    socket.on('update-state', (newState) => {
        gameState = newState;
        socket.broadcast.emit('sync-state', gameState);
    });

    socket.on('disconnect', () => {
        console.log('A player disconnected.');
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));