"use client"

import React from "react"

import { useState, useRef, useCallback } from "react"
import { Upload, File, X, FileCode, FileText, Folder, CheckCircle } from "lucide-react"

interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  progress: number
  status: "uploading" | "complete" | "error"
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`
}

function getFileIcon(type: string) {
  if (type.includes("python") || type.includes("javascript") || type.includes("json")) {
    return FileCode
  }
  if (type.includes("text") || type.includes("markdown")) {
    return FileText
  }
  return File
}

export function FileUpload() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const simulateUpload = useCallback((file: UploadedFile) => {
    const interval = setInterval(() => {
      setFiles(prev => prev.map(f => {
        if (f.id !== file.id) return f
        if (f.progress >= 100) {
          clearInterval(interval)
          return { ...f, progress: 100, status: "complete" }
        }
        return { ...f, progress: f.progress + Math.random() * 15 + 5 }
      }))
    }, 200)
  }, [])

  const handleFiles = useCallback((fileList: FileList) => {
    const newFiles: UploadedFile[] = Array.from(fileList).map(file => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
      progress: 0,
      status: "uploading" as const
    }))
    
    setFiles(prev => [...prev, ...newFiles])
    newFiles.forEach(file => simulateUpload(file))
  }, [simulateUpload])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files)
    }
  }, [handleFiles])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const removeFile = useCallback((id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id))
  }, [])

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          relative rounded-xl border-2 border-dashed p-8 text-center cursor-pointer
          transition-all duration-300
          ${isDragging 
            ? "border-accent bg-accent/5 scale-[1.01]" 
            : "border-glass-border bg-secondary/20 hover:border-muted-foreground/50 hover:bg-secondary/30"
          }
        `}
      >
        {/* Holographic glow effect */}
        <div 
          className={`absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 pointer-events-none ${isDragging ? "opacity-100" : ""}`}
          style={{
            background: "radial-gradient(circle at 50% 50%, var(--iridescent-1) 0%, transparent 70%)",
            filter: "blur(40px)"
          }}
        />
        
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
          accept=".py,.ipynb,.json,.yaml,.yml,.txt,.md,.sh,.zip,.tar.gz"
        />
        
        <div className="relative">
          <div className={`
            mx-auto w-14 h-14 rounded-2xl flex items-center justify-center mb-4
            transition-all duration-300
            ${isDragging 
              ? "bg-accent/20 scale-110" 
              : "bg-secondary/60"
            }
          `}>
            <Upload 
              className={`w-6 h-6 transition-colors ${isDragging ? "text-accent" : "text-muted-foreground"}`} 
              strokeWidth={1.5} 
            />
          </div>
          
          <p className="text-sm font-medium text-foreground mb-1">
            {isDragging ? "Drop files here" : "Drag and drop your training files"}
          </p>
          <p className="text-xs text-muted-foreground mb-3">
            or click to browse
          </p>
          <p className="text-xs text-muted-foreground/60">
            Supports .py, .ipynb, .json, .yaml, .zip and more
          </p>
        </div>
      </div>

      {/* Uploaded Files List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Uploaded Files ({files.length})
            </p>
            {files.every(f => f.status === "complete") && (
              <span className="flex items-center gap-1 text-xs text-green-400">
                <CheckCircle className="w-3 h-3" />
                All complete
              </span>
            )}
          </div>
          
          {files.map((file) => {
            const FileIcon = getFileIcon(file.type)
            
            return (
              <div 
                key={file.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-glass-border group"
              >
                <div className="p-2 rounded-lg bg-secondary/60">
                  <FileIcon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground truncate pr-2">{file.name}</p>
                    <button 
                      onClick={(e) => { e.stopPropagation(); removeFile(file.id) }}
                      className="p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-secondary/60 transition-all"
                    >
                      <X className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">{formatFileSize(file.size)}</span>
                    
                    {file.status === "uploading" && (
                      <>
                        <span className="text-xs text-muted-foreground">•</span>
                        <div className="flex-1 max-w-24 h-1 rounded-full bg-secondary/60 overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-200"
                            style={{
                              width: `${Math.min(100, file.progress)}%`,
                              background: "linear-gradient(90deg, var(--iridescent-1), var(--iridescent-2))"
                            }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{Math.round(file.progress)}%</span>
                      </>
                    )}
                    
                    {file.status === "complete" && (
                      <>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-green-400">Complete</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
