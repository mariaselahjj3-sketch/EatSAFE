import { useRef, useState, useCallback } from 'react'

const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']

interface Props {
  onFileSelected: (file: File) => void
}

export default function UploadPanel({ onFileSelected }: Props) {
  const fileInputRef   = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview]     = useState<string | null>(null)
  const [fileName, setFileName]   = useState<string | null>(null)
  const [error, setError]         = useState<string | null>(null)
  const [dragging, setDragging]   = useState(false)
  const [pending, setPending]     = useState<File | null>(null)

  function validateAndPreview(file: File) {
    setError(null)
    if (!ACCEPTED.includes(file.type) && !file.name.match(/\.(jpe?g|png|webp|heic|heif)$/i)) {
      setError('Oops! Please use a JPEG, PNG, WEBP, or HEIC image.')
      return
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    setFileName(file.name)
    setPending(file)
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) validateAndPreview(file)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) validateAndPreview(file)
  }, [])

  function handleAnalyse() {
    if (pending) onFileSelected(pending)
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md mx-auto">
      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`w-full rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer
          flex flex-col items-center justify-center gap-3 py-10 px-6
          ${dragging
            ? 'border-fairy bg-purple-500/20 scale-105'
            : 'border-purple-500/40 bg-white/5 hover:border-fairy/60 hover:bg-white/10'
          }`}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        aria-label="Click or drag a food label image here"
      >
        {preview ? (
          <img src={preview} alt="Food label preview" className="max-h-48 rounded-xl object-contain shadow-lg" />
        ) : (
          <>
            <span className="text-5xl">🎃</span>
            <p className="font-body text-ghost/70 text-sm text-center">
              Drag & drop a food label here<br />
              <span className="text-fairy font-semibold">or click to browse</span>
            </p>
            <p className="font-body text-ghost/40 text-xs">JPEG · PNG · WEBP · HEIC</p>
          </>
        )}
        {fileName && (
          <p className="font-body text-xs text-ghost/50 truncate max-w-full">{fileName}</p>
        )}
      </div>

      {error && (
        <p className="font-body text-sm text-danger-red bg-red-900/20 border border-red-500/30 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      {/* Hidden inputs */}
      <input ref={fileInputRef}   type="file" accept="image/*"              className="hidden" onChange={handleFileChange} />
      <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileChange} />

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <button
          onClick={() => cameraInputRef.current?.click()}
          className="flex-1 flex items-center justify-center gap-2 font-body font-semibold text-sm
                     py-3 px-5 rounded-xl border border-pumpkin/50 bg-pumpkin/10 text-pumpkin
                     hover:bg-pumpkin/20 hover:border-pumpkin transition-all duration-200"
        >
          📷 Take Photo
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex-1 flex items-center justify-center gap-2 font-body font-semibold text-sm
                     py-3 px-5 rounded-xl border border-purple-500/50 bg-purple-900/20 text-fairy
                     hover:bg-purple-800/30 hover:border-fairy transition-all duration-200"
        >
          🖼️ Upload Image
        </button>
      </div>

      {pending && (
        <button
          onClick={handleAnalyse}
          className="w-full font-spooky text-xl py-4 px-8 rounded-2xl
                     bg-gradient-to-r from-purple-700 to-pumpkin
                     text-white shadow-lg shadow-purple-900/50
                     hover:scale-105 hover:shadow-purple-700/60
                     transition-all duration-300 animate-pulse-ring"
        >
          🔍 Analyse This!
        </button>
      )}
    </div>
  )
}
