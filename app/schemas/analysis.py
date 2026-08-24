from pydantic import BaseModel, Field

class Job(BaseModel):
    title: str

    company: str | None = None

    description: str

    required_skills: list[str] = Field(default_factory=list)

    desired_skills: list[str] = Field(default_factory=list)

    responsibilities: list[str] = Field(default_factory=list)

    requirements: list[str] = Field(default_factory=list)

    location: str | None = None
    
    employment_type: str | None = None

    level: str | None = None