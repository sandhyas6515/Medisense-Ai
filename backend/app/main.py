from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, reports, chat, medication, dashboard, health

app = FastAPI(
    title="MediSense AI Backend",
    description="Production-ready FastAPI medical intelligence REST server.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(reports.router)
app.include_router(chat.router)
app.include_router(medication.router)
app.include_router(dashboard.router)
app.include_router(health.router)

@app.get("/")
def root():
    return {
        "message": "MediSense AI FastAPI Server Running",
        "docs": "/docs",
        "health": "/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
