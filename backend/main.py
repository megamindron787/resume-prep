from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles


app = FastAPI()

app.mount("/static", StaticFiles(directory="frontend"), name="static")

@app.get("/login")
async def login():
    return FileResponse("./frontend/login.html")

@app.get("/register")
async def register():
    return FileResponse("./frontend/register.html")

