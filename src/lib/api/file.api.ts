import { UploadedFileResponse, UploadFileOptions } from "@/types/file.model";
import api from "./axios";

export const FileAPI = {
  // SINGLE FILE UPLOAD
  uploadSingle: async (
    file: File,
    options: UploadFileOptions
  ): Promise<UploadedFileResponse> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("prefix", options.prefix);
    if (options.parentId) formData.append("parentId", String(options.parentId));

    const res = await api.post("/file/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    const payload = res.data?.payload;

    if (!payload)
      throw new Error("Upload failed: No file payload returned from server.");

    return payload as UploadedFileResponse;
  },

  //  BULK UPLOAD — Returns ARRAY OF OBJECTS
  uploadBulk: async (
    files: File[],
    options: UploadFileOptions
  ): Promise<UploadedFileResponse[]> => {
    const formData = new FormData();

    files.forEach((file) => formData.append("files", file));
    formData.append("prefix", options.prefix);
    if (options.parentId) formData.append("parentId", String(options.parentId));

    const res = await api.post("/file/uploads", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    const payload = res.data?.payload;

    if (!payload)
      throw new Error("Upload failed: No files payload returned from server.");

    return payload as UploadedFileResponse[];
  },
};
