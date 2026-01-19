import { Module } from '@nestjs/common';
import { BotService } from './bot.service';
import { DownloaderModule } from '../downloader/downloader.module';

@Module({
  imports: [DownloaderModule],
  providers: [BotService],
})
export class BotModule {}
