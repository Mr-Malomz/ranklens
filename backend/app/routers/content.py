from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class ContentAnalyzeRequest(BaseModel):
    keyword: str
    region: str | None = None
    draft: str


class ContentAnalyzeResponse(BaseModel):
    keyword: str
    # Full schema is sketched in the next step (scores, highlights, suggestions)
    placeholder: bool = True


@router.post("/analyze", response_model=ContentAnalyzeResponse)
def analyze_content(req: ContentAnalyzeRequest) -> ContentAnalyzeResponse:
    return ContentAnalyzeResponse(keyword=req.keyword)
