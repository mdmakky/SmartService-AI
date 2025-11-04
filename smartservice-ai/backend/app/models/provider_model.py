from pydantic import BaseModel


class Provider(BaseModel):
    id: int
    name: str
    category: str
    rating: float
