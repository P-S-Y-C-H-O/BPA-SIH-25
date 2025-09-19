"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MapPin, Milk, Weight } from "lucide-react"
import Image from "next/image"

interface Breed {
  id: string
  name: string
  type: "cattle" | "buffalo"
  origin: string
  characteristics: string[]
  milkYield: string
  weight: string
  image: string
  description: string
  specialFeatures: string[]
}

const breedsData: Breed[] = [
  {
    id: "gir",
    name: "Gir",
    type: "cattle",
    origin: "Gujarat",
    characteristics: ["Distinctive hump", "Long curved horns", "White to light gray coat", "Drooping ears"],
    milkYield: "1,200-1,800 L/lactation",
    weight: "385-400 kg",
    image: "/gir-cattle-breed.jpg",
    description:
      "The Gir is one of the principal Zebu breeds originating in India. Known for their excellent milk production and heat tolerance.",
    specialFeatures: ["Heat tolerant", "Disease resistant", "Good mothering ability"],
  },
  {
    id: "sahiwal",
    name: "Sahiwal",
    type: "cattle",
    origin: "Punjab, Pakistan",
    characteristics: ["Reddish dun color", "Loose skin", "Medium-sized horns", "Well-developed udder"],
    milkYield: "2,270-2,500 L/lactation",
    weight: "300-400 kg",
    image: "/sahiwal-cattle-breed.jpg",
    description:
      "Sahiwal is considered one of the best dairy breeds among zebu cattle, known for high milk yield and adaptability.",
    specialFeatures: ["High milk yield", "Tick resistant", "Adaptable to various climates"],
  },
  {
    id: "red-sindhi",
    name: "Red Sindhi",
    type: "cattle",
    origin: "Sindh (now Pakistan)",
    characteristics: ["Red color", "Compact body", "Small to medium horns", "Good udder development"],
    milkYield: "1,800-2,270 L/lactation",
    weight: "300-340 kg",
    image: "/red-sindhi-cattle-breed.jpg",
    description: "Red Sindhi cattle are known for their hardiness and good milk production in tropical conditions.",
    specialFeatures: ["Heat tolerant", "Good fertility", "Docile temperament"],
  },
  {
    id: "murrah",
    name: "Murrah",
    type: "buffalo",
    origin: "Haryana",
    characteristics: ["Jet black color", "Curved horns", "Heavy body", "Well-developed udder"],
    milkYield: "1,800-2,500 L/lactation",
    weight: "450-650 kg",
    image: "/murrah-buffalo-breed.jpg",
    description:
      "Murrah is the most popular buffalo breed in India, known for highest milk production among buffalo breeds.",
    specialFeatures: ["Highest milk yield", "Rich milk fat content", "Good breeding efficiency"],
  },
  {
    id: "nili-ravi",
    name: "Nili-Ravi",
    type: "buffalo",
    origin: "Punjab",
    characteristics: ["Dark color with white markings", "Large body size", "Curved horns", "Prominent forehead"],
    milkYield: "2,000-2,700 L/lactation",
    weight: "450-700 kg",
    image: "/nili-ravi-buffalo-breed.jpg",
    description:
      "Nili-Ravi is known for excellent milk production and is well adapted to the climate of northern India.",
    specialFeatures: ["High milk production", "Good fertility", "Heat tolerant"],
  },
  {
    id: "surti",
    name: "Surti",
    type: "buffalo",
    origin: "Gujarat",
    characteristics: ["Medium size", "Light to dark gray color", "Curved horns", "Compact body"],
    milkYield: "1,200-1,800 L/lactation",
    weight: "400-500 kg",
    image: "/surti-buffalo-breed.jpg",
    description:
      "Surti buffalo is known for rich milk quality and is well adapted to the semi-arid regions of Gujarat.",
    specialFeatures: ["Rich milk quality", "Drought tolerant", "Good grazing ability"],
  },
]

export function BreedDatabase() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState<"all" | "cattle" | "buffalo">("all")
  const [selectedBreed, setSelectedBreed] = useState<Breed | null>(null)

  const filteredBreeds = useMemo(() => {
    return breedsData.filter((breed) => {
      const matchesSearch =
        breed.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        breed.origin.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesType = selectedType === "all" || breed.type === selectedType
      return matchesSearch && matchesType
    })
  }, [searchTerm, selectedType])

  if (selectedBreed) {
    return (
      <div className="space-y-6">
        <Button variant="outline" onClick={() => setSelectedBreed(null)} className="mb-4">
          ← Back to Breeds
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Image
              src={selectedBreed.image || "/placeholder.svg"}
              alt={selectedBreed.name}
              width={500}
              height={400}
              className="w-full rounded-lg object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-foreground">{selectedBreed.name}</h1>
                <Badge variant="secondary" className="capitalize">
                  {selectedBreed.type}
                </Badge>
              </div>
              <div className="flex items-center text-muted-foreground mb-4">
                <MapPin className="w-4 h-4 mr-1" />
                {selectedBreed.origin}
              </div>
              <p className="text-muted-foreground">{selectedBreed.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Milk className="w-4 h-4 text-primary" />
                    <span className="font-medium">Milk Yield</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedBreed.milkYield}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Weight className="w-4 h-4 text-primary" />
                    <span className="font-medium">Weight</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedBreed.weight}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Physical Characteristics</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {selectedBreed.characteristics.map((characteristic, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                    {characteristic}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Special Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {selectedBreed.specialFeatures.map((feature, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search breeds by name or origin..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedType} onValueChange={(value: "all" | "cattle" | "buffalo") => setSelectedType(value)}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="cattle">Cattle</SelectItem>
            <SelectItem value="buffalo">Buffalo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Breed Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBreeds.map((breed) => (
          <Card
            key={breed.id}
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedBreed(breed)}
          >
            <div className="aspect-video relative">
              <Image
                src={breed.image || "/placeholder.svg"}
                alt={breed.name}
                fill
                className="object-cover rounded-t-lg"
              />
            </div>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{breed.name}</CardTitle>
                <Badge variant="outline" className="capitalize">
                  {breed.type}
                </Badge>
              </div>
              <div className="flex items-center text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 mr-1" />
                {breed.origin}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center">
                    <Milk className="w-4 h-4 mr-1 text-primary" />
                    Milk Yield
                  </span>
                  <span className="text-muted-foreground">{breed.milkYield}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center">
                    <Weight className="w-4 h-4 mr-1 text-primary" />
                    Weight
                  </span>
                  <span className="text-muted-foreground">{breed.weight}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBreeds.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No breeds found matching your search criteria.</p>
        </div>
      )}
    </div>
  )
}
