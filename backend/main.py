
from pathlib import Path
from resume_extractor import extract_resume_text
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
from uuid import uuid4
import shutil

app = FastAPI(
    title="HireFlow AI",
    description="AI-powered HR Recruitment Assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Upload settings
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB
MAX_FILES = 20

@app.get("/")
async def home():
    return {
        "message": "Welcome to HireFlow AI Backend!",
        "status": "Running"
    }

@app.get("/api/health")
async def health_check():
    return {
        "success": True,
        "message": "HireFlow AI backend is connected successfully!"
    }

@app.post("/api/upload-resumes")
async def upload_resumes(
    files: list[UploadFile] = File(...)
):

    if not files:
        raise HTTPException(
            status_code=400,
            detail="Please upload at least one resume."
        )

    if len(files) > MAX_FILES:
        raise HTTPException(
            status_code=400,
            detail=f"Maximum {MAX_FILES} files allowed."
        )

    uploaded_files = []

    for file in files:

        original_name = Path(file.filename or "").name

        if not original_name.lower().endswith(".pdf"):
            raise HTTPException(
                status_code=400,
                detail=f"{original_name}: Only PDF files are allowed."
            )

        file_id = str(uuid4())
        safe_filename = f"{file_id}.pdf"
        file_path = UPLOAD_DIR / safe_filename

        try:
            content = await file.read()

            if not content:
                raise HTTPException(
                    status_code=400,
                    detail=f"{original_name}: Empty file."
                )

            if len(content) > MAX_FILE_SIZE:
                raise HTTPException(
                    status_code=400,
                    detail=f"{original_name}: File exceeds 5 MB."
                )

            # Basic PDF signature validation
            if not content.startswith(b"%PDF-"):
                raise HTTPException(
                    status_code=400,
                    detail=f"{original_name}: Invalid PDF file."
                )

            with file_path.open("wb") as buffer:
                buffer.write(content)

            uploaded_files.append({
                "id": file_id,
                "filename": original_name,
                "stored_as": safe_filename,
                "size": len(content),
                "status": "Uploaded successfully"
            })

        except HTTPException:
            raise

        finally:
            await file.close()

    return {
        "success": True,
        "message": f"{len(uploaded_files)} resumes uploaded successfully.",
        "total_uploaded": len(uploaded_files),
        "files": uploaded_files
    }

# Resume Text Extraction API

@app.get("/api/extract-resumes")
def extract_all_resumes():

    upload_folder = Path(__file__).parent / "uploads"

    if not upload_folder.exists():
        return {
            "success": False,
            "message": "Uploads folder not found.",
            "resumes": []
        }

    pdf_files = list(upload_folder.glob("*.pdf"))

    if not pdf_files:
        return {
            "success": False,
            "message": "No PDF resumes found.",
            "resumes": []
        }

    extracted_resumes = []

    for pdf_path in pdf_files:

        result = extract_resume_text(str(pdf_path))

        extracted_resumes.append({
            "filename": pdf_path.name,
            "success": result["success"],
            "text": result["text"],
            "message": result["message"]
        })

    return {
        "success": True,
        "total_resumes": len(extracted_resumes),
        "resumes": extracted_resumes
    }
