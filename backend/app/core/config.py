from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Renovation Platform API"
    frontend_url: str = "http://localhost:3000"
    database_url: str
    secret_key: str

    model_config = SettingsConfigDict(env_file=".env")


settings = Settings()