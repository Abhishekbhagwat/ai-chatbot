import { Storage } from "@google-cloud/storage";

const storage = new Storage({
  projectId: process.env.GCP_PROJECT_ID,
});

const bucketName = process.env.GCS_BUCKET_NAME!;
const bucket = storage.bucket(bucketName);

export interface UploadResult {
  url: string;
  pathname: string;
  contentType: string;
}

export async function uploadFile(
  filename: string,
  fileBuffer: ArrayBuffer,
  options: { contentType?: string } = {}
): Promise<UploadResult> {
  const timestamp = Date.now();
  const pathname = `uploads/${timestamp}-${filename}`;
  const file = bucket.file(pathname);

  await file.save(Buffer.from(fileBuffer), {
    metadata: {
      contentType: options.contentType || "application/octet-stream",
    },
    resumable: false,
  });

  await file.makePublic();

  return {
    url: `https://storage.googleapis.com/${bucketName}/${pathname}`,
    pathname,
    contentType: options.contentType || "application/octet-stream",
  };
}
