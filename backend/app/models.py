from enum import Enum
from typing import Literal

from pydantic import BaseModel, Field, field_validator, model_validator


class ChunkMethod(str, Enum):
    simple = "simple"
    recursive = "recursive"


DEFAULT_SEPARATORS = ["\n\n", "\n", ". ", " ", ""]


class ChunkRequest(BaseModel):
    text: str = Field(..., min_length=1)
    method: ChunkMethod = ChunkMethod.simple
    chunk_size: int = Field(default=500, ge=1)
    chunk_overlap: int = Field(default=100, ge=0)
    separators: list[str] = Field(default_factory=lambda: list(DEFAULT_SEPARATORS))

    @field_validator("text")
    @classmethod
    def text_not_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("text must not be empty or whitespace-only")
        return value

    @model_validator(mode="after")
    def overlap_less_than_size(self) -> "ChunkRequest":
        # Recursive always uses overlap 0; skip validation for that method.
        if self.method == ChunkMethod.recursive:
            return self
        if self.chunk_overlap >= self.chunk_size:
            raise ValueError("chunk_overlap must be less than chunk_size")
        return self


class ChunkItem(BaseModel):
    id: int
    text: str
    start: int
    end: int
    length: int


class ChunkStats(BaseModel):
    count: int
    avg_size: float
    min_size: int
    max_size: int


class MethodResult(BaseModel):
    method: Literal["simple", "recursive"]
    chunks: list[ChunkItem]
    stats: ChunkStats


class ChunkResponse(BaseModel):
    results: list[MethodResult]
