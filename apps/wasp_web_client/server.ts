import { createServer, Server as HttpServer, IncomingMessage, ServerResponse } from 'http';
import { parse, UrlWithParsedQuery } from 'url';
import next from 'next';
import { Server as SocketIOServer, Socket } from 'socket.io';
import { consumerConnection } from '@/server/kafka/consumerConnection';


const dev: boolean = process.env.NODE_ENV !== 'production';
const port: number  = Number(process.env.PORT) || 3000
const app = next({ dev });
const handle = app.getRequestHandler();


app.prepare().then(() => {
  const server: HttpServer = createServer((req: IncomingMessage, res: ServerResponse) => {
    const parsedUrl: UrlWithParsedQuery = parse(req.url!, true);
    handle(req, res, parsedUrl);
  });

  const io: SocketIOServer = new SocketIOServer(server);

  io.on('connection', (socket: Socket) => {
    console.log('A client connected');

    const cb = (msg: string) => {
      io.emit("every_time_message", msg)
    }

    // socket.on('chat message', (msg) => {
    //   console.log('Message received:', msg);
    //   io.emit('chat message', msg); // Broadcast the message to all connected clients
    //   // io.emit("every_time_message", `message on time ${new Date()}`)
      
    // });

    consumerConnection(cb)
    
    socket.on('disconnect', () => {
      console.log('A client disconnected');
    });
  });

  server.listen(port, (err?: Error) => {
    if (err) throw err;
    console.log(`> Ready on http://localhost:${port}`);
  });
});