import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { config } from '../config';

const s3Client = new S3Client({
  region: config.aws.region,
  credentials: {
    accessKeyId: config.aws.accessKeyId,
    secretAccessKey: config.aws.secretAccessKey,
  }
});

/**
 * Uploads an in-memory file buffer to AWS S3 and returns the permanent Cloud URL.
 */
export const uploadToCloud = async (file: Express.Multer.File): Promise<string> => {
  if (!config.aws.bucketName) {
    throw new Error("AWS S3 Bucket name is not configured blockingly.");
  }

  const key = `${Date.now()}-${file.originalname.replace(/\s+/g, '_')}`;

  const command = new PutObjectCommand({
    Bucket: config.aws.bucketName,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype,
  });

  await s3Client.send(command);

  return `https://${config.aws.bucketName}.s3.${config.aws.region}.amazonaws.com/${key}`;
};
