from flask import Flask, render_template, request, jsonify
import google.generativeai as genai

app = Flask(__name__)

# Configure Gemini
GEMINI_API_KEY = "Ab8RN6LhI9MBUlzUycws7wdPCRHF0Zq8A7oDyaEe7kvnh30k2A"
genai.configure(api_key=GEMINI_API_KEY)

model = genai.GenerativeModel("gemini-1.5-flash")

# Routes
@app.route("/")
def home():
    return render_template("index.html")

@app.route("/login")
def login():
    return render_template("login.html")

@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")

@app.route("/employee")
def employee():
    return render_template("employee.html")

@app.route("/customer-support")
def customer_support():
    return render_template("customer-support.html")

@app.route("/knowledge")
def knowledge():
    return render_template("knowledge.html")

@app.route("/document")
def document():
    return render_template("document.html")

@app.route("/workflow")
def workflow():
    return render_template("workflow.html")

@app.route("/personalization")
def personalization():
    return render_template("personalization.html")

# Gemini API endpoint
@app.route("/generate", methods=["POST"])
def generate():
    try:
        data = request.get_json()
        prompt = data.get("prompt", "")

        response = model.generate_content(prompt)

        return jsonify({
            "response": response.text
        })

    except Exception as e:
        error_message = str(e)

        if "429" in error_message or "quota" in error_message.lower():
            return jsonify({
                "response": "⚠️ SmartAI Hub has temporarily reached the Gemini API free usage limit. Please try again later or use a different API key."
            })

        return jsonify({
            "response": "❌ Something went wrong while generating the AI response. Please try again."
        })