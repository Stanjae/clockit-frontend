import type { CtPostApiResponse } from './request.types'

export type UploadResponse = CtPostApiResponse<{
  files: {
    url: string
    publicId: string
  }[]
}>
