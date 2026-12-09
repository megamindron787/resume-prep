from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from backend.database import init_db
from pydantic import BaseModel, Field
import sqlite3
app = FastAPI()

init_db()

app.mount("/static", StaticFiles(directory="frontend"), name="static")

class registerUser(BaseModel):
    username: str = Field(min_length = 3, max_length = 30)
    password: str = Field(min_length = 3, max_length = 30)

@app.get("/")
async def loginUser():
    return FileResponse("./frontend/login.html")

@app.get("/upload")
async def home():
    return FileResponse("./frontend/register.html")

@app.get("/register")
async def register():
    return FileResponse("./frontend/register.html")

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


