from flask import Flask, render_template, request, jsonify, send_file
import os
import pytesseract
from PIL import Image
from fpdf import FPDF

app = Flask(__name__)

# Set Tesseract OCR Path (Change this based on your OS)
pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"  # Windows
# pytesseract.pytesseract.tesseract_cmd = "/usr/bin/tesseract"  # Linux/Mac (Uncomment if using Linux/Mac)

# Ensure uploads folder exists
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/upload", methods=["POST"])
def upload():
    if "image" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["image"]
    if file.filename == "":
        return jsonify({"error": "No selected file"}), 400
    
    try:
        file_path = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
        file.save(file_path)

        # Open the image and convert it to text
        with Image.open(file_path) as img:
            extracted_text = pytesseract.image_to_string(img).strip()

        # Save extracted text as PDF
        pdf_path = os.path.join(app.config["UPLOAD_FOLDER"], "extracted_text.pdf")
        pdf = FPDF()
        pdf.add_page()
        pdf.set_font("Arial", size=12)
        pdf.multi_cell(0, 10, extracted_text)
        pdf.output(pdf_path)

        # Save image as JPG
        jpg_path = os.path.join(app.config["UPLOAD_FOLDER"], "extracted_image.jpg")
        img.convert("RGB").save(jpg_path, "JPEG")
        
        return jsonify({
            "text": extracted_text,
            "pdf_url": "/download/pdf",
            "jpg_url": "/download/jpg"
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/download/pdf")
def download_pdf():
    pdf_path = os.path.join(app.config["UPLOAD_FOLDER"], "extracted_text.pdf")
    return send_file(pdf_path, as_attachment=True)

@app.route("/download/jpg")
def download_jpg():
    jpg_path = os.path.join(app.config["UPLOAD_FOLDER"], "extracted_image.jpg")
    return send_file(jpg_path, as_attachment=True)

if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)
