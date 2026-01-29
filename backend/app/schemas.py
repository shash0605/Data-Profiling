from pydantic import BaseModel
from typing import Optional

class ProfilingJob(BaseModel):
    table_name: str
    database_url: Optional[str] = None

class ProfilingResult(BaseModel):
    table_name: str
    row_count: int
    column_count: int
    null_count: int
    data_quality_score: float
    message: str