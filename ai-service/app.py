from flask import Flask, request, jsonify
from groq import Groq
from dotenv import load_dotenv
import os
import random

load_dotenv()

app = Flask(__name__)

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

@app.route("/health")
def health():
    return {"status": "running"}

@app.route("/describe", methods=["POST"])
def describe():

    data = request.json

    company = data.get("company")

    prompt = f"""
    Generate a professional AI risk narrative
    for company: {company}

    Include:
    - operational risk
    - compliance risk
    - cybersecurity risk
    - AI recommendation

    Keep it professional and concise.
    """

    chat_completion = client.chat.completions.create(
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        model="llama-3.3-70b-versatile",
    )

    ai_response = chat_completion.choices[0].message.content

    score = random.randint(60, 95)

    return jsonify({
        "company": company,
        "description": ai_response,
        "riskScore": score
    })

if __name__ == "__main__":
    app.run(port=5000, debug=True)