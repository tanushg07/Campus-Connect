import os
from datetime import timedelta

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'campus-connect-secret-2024')
    SQLALCHEMY_DATABASE_URI = 'sqlite:///database.db'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'jwt-campus-connect-secret')
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(days=7)
    CORS_HEADERS = 'Content-Type'
