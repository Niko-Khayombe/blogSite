import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as CloudinaryType } from 'cloudinary';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import * as streamifier from 'streamifier';
import { CLOUDINARY } from './cloudinary.provider';

const LOCAL_UPLOAD_DIR = join(process.cwd(), 'uploads');

@Injectable()
export class UploadsService {
  constructor(
    @Inject(CLOUDINARY) private cloudinary: typeof CloudinaryType,
    private config: ConfigService,
  ) {}

  async uploadImage(file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file provided.');
    if (!file.mimetype.startsWith('image/')) {
      throw new BadRequestException('Only image files are allowed.');
    }

    const cloudinaryEnabled = this.config.get('cloudinary')?.enabled;
    if (cloudinaryEnabled) {
      return this.uploadToCloudinary(file);
    }
    return this.saveLocally(file);
  }

  private uploadToCloudinary(file: Express.Multer.File): Promise<{ url: string; provider: string }> {
    return new Promise((resolve, reject) => {
      const stream = this.cloudinary.uploader.upload_stream(
        { folder: 'Konect' },
        (error, result) => {
          if (error || !result) return reject(error);
          resolve({ url: result.secure_url, provider: 'cloudinary' });
        },
      );
      streamifier.createReadStream(file.buffer).pipe(stream);
    });
  }

  private saveLocally(file: Express.Multer.File): { url: string; provider: string } {
    if (!existsSync(LOCAL_UPLOAD_DIR)) mkdirSync(LOCAL_UPLOAD_DIR, { recursive: true });
    const filename = `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`;
    writeFileSync(join(LOCAL_UPLOAD_DIR, filename), file.buffer);
    return { url: `/uploads/${filename}`, provider: 'local' };
  }
}
