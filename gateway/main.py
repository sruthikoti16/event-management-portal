from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from controllers.init import AuthenticationRouter, EventRouter

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(AuthenticationRouter)
app.include_router(EventRouter)

@app.get("/")
def home():
    return "Started...."