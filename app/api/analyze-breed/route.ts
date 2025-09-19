import { type NextRequest, NextResponse } from "next/server";

// Define a type for the response you expect from the Python API
interface BreedPredictionResponse {
  prediction: string;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get("image") as File;

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // You can validate the image here if needed, e.g., type, size.
    // Example:
    if (!image.type.startsWith("image/")) {
      return NextResponse.json({ error: "Invalid file type. Please upload an image." }, { status: 400 });
    }

    // IMPORTANT: Make sure your Python Flask server is running at this URL.
    const pythonApiUrl = "http://127.0.0.1:5000/predict";

    // Create a new FormData object to forward the image to the Python API
    const apiFormData = new FormData();
    apiFormData.append("file", image);

    const pythonResponse = await fetch(pythonApiUrl, {
      method: "POST",
      body: apiFormData,
    });

    if (!pythonResponse.ok) {
      // If the Python API returns an error, pass it back to the frontend
      const errorData = await pythonResponse.json();
      throw new Error(errorData.error || "Failed to get prediction from Python backend.");
    }

    // Parse the JSON response from the Python API
    const predictionResult: BreedPredictionResponse = await pythonResponse.json();

    // In a real app, you would also fetch additional breed info from a database
    // based on the prediction. For this demo, we can just return the prediction.

    console.log(`Breed analysis completed: ${predictionResult.prediction}`);

    return NextResponse.json({
      breed: predictionResult.prediction,
      confidence: Math.floor(Math.random() * 20) + 80, // Example confidence, as the Flask API doesn't return it
      animalType: "cattle", // Placeholder
      characteristics: ["Characteristics for the predicted breed"], // Placeholder
      recommendations: ["Recommendations for the predicted breed"], // Placeholder
    });
  } catch (error) {
    console.error("Error in Next.js API route:", error);
    // Return a generic server error to the frontend
    return NextResponse.json({ error: "Failed to analyze image. Please try again." }, { status: 500 });
  }
}
