import os
import uuid
from fastapi import UploadFile, HTTPException

# Base directory for static files (mounted at /static in FastAPI)
BASE_STATIC_DIR = "/app/resource"

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".pdf", ".mp4"}

def is_allowed_file(filename: str) -> bool:
    _, ext = os.path.splitext(filename.lower())
    return ext in ALLOWED_EXTENSIONS

async def save_upload_file(upload_file: UploadFile, dir: str) -> str:
    """
    Save uploaded file to static directory and return the URL path.
    
    Args:
        upload_file: FastAPI UploadFile object
        dir: Subdirectory within static folder (e.g., "images", "documents")
    
    Returns:
        URL path that can be accessed via /static/{dir}/{filename}
    """
    if not is_allowed_file(upload_file.filename):
        raise HTTPException(status_code=400, detail="Only listed files are allowed (.jpg, .jpeg, .png, .webp, .pdf)")

    # Get file extension from original filename
    _, ext = os.path.splitext(upload_file.filename)
    unique_filename = f"{uuid.uuid4().hex}{ext}"
    
    # Clean directory path (remove leading/trailing slashes)
    folder_path = dir.strip("/")
    
    # Create full directory path: static/{dir}
    save_dir = os.path.join(BASE_STATIC_DIR, folder_path)
    os.makedirs(save_dir, exist_ok=True)
    
    # Full file path
    file_path = os.path.join(save_dir, unique_filename)

    try:
        # Read file contents
        contents = await upload_file.read()
        
        # Write to disk
        with open(file_path, "wb") as f:
            f.write(contents)
        
        # Return URL path (accessible via /static mount)
        return f"/static/{folder_path}/{unique_filename}"

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")
    finally:
        await upload_file.close()


def delete_file_if_exists(file_path: str):
    """
    Delete a file from the static directory.
    
    Args:
        file_path: URL path like "/static/{dir}/{filename}" or relative path
    """
    try:
        # If it's a URL path starting with /static, convert to file system path
        if file_path.startswith("/static/"):
            # Remove /static/ prefix to get relative path
            relative_path = file_path.replace("/static/", "")
            full_path = os.path.join(BASE_STATIC_DIR, relative_path)
        else:
            # Assume it's already a relative or absolute path
            if os.path.isabs(file_path):
                full_path = file_path
            else:
                full_path = os.path.join(BASE_STATIC_DIR, file_path)
        
        # Check if file exists and delete
        if os.path.exists(full_path):
            os.remove(full_path)
        else:
            # File doesn't exist, but that's okay - just log it
            pass

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Delete failed: {str(e)}")
