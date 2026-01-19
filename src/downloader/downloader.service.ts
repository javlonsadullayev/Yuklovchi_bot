import { Injectable } from '@nestjs/common';
import { exec } from 'child_process';
import * as path from 'path';

@Injectable()
export class DownloaderService {
  downloadVideo(url: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const outputPath = path.join(
        __dirname,
        '../../downloads/%(title)s.%(ext)s'
      );

      const command = `yt-dlp -f mp4 -o "${outputPath}" ${url}`;

      exec(command, (error, stdout) => {
        if (error) {
          return reject(error.message);
        }

        const match = stdout.match(/Destination:\s(.+)/);
        if (!match) return reject('Fayl topilmadi');

        resolve(match[1].trim());
      });
    });
  }
}
