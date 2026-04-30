import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Mock database
  const messages: any[] = [];
  const activeBattles: Record<string, any> = {};
  const connectedUsers: Record<string, { id: string, name: string }> = {};

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("register_user", (name) => {
      connectedUsers[socket.id] = { id: socket.id, name };
      io.emit("update_user_list", Object.values(connectedUsers));
    });

    socket.on("join_room", (room) => {
      socket.join(room);
      console.log(`User ${socket.id} joined room ${room}`);
    });

    socket.on("send_message", (data) => {
      const message = {
        ...data,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
      };
      messages.push(message);
      
      if (data.recipientId) {
        // Private message
        io.to(data.recipientId).to(socket.id).emit("receive_message", message);
      } else {
        // Group message
        io.to(data.room).emit("receive_message", message);
      }
    });

    // Word Battle Logic
    socket.on("start_battle", () => {
      const battleId = `battle_${Date.now()}`;
      activeBattles[battleId] = {
        id: battleId,
        players: [socket.id],
        words: ["Apple", "Banana", "Cherry", "Date", "Elderberry"], // Mock words
        scores: { [socket.id]: 0 },
        status: "waiting",
      };
      socket.join(battleId);
      socket.emit("battle_created", { battleId });
    });

    socket.on("join_battle", (battleId) => {
      if (activeBattles[battleId] && activeBattles[battleId].players.length < 2) {
        activeBattles[battleId].players.push(socket.id);
        activeBattles[battleId].scores[socket.id] = 0;
        activeBattles[battleId].status = "active";
        socket.join(battleId);
        io.to(battleId).emit("battle_started", activeBattles[battleId]);
      }
    });

    socket.on("submit_word", ({ battleId, word, isCorrect }) => {
      if (activeBattles[battleId] && isCorrect) {
        activeBattles[battleId].scores[socket.id] += 10;
        io.to(battleId).emit("score_update", activeBattles[battleId].scores);
      }
    });

    socket.on("disconnect", () => {
      delete connectedUsers[socket.id];
      io.emit("update_user_list", Object.values(connectedUsers));
      console.log("User disconnected:", socket.id);
    });
  });

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/stats", (req, res) => {
    res.json({
      onlineUsers: io.engine.clientsCount,
      totalLessons: 50,
      topStudents: [
        { name: "Ali", points: 1200 },
        { name: "Vali", points: 1150 },
        { name: "Guli", points: 1100 },
      ],
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
