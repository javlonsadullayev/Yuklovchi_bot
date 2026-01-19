import { Injectable, OnModuleInit } from '@nestjs/common';
import TelegramBot from 'node-telegram-bot-api';
import { ConfigService } from '@nestjs/config';
import { DownloaderService } from '../downloader/downloader.service';
import * as fs from 'fs';

@Injectable()
export class BotService implements OnModuleInit {
  private bot: TelegramBot;

  constructor(
    private configService: ConfigService,
    private downloaderService: DownloaderService,
  ) {}

  onModuleInit() {
    const token = this.configService.get<string>('BOT_TOKEN')!;
    this.bot = new TelegramBot(token, { polling: true });

    this.bot.on('message', async (msg) => {
      const chatId = msg.chat.id;
      const text = msg.text;

      if (!text) return;

      if (text.includes('youtube.com') || text.includes('youtu.be') || text.includes('instagram.com')) {
        await this.bot.sendMessage(chatId, '⏳ Video yuklanmoqda...');

        try {
          const filePath = await this.downloaderService.downloadVideo(text);

          await this.bot.sendVideo(chatId, fs.createReadStream(filePath));
        } catch (err) {
          await this.bot.sendMessage(chatId, '❌ Xatolik: ' + err);
        }
      } else {
        await this.bot.sendMessage(chatId, '📥 YouTube yoki Instagram link yuboring');
      }
    });
  }
}
