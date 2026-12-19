from fastapi import FastAPI,HTTPException
from backend.database import init_db
from pydantic import BaseModel, Field
import sqlite3
from fastapi.middleware.cors import CORSMiddleware
from pwdlib import PasswordHash

app = FastAPI()

init_db()

password_hash = PasswordHash.recommended()

class registerUser(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    password: str = Field(min_length=6, max_length=50)

class loginUser(BaseModel):
    username: str
    password: str

origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/v1/register")
def register_user(user: registerUser):
    conn = sqlite3.connect("backend/user_data.db")
    curr = conn.cursor()

    curr.execute(
        "SELECT * FROM users WHERE username = ?",(user.username,)
    )
    existing_user = curr.fetchone()

    if existing_user :
        conn.close()
        raise HTTPException(status_code=409,detail="username already exists")
    
    else:
        hashed_password = password_hash.hash(user.password)
        curr.execute("INSERT INTO users (username,password) VALUES(?,?)",(user.username,hashed_password))

        conn.commit()
        conn.close()

        return {"message" : f"{user.username} registered succesfully"}

@app.post("/api/v1/login")
def login_user(user: loginUser):
    conn = sqlite3.connect("backend/user_data.db")
    curr = conn.cursor()

    curr.execute("SELECT * FROM users WHERE username = ?",(user.username,))
    existing_user = curr.fetchone()

    if not existing_user:
        conn.close()
        raise HTTPException(status_code=401,detail="invalid username or password")

    stored_password = existing_user[2]

    if not password_hash.verify(user.password,stored_password):
        conn.close()
        raise HTTPException(status_code=401,detail="invalid password")

    else:
        conn.close()
        return{"message":"login succesfull","username":user.username}





