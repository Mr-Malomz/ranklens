from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class KeywordAnalyzeRequest(BaseModel):
    keyword: str
    region: str | None = None


class KeywordAnalyzeResponse(BaseModel):
    keyword: str
    region: str | None = None
    # Full schema is sketched in the next step (intent, outline, terms, questions, word_count_range)
    placeholder: bool = True


@router.post("/analyze", response_model=KeywordAnalyzeResponse)
def analyze_keyword(req: KeywordAnalyzeRequest) -> KeywordAnalyzeResponse:
    return KeywordAnalyzeResponse(keyword=req.keyword, region=req.region)
