import {
  S3Client,
  PutObjectCommand,
} from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
});

class AWSService {
  async uploadFile(
    bucket: string,
    key: string,
    body: Buffer
  ) {
    const command =
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: body,
      });

    return s3.send(command);
  }
}

export default new AWSService();