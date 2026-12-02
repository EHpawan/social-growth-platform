from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")
    app_name: str = "Social Growth Platform"
    environment: str = "development"
    debug: bool = False
    api_v1_prefix: str = "/api/v1"
    secret_key: str = "unsafe-development-key-change-me"
    database_url: str = "postgresql+psycopg://sgp:sgp_dev_only@localhost:5432/social_growth"
    redis_url: str = "redis://localhost:6379/0"
    cors_origins: str = "http://localhost:5173"


@lru_cache
def get_settings() -> Settings:
    return Settings()
