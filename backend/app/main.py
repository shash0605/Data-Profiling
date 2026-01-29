from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.schemas import ProfilingJob, ProfilingResult
from app.profiling import run_profiling_logic
from app.database import SessionLocal, engine
from app import models

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/profiling/job", response_model=ProfilingResult)
def run_profiling(job: ProfilingJob, db: Session = Depends(get_db)):
    target_db_url = job.database_url or "sqlite:///test.db"

    try:
        row_count, column_count, null_count, score = run_profiling_logic(
            target_db_url, job.table_name
        )

        from app.profiling import get_ai_analysis
        ai_msg = get_ai_analysis(row_count, null_count, score)

        new_profile = models.ProfileHistory(
            table_name=job.table_name,
            row_count=row_count,
            column_count=column_count,
            null_count=null_count,
            quality_score=score
        )
        db.add(new_profile)
        db.commit()

        return ProfilingResult(
            table_name=job.table_name,
            row_count=row_count,
            column_count=column_count,
            null_count=null_count,
            data_quality_score=score,
            message=ai_msg
        )

    except Exception as e:
        print(f"Error occurred: {e}")
        raise HTTPException(
            status_code=400,
            detail=f"Error profiling table '{job.table_name}': {str(e)}"
        )

@app.get("/profiling/history/{table_name}")
def get_history(table_name: str, db: Session = Depends(get_db)):
    history = db.query(models.ProfileHistory).filter(
        models.ProfileHistory.table_name == table_name
    ).order_by(models.ProfileHistory.created_at.desc()).all()
    return history

@app.get("/profiling/history/{table_name}")
def get_history(table_name: str, db: Session = Depends(get_db)):
    history = db.query(models.ProfileHistory).filter(
        models.ProfileHistory.table_name == table_name
    ).order_by(models.ProfileHistory.created_at.desc()).all()
    return history

@app.get("/")
def read_root():
    return {"status": "Backend is running", "docs": "/docs"}