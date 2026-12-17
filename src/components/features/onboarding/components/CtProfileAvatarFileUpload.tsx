import { CtButton } from '#/components/atoms'
import { ActionIcon } from '@mantine/core'
import { UploadIcon, XIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'

type CtProfileAvatarFileUploadProps = {
  onFileChange?: (file: File | null) => void
  sizeInMB: number
  value: string
}

const CtProfileAvatarFileUpload = ({
  onFileChange,
  sizeInMB,
  value,
}: CtProfileAvatarFileUploadProps) => {
  const [preview, setPreview] = useState<string | null>(value || null)
  const [error, setError] = useState<string | null>(null)

  useEffect(()=>{
    setPreview(value || null)
  },[value])

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      setPreview(null)
      onFileChange?.(null)
      return
    }
    if (file && file.size > sizeInMB * 1024 * 1024) {
      setError(`File size should not exceed ${sizeInMB} MB`)
      return
    }
    setError(null)
    setPreview(URL.createObjectURL(file))
    onFileChange?.(file)
  }

  const handleRemoveFile = () => {
    setPreview(null)
    setError(null)
    onFileChange?.(null)
  }
  return (
    <div className="flex gap-3 bg-background p-3 rounded-lg">
      <div className="w-16 h-16 bg-gray-200 relative rounded-full">
        {preview && (
          <ActionIcon
            size="xs"
            radius="xl"
            color="error"
            className="absolute top-0 right-0 z-10"
            onClick={handleRemoveFile}
          >
            <XIcon />
          </ActionIcon>
        )}
        {!preview ? (
          <UploadIcon className="w-6 h-6 text-gray-500 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2" />
        ) : (
          <img
            src={preview || ''}
            alt="Profile Avatar"
            className="w-full h-full absolute top-0 left-0 rounded-full object-cover"
          />
        )}
      </div>
      <div>
        <h3>Organization Logo (Optional)</h3>
        {error && <p className="text-xs text-red-500 mb-2">{error}</p>}
        <p className="text-xs text-gray-500 mb-2">
          Square PNG or SVG recommended. Initials are shown if no logo is
          uploaded.
        </p>
        <CtButton
          size="xs"
          variant="outline"
          color={'secondaryColor'}
          className="relative"
          leftSection={<UploadIcon />}
        >
          <input
            onChange={handleFileChange}
            type="file"
            className="absolute inset-0 w-full h-full opacity-0"
            accept=".png,.svg"
          />
          Upload Logo
        </CtButton>
      </div>
    </div>
  )
}

export default CtProfileAvatarFileUpload
