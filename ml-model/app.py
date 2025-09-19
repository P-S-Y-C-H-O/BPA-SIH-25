from flask import Flask, request, jsonify
from torchvision import transforms
from PIL import Image
import torch
import torch.nn as nn

# NOTE: You'll need to define these functions here or import them from your original script.
#       Let's assume you've placed the original functions here for simplicity.
# --- Start of functions from script.py ---

class_labels = [
    "Alambadi", "Amritmahal", "Ayrshire", "Banni", "Bargur", "Bhadawari", "Brown_Swiss", "Dangi", "Deoni", "Gir",
    "Guernsey", "Hallikar", "Hariana", "Holstein_Friesian", "Jaffrabadi", "Jersey", "Kangayam", "Kankrej", "Kasargod",
    "Kenkatha", "Kherigarh", "Khillari", "Krishna_Valley", "Malnad_gidda", "Mehsana", "Murrah", "Nagori", "Nagpuri",
    "Nili_Ravi", "Nimari", "Ongole", "Pulikulam", "Rathi", "Red_Dane", "Red_Sindhi", "Sahiwal", "Surti", "Tharparkar",
    "Toda", "Umblachery", "Vechur"
]

def load_model(model_path, device):
    # This is your existing model loading logic.
    try:
        model = torch.jit.load(model_path, map_location=device)
        model.eval()
        return model
    except Exception:
        model = torch.load(model_path, map_location=device)
        if isinstance(model, nn.Module):
            model.eval()
            return model
        else:
            raise ValueError("The .pt file does not contain a valid model")

def preprocess_image(image):
    # This is your existing image preprocessing logic.
    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
    ])
    return transform(image).unsqueeze(0)

def predict(model, image_tensor, device):
    # This is your existing prediction logic.
    with torch.no_grad():
        image_tensor = image_tensor.to(device)
        outputs = model(image_tensor)
        _, predicted = outputs.max(1)
        class_idx = predicted.item()
        return class_labels[class_idx]

# --- End of functions from script.py ---

# Initialize the Flask app
app = Flask(__name__)
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model_path = 'swin_small_scripted.pt'
model = load_model(model_path, device)

# Define the API endpoint for predictions
@app.route('/predict', methods=['POST'])
def predict_breed():
    # Check if a file was uploaded
    if 'file' not in request.files:
        return jsonify({"error": "No file part in the request"}), 400

    file = request.files['file']

    # Check if the file is empty
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    if file:
        # Open the image from the in-memory file stream
        image = Image.open(file.stream).convert("RGB")
        image_tensor = preprocess_image(image)
        prediction = predict(model, image_tensor, device)

        return jsonify({"prediction": prediction})

if __name__ == '__main__':
    # Run the Flask app
    app.run(debug=True) # Turn off debug=True in production
