"use client"

import { useState } from "react"
import { 
  File, 
  FileText, 
  FileImage, 
  FileArchive, 
  Download, 
  Eye, 
  CheckCircle,
  Clock,
  HardDrive
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface OutputFile {
  id: string
  name: string
  type: "model" | "checkpoint" | "log" | "image" | "archive" | "data"
  size: string
  sizeBytes: number
  createdAt: string
  status: "ready" | "processing"
}

const mockFiles: OutputFile[] = [
  { id: "f1", name: "model_final.pt", type: "model", size: "2.4 GB", sizeBytes: 2576980378, createdAt: "12:45:23", status: "ready" },
  { id: "f2", name: "checkpoint_epoch_50.pt", type: "checkpoint", size: "1.2 GB", sizeBytes: 1288490189, createdAt: "11:30:15", status: "ready" },
  { id: "f3", name: "checkpoint_epoch_25.pt", type: "checkpoint", size: "1.2 GB", sizeBytes: 1288490189, createdAt: "09:15:42", status: "ready" },
  { id: "f4", name: "training_log.json", type: "log", size: "45 MB", sizeBytes: 47185920, createdAt: "12:45:23", status: "ready" },
  { id: "f5", name: "loss_curves.png", type: "image", size: "1.2 MB", sizeBytes: 1258291, createdAt: "12:45:20", status: "ready" },
  { id: "f6", name: "attention_maps.png", type: "image", size: "3.8 MB", sizeBytes: 3984588, createdAt: "12:45:21", status: "ready" },
  { id: "f7", name: "outputs.tar.gz", type: "archive", size: "4.8 GB", sizeBytes: 5153960755, createdAt: "12:46:00", status: "processing" },
  { id: "f8", name: "validation_results.csv", type: "data", size: "128 KB", sizeBytes: 131072, createdAt: "12:44:58", status: "ready" },
]

const fileIcons: Record<string, typeof File> = {
  model: HardDrive,
  checkpoint: FileArchive,
  log: FileText,
  image: FileImage,
  archive: FileArchive,
  data: File,
}

const fileColors: Record<string, string> = {
  model: "var(--iridescent-1)",
  checkpoint: "var(--iridescent-2)",
  log: "var(--muted-foreground)",
  image: "var(--iridescent-3)",
  archive: "var(--chart-4)",
  data: "var(--accent)",
}

export function OutputFiles() {
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set())
  const [downloading, setDownloading] = useState<string | null>(null)

  const toggleFile = (id: string) => {
    const newSelected = new Set(selectedFiles)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedFiles(newSelected)
  }

  const selectAll = () => {
    if (selectedFiles.size === mockFiles.length) {
      setSelectedFiles(new Set())
    } else {
      setSelectedFiles(new Set(mockFiles.map(f => f.id)))
    }
  }

  const handleDownload = (fileId: string) => {
    setDownloading(fileId)
    setTimeout(() => setDownloading(null), 2000)
  }

  const totalSelectedSize = mockFiles
    .filter(f => selectedFiles.has(f.id))
    .reduce((acc, f) => acc + f.sizeBytes, 0)

  const formatBytes = (bytes: number) => {
    if (bytes >= 1073741824) return `${(bytes / 1073741824).toFixed(1)} GB`
    if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`
    return `${(bytes / 1024).toFixed(1)} KB`
  }

  return (
    <div className="rounded-2xl border border-glass-border bg-glass/80 backdrop-blur-xl overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-glass-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-secondary/60">
              <FileArchive className="w-5 h-5 text-accent" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground">Output Files</h3>
              <p className="text-xs text-muted-foreground">{mockFiles.length} files generated</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={selectAll}
              className="text-xs border-glass-border bg-transparent hover:bg-secondary/40"
            >
              {selectedFiles.size === mockFiles.length ? "Deselect All" : "Select All"}
            </Button>
            {selectedFiles.size > 0 && (
              <Button
                size="sm"
                className="text-xs bg-foreground text-background hover:bg-foreground/90"
              >
                <Download className="w-3.5 h-3.5 mr-1.5" />
                Download ({formatBytes(totalSelectedSize)})
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Files List */}
      <div className="divide-y divide-glass-border">
        {mockFiles.map((file) => {
          const Icon = fileIcons[file.type]
          const isSelected = selectedFiles.has(file.id)
          
          return (
            <div 
              key={file.id}
              className={`p-4 flex items-center gap-4 transition-colors cursor-pointer hover:bg-secondary/20 ${
                isSelected ? "bg-secondary/30" : ""
              }`}
              onClick={() => toggleFile(file.id)}
            >
              {/* Checkbox */}
              <div 
                className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                  isSelected 
                    ? "bg-foreground border-foreground" 
                    : "border-glass-border bg-secondary/30"
                }`}
              >
                {isSelected && <CheckCircle className="w-3.5 h-3.5 text-background" />}
              </div>

              {/* File Icon */}
              <div 
                className="p-2.5 rounded-lg bg-secondary/40"
                style={{ color: fileColors[file.type] }}
              >
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </div>

              {/* File Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs text-muted-foreground">{file.size}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {file.createdAt}
                  </span>
                </div>
              </div>

              {/* Status */}
              {file.status === "processing" ? (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/40">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-xs text-muted-foreground">Processing</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-foreground"
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-foreground"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDownload(file.id)
                    }}
                  >
                    {downloading === file.id ? (
                      <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Download className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
