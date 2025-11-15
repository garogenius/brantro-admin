export interface UploadFileOptions {
  prefix: string;
  parentId?: string | number;
}

export interface UploadedFileResponse {
  name: string;
  url: string;
  s3Key: string;
  type: string;
  mimeType: string;
  parent: any;
  createdById: number;
  parentId: number | null;
  id: number;
  createdAt: string;
  updatedAt: string;
}
