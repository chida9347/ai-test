from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from google import genai

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = genai.Client()


@app.get("/")
def home():
    return {"message": "Backend is working!"}


@app.get("/ask")
def ask_ai(question: str):
    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=question
    )

    return {"answer": response.text}