import os

DB_USER = "studyuser"
DB_PASSWORD = "studypass"
DB_HOST = "localhost"
DB_NAME = "study_scheduler_db_2"

SQLALCHEMY_DATABASE_URI = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}/{DB_NAME}"
SQLALCHEMY_TRACK_MODIFICATIONS = False
JWT_SECRET_KEY = "super-secret-key"  # change later