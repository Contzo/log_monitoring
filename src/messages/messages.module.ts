import { Module } from "@nestjs/common";
import { MessagesController } from "./messages.controller.js";
import { MessagesService } from "./messages.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Message } from "./message.entity.js";
import { MessageEvents } from "./message-events.service.js";

@Module({
  imports: [TypeOrmModule.forFeature([Message])],
  controllers: [MessagesController],
  providers: [MessagesService, MessageEvents],
  exports: [MessagesService, MessageEvents],
})
export class MessagesModule {}
