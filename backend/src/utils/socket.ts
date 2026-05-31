import { Server } from "socket.io";

let io: Server | null = null;

export function initSocket(server: any) {
  io = new Server(server, {
    cors: {
      origin: "http://localhost:3000",
      methods: ["GET", "POST", "DELETE"],
    },
  });

  io.on("connection", (socket) => {
    console.log("Admin monitor connected:", socket.id);
  });

  return io;
}

export function emitActivityLog(log: any) {
  if (io) {
    io.emit("activity:new", log);
  }
}
