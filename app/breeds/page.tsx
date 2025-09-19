import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BreedDatabase } from "@/components/breed-database"

export default function BreedsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">Indian Cattle & Buffalo Breeds</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive database of indigenous and crossbred cattle and buffalo breeds found across India, with
              detailed characteristics and care recommendations.
            </p>
          </div>
          <BreedDatabase />
        </div>
      </main>
      <Footer />
    </div>
  )
}
