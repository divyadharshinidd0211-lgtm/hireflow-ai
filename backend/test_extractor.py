
from pathlib import Path
from resume_extractor import extract_resume_text

# Find the uploads folder
UPLOAD_FOLDER = Path(__file__).parent / "uploads"

# Get the first PDF available
pdf_files = list(UPLOAD_FOLDER.glob("*.pdf"))

if not pdf_files:
    print("No PDF resumes found in uploads folder.")

else:
    pdf_path = pdf_files[0]

    print("Testing PDF:", pdf_path.name)

    result = extract_resume_text(str(pdf_path))

    print("\nStatus:", result["message"])

    if result["success"]:
        print("\nExtracted Resume Text:")
        print(result["text"])
    else:
        print("\nExtraction failed.")
