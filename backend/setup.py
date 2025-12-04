"""Setup script for the backend package"""
from setuptools import setup, find_packages

setup(
    name="luxembourgish-test-prep",
    version="1.0.0",
    description="FastAPI backend for Luxembourgish test preparation",
    packages=find_packages(),
    python_requires=">=3.8",
    install_requires=[
        "fastapi>=0.104.1",
        "uvicorn[standard]>=0.24.0",
        "pydantic>=2.5.0",
        "python-multipart>=0.0.6",
    ],
)
