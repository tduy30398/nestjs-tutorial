import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:3000'],
    credentials: true,
  },
})
export class SocketGateway {
  @WebSocketServer()
  server: Server;

  handleConnection(socket: Socket) {
    console.log('User connected:', socket.id);
  }

  handleDisconnect(socket: Socket) {
    console.log('User disconnected:', socket.id);
  }

  @SubscribeMessage('cart:add')
  async addToCart(
    @MessageBody() data,
    @ConnectedSocket() socket: Socket,
  ) {
    // Same logic as before
    this.server.emit('cart:updated', data);
  }

  @SubscribeMessage('message')
  async chat(
    @MessageBody() data,
    @ConnectedSocket() socket: Socket,
  ) {
    socket.emit('message', data);
  }
}
