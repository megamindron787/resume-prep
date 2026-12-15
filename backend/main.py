from fastapi import FastAPI
from backend.database import init_db
from pydantic import BaseModel, Field
import sqlite3
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

init_db()

class registerUser(BaseModel):
    username: str = Field(min_length = 3, max_length = 30)
    password: str = Field(min_length = 3, max_length = 30)

origins = [
    "https://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=true,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/api/v1/register")
def register_user(user : registerUser):
    conn = sqlite3.connect("user_data.db")
    curr = conn.cursor()

    curr.execute(
        "INSERT INTO userData (username,password) VALUES(?,?)",
        (user.username,user.password)
    )

    conn.commit()
    conn.close()


