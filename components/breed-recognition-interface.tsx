"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, Camera, X, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import Image from "next/image"

interface RecognitionResult {
  breed: string
  confidence: number
  animalType: "cattle" | "buffalo"
  characteristics: string[]
  recommendations: string[]
}

export function BreedRecognitionInterface() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<RecognitionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  const handleImageSelect = useCallback((file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      setError("Image size should be less than 10MB")
      return
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file")
      return
    }

    setSelectedImage(file)
    setError(null)
    setResult(null)

    const reader = new FileReader()
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      const files = Array.from(e.dataTransfer.files)
      if (files.length > 0) {
        handleImageSelect(files[0])
      }
    },
    [handleImageSelect],
  )

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files && files.length > 0) {
        handleImageSelect(files[0])
      }
    },
    [handleImageSelect],
  )

  const analyzeImage = async () => {
    if (!selectedImage) return

    setIsAnalyzing(true)
    setError(null)
    setProgress(0)

    try {
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      // Create form data for API call
      const formData = new FormData()
      formData.append("image", selectedImage)

      // Call the AI analysis API
      const response = await fetch("/api/analyze-breed", {
        method: "POST",
        body: formData,
      })

      clearInterval(progressInterval)
      setProgress(100)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to analyze image")
      }

      const result: RecognitionResult = await response.json()
      setResult(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze image. Please try again.")
    } finally {
      setIsAnalyzing(false)
      setProgress(0)
    }
  }

  const resetInterface = () => {
    setSelectedImage(null)
    setImagePreview(null)
    setResult(null)
    setError(null)
    setIsAnalyzing(false)
    setProgress(0)
  }

  return (
    <div className="space-y-6">
      {/* Image Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Upload Image
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!imagePreview ? (
            <div
              className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => document.getElementById("file-input")?.click()}
            >
              <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium text-foreground mb-2">Drop your image here or click to browse</p>
              <p className="text-sm text-muted-foreground mb-4">Supports JPG, PNG, WebP files up to 10MB</p>
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Choose File
              </Button>
              <input id="file-input" type="file" accept="image/*" onChange={handleFileInput} className="hidden" />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative">
                <Image
                  src={imagePreview || "/placeholder.svg"}
                  alt="Selected image"
                  width={400}
                  height={300}
                  className="w-full max-w-md mx-auto rounded-lg object-cover"
                />
                <Button variant="destructive" size="sm" className="absolute top-2 right-2" onClick={resetInterface}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex justify-center gap-4">
                <Button onClick={analyzeImage} disabled={isAnalyzing} size="lg">
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Analyze Breed
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={resetInterface}>
                  Upload New Image
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Analysis Progress */}
      {isAnalyzing && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Analyzing image...</span>
                <span className="text-sm text-muted-foreground">{progress}%</span>
              </div>
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-muted-foreground text-center">
                Our AI is processing your image to identify the breed
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results Section */}
      {result && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Recognition Results</span>
                <Badge variant="secondary" className="text-lg px-3 py-1">
                  {result.confidence}% Confidence
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">{result.breed}</h3>
                  <Badge variant="outline" className="mb-4">
                    {result.animalType === "cattle" ? "Cattle" : "Buffalo"}
                  </Badge>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Key Characteristics:</h4>
                  <ul className="space-y-1">
                    {result.characteristics.map((characteristic, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                        {characteristic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {result.recommendations.map((recommendation, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                    {recommendation}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button onClick={resetInterface} variant="outline" size="lg">
              Analyze Another Image
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
