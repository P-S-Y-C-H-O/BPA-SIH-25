import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BreedRecognitionInterface } from "@/components/breed-recognition-interface"

export default function RecognizePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">Breed Recognition</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Upload an image of your cattle or buffalo to identify the breed using our AI-powered recognition system.
            </p>
          </div>
          <BreedRecognitionInterface />
        </div>
      </main>
      <Footer />
    </div>
  )
}
