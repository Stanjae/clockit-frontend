import Client from "#/lib/config/axios.config"
import type { UploadResponse } from "#/lib/types"
import { ENDPOINTS } from "./endpoints"

export const UploadClient = {
  /**
   * Description: upload files to the server.
   * @param data - The files to upload.
   * @returns The uploaded files.
   */
  uploadFiles: async (data: FormData) => {
    return await Client.post<UploadResponse>(ENDPOINTS.uploads, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}