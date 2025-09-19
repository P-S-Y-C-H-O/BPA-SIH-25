import { Card, CardContent } from "@/components/ui/card"

export function StatsSection() {
  const stats = [
    { number: "50+", label: "Indian Breeds Supported" },
    { number: "95%", label: "Accuracy Rate" },
    { number: "10K+", label: "Images Processed" },
    { number: "24/7", label: "Available Support" },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Trusted by Agricultural Professionals</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI system has been developed in collaboration with veterinary experts and agricultural institutions
            across India.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
