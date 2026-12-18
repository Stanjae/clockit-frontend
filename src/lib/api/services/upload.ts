import { useMutation } from '@tanstack/react-query'
import { UploadClient } from '../client'

export const useUpload = () =>
  useMutation({
    mutationFn: UploadClient.uploadFiles,
  })
