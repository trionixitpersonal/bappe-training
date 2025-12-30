from fastapi import FastAPI , APIRouter, HTTPException, UploadFile, File, Form,status
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from pydantic import BaseModel, Field, ValidationError, field_validator, model_validator
from urllib.parse import urlparse
from sqlalchemy import inspect as sqlalchemy_inspect
from sqlalchemy.exc import SQLAlchemyError, IntegrityError
import logging
from typing import Optional, Annotated, Union, List
from datetime import datetime
from uuid import UUID
import uuid
import os
import json


from util.uploadFile import save_upload_file, is_allowed_file
from util.dependency import SessionDep

from models.sqlModels import Program, Instructor, Course, CoursePart, CourseLevelEnum, Lesson, LessonResource, ResourceTypeEnum



router = APIRouter(prefix= "/crud/create", tags=['create'])
logger = logging.getLogger(__name__)


image_dir = "images"
resources_dir = "resources"



# Response Schema
class ProgramResponse(BaseModel):
    id: UUID
    title: str
    slug: str
    description: str
    thumbnail_url: Optional[str] = None
    alt_text: Optional[str] = None
    is_active: bool
    display_order: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class SocialLinksModel(BaseModel):
    website: Optional[str] = None
    linkedin: Optional[str] = None
    twitter: Optional[str] = None
    facebook: Optional[str] = None
    instagram: Optional[str] = None
    youtube: Optional[str] = None
    github: Optional[str] = None

    @field_validator('website', 'linkedin', 'twitter', 'facebook', 'instagram', 'youtube', 'github', mode='before')
    @classmethod
    def validate_url(cls, v):
        if v is None or v == "":
            return None
        if isinstance(v, str):
            v = v.strip()
            if not v:
                return None
            # Validate URL format
            try:
                result = urlparse(v)
                # Check if it has a valid scheme (http or https)
                if result.scheme not in ('http', 'https'):
                    raise ValueError("Please enter a valid URL.")
                # Check if it has a netloc (domain)
                if not result.netloc:
                    raise ValueError("Please enter a valid URL.")
                return v
            except Exception:
                raise ValueError("Please enter a valid URL.")
        return None

    class Config:
        extra = "forbid"  # Don't allow extra fields

    @classmethod
    def from_json_string(cls, json_str: Optional[str]):
        """Parse JSON string and create SocialLinksModel instance"""
        if not json_str:
            return None
        try:
            data = json.loads(json_str)
            if not isinstance(data, dict):
                raise ValueError("Social links must be a valid JSON object")
            return cls(**data)
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON format: {str(e)}")

class InstructorResponse(BaseModel):
    id: UUID
    name: str
    bio: str
    email: str
    thumbnail_url: Optional[str] = None
    alt_text: Optional[str] = None
    is_featured: bool
    social_links: Optional[dict] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class CourseResponse(BaseModel):
    id: UUID
    title: str
    slug: str
    overview: str
    thumbnail_url: Optional[str] = None
    alt_text: Optional[str] = None
    video_tutorial_link: Optional[str] = None
    video_duration_seconds: Optional[int] = None
    program_id: UUID
    instructor_id: UUID
    level: str
    estimated_duration: str
    is_published: bool
    is_featured: bool
    is_free: bool
    price: Optional[float] = None
    meta_description: Optional[str] = None
    tags: Optional[list] = None
    total_enrollments: int
    total_lessons: int
    average_rating: Optional[float] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class CoursePartResponse(BaseModel):
    id: UUID
    course_id: UUID
    part_number: int
    title: str
    duration: str
    level: str
    description: Optional[str] = None
    is_published: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class CoursePartRequest(BaseModel):
    title: str
    duration: str
    level: Optional[str] = "Beginner"
    description: Optional[str] = ""
    is_published: bool = True

class ResourceResponse(BaseModel):
    id: UUID
    resource_type: str
    title: str
    link: str
    description: Optional[str] = None
    file_size_bytes: Optional[int] = None
    display_order: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class CreateLessonResponse(BaseModel):
    id: UUID
    course_id: UUID
    part_id: UUID
    serial_no: int
    title: str
    slug: str
    short_overview: str
    main_content: str
    thumbnail_url: Optional[str] = None
    alt_text: Optional[str] = None
    video_tutorial_link: Optional[str] = None
    video_duration_seconds: Optional[int] = None
    is_published: bool
    is_free_preview: bool
    total_completions: int
    total_bookmarks: int
    total_stars: int
    resources: List[ResourceResponse] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

@router.post("/program", response_model=ProgramResponse)
async def create_program(
    session: SessionDep,
    thumbnail: Annotated[UploadFile, File()],
    title: Annotated[str, Form()],
    description: Annotated[str, Form()],
    slug: Annotated[str, Form()],
    alt_text: Annotated[str, Form()],
    is_active: Annotated[bool, Form()],
    display_order: Annotated[int, Form()],
):
    try:
        # Check for existing slug
        find_statement_existing_slug = await session.execute(
            select(Program).where(Program.slug == slug)
        )
        existing_slug = find_statement_existing_slug.first()
        
        if existing_slug:
            raise HTTPException(        
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="This slug already exists."
            )
        
        # Upload file
        new_thumbnail_url = await save_upload_file(thumbnail, image_dir)

        # Create new program
        new_program_obj = Program(
            thumbnail_url=new_thumbnail_url,
            title=title,
            description=description,
            slug=slug,
            is_active=is_active,
            display_order=display_order,
            alt_text=alt_text
        )

        session.add(new_program_obj)
        
        # Commit transaction
        await session.commit()
        await session.refresh(new_program_obj)
        
        # Verify transaction success
        obj_state = sqlalchemy_inspect(new_program_obj)
        
        if not obj_state.persistent or new_program_obj.id is None:
            logger.error("Program object was not persisted to database")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to save program to database"
            )
        
        logger.info(f"Program created successfully with ID: {new_program_obj.id}")
        
        # Return as Pydantic model
        return ProgramResponse.model_validate(new_program_obj)
        
    except IntegrityError as e:
        await session.rollback()
        logger.error(f"Integrity error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Database integrity error. Duplicate entry or constraint violation."
        )
        
    except SQLAlchemyError as e:
        await session.rollback()
        logger.error(f"Database error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database transaction failed"
        )
        
    except ValidationError as exc:
        await session.rollback()
        logger.error(f"Validation error: {str(exc)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Validation error: {str(exc)}"
        )
        
    except Exception as e:
        await session.rollback()
        logger.error(f"Unexpected error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred"
        )


@router.post("/instructor", response_model=InstructorResponse)
async def create_instructor(
    session: SessionDep,
    name: Annotated[str, Form()],
    bio: Annotated[str, Form()],
    email: Annotated[str, Form()],
    is_featured: Annotated[bool, Form()] = False,
    thumbnail: Annotated[Optional[UploadFile], File()] = None,
    alt_text: Annotated[Optional[str], Form()] = None,
    social_links: Annotated[Optional[str], Form()] = None,
):
    try:
        # Validate email format (basic check, frontend should handle detailed validation)
        if not email or "@" not in email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Please enter a valid email address."
            )
        
        # Check for existing email
        find_statement_existing_email = await session.execute(
            select(Instructor).where(Instructor.email == email)
        )
        existing_instructor = find_statement_existing_email.first()
        
        if existing_instructor:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="An instructor with this email already exists."
            )
        
        # Validate and upload thumbnail if provided
        new_thumbnail_url = None

        if thumbnail:    
        # Save file using utility function
            new_thumbnail_url = await save_upload_file(thumbnail, image_dir)
        
        # Parse and validate social_links JSON if provided
        parsed_social_links = None
        if social_links:
            try:
                # Use the class method to parse and validate
                validated_social_links = SocialLinksModel.from_json_string(social_links)
                if validated_social_links:
                    # Convert to dict, filtering out None values
                    parsed_social_links = validated_social_links.model_dump(exclude_none=True)
                    # Return None if no valid links
                    if not parsed_social_links:
                        parsed_social_links = None
            except ValueError as e:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=str(e)
                )
            except ValidationError as ve:
                # Extract validation errors
                errors = []
                for error in ve.errors():
                    field = ".".join(str(loc) for loc in error.get("loc", []))
                    msg = error.get("msg", "Invalid value")
                    errors.append(f"{field}: {msg}")
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Invalid social links: {', '.join(errors)}"
                )
        
        # Create new instructor
        new_instructor_obj = Instructor(
            name=name,
            bio=bio,
            email=email,
            thumbnail_url=new_thumbnail_url,
            alt_text=alt_text,
            is_featured=is_featured,
            social_links=parsed_social_links
        )

        session.add(new_instructor_obj)
        
        # Commit transaction
        await session.commit()
        await session.refresh(new_instructor_obj)
        
        # Verify transaction success
        obj_state = sqlalchemy_inspect(new_instructor_obj)
        
        if not obj_state.persistent or new_instructor_obj.id is None:
            logger.error("Instructor object was not persisted to database")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to save instructor to database"
            )
        
        logger.info(f"Instructor created successfully with ID: {new_instructor_obj.id}")
        
        # Return as Pydantic model
        return InstructorResponse.model_validate(new_instructor_obj)
        
    except HTTPException:
        # Re-raise HTTP exceptions (they already have proper status codes)
        raise
        
    except IntegrityError as e:
        await session.rollback()
        logger.error(f"Integrity error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Database integrity error. Duplicate entry or constraint violation."
        )
        
    except SQLAlchemyError as e:
        await session.rollback()
        logger.error(f"Database error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database transaction failed"
        )
    
    except ValidationError as exc:
        await session.rollback()
        logger.error(f"Validation error: {str(exc)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Validation error: {str(exc)}"
        )
        
    except Exception as e:
        await session.rollback()
        logger.error(f"Unexpected error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred"
        )


@router.post("/course", response_model=CourseResponse)
async def create_course(
    session: SessionDep,
    title: Annotated[str, Form()],
    overview: Annotated[str, Form()],
    slug: Annotated[str, Form()],
    program_id: Annotated[str, Form()],
    instructor_id: Annotated[str, Form()],
    level: Annotated[str, Form()],
    estimated_duration: Annotated[str, Form()],
    is_published: Annotated[bool, Form()] = True,
    is_featured: Annotated[bool, Form()] = False,
    is_free: Annotated[bool, Form()] = True,
    alt_text: Annotated[Optional[str], Form()] = None,
    thumbnail: Annotated[Optional[UploadFile], File()] = None,
    price: Annotated[Optional[str], Form()] = None,
    meta_description: Annotated[Optional[str], Form()] = None,
    tags: Annotated[Optional[str], Form()] = None,
    video_tutorial_link: Annotated[Optional[str], Form()] = None,
    video_duration_seconds: Annotated[Optional[str], Form()] = None,
):
    try:
        # Validate slug format and check for uniqueness
        if not slug or len(slug.strip()) == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Slug is required."
            )
        
        find_statement_existing_slug = await session.execute(
            select(Course).where(Course.slug == slug)
        )
        existing_slug = find_statement_existing_slug.first()
        
        if existing_slug:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="This slug already exists."
            )
        
        # Validate program_id exists
        try:
            program_uuid = UUID(program_id)
        except ValueError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid program ID format."
            )
        
        find_statement_program = await session.execute(
            select(Program).where(Program.id == program_uuid)
        )
        existing_program = find_statement_program.first()
        
        if not existing_program:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Program not found."
            )
        
        # Validate instructor_id exists
        try:
            instructor_uuid = UUID(instructor_id)
        except ValueError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid instructor ID format."
            )
        
        find_statement_instructor = await session.execute(
            select(Instructor).where(Instructor.id == instructor_uuid)
        )
        existing_instructor = find_statement_instructor.first()
        
        if not existing_instructor:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Instructor not found."
            )
        
        # Validate course level
        try:
            course_level = CourseLevelEnum(level)
        except ValueError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid course level. Must be one of: Beginner, Intermediate, Advanced."
            )
        
        # Validate and upload thumbnail if provided
        new_thumbnail_url = None
        if thumbnail:       
            # Save file using utility function
            new_thumbnail_url = await save_upload_file(thumbnail, image_dir)
        
        # Parse and validate price if provided
        parsed_price = None
        if not is_free and price is not None and price.strip() != "":
            try:
                parsed_price = float(price)
                if parsed_price < 0:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail="Price must be 0 or greater."
                    )
            except ValueError:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid price format."
                )
        # Ensure price is None for free courses
        if is_free:
            parsed_price = None
        
        # Validate meta_description length if provided
        if meta_description and len(meta_description) > 500:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Meta description must be at most 500 characters."
            )
        
        # Parse and validate tags JSON if provided
        parsed_tags = None
        if tags:
            try:
                parsed_tags = json.loads(tags)
                if not isinstance(parsed_tags, list):
                    raise ValueError("Tags must be a valid JSON array")
                # Validate all items are strings
                if not all(isinstance(tag, str) for tag in parsed_tags):
                    raise ValueError("All tags must be strings")
                # Return None if empty array
                if len(parsed_tags) == 0:
                    parsed_tags = None
            except json.JSONDecodeError as e:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Invalid tags JSON format: {str(e)}"
                )
            except ValueError as e:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=str(e)
                )
        
        # Validate video_tutorial_link URL if provided
        if video_tutorial_link:
            if len(video_tutorial_link) > 500:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Video tutorial link must be at most 500 characters."
                )
            try:
                result = urlparse(video_tutorial_link)
                if result.scheme not in ('http', 'https'):
                    raise ValueError("Please enter a valid URL.")
                if not result.netloc:
                    raise ValueError("Please enter a valid URL.")
            except Exception:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Please enter a valid URL for video tutorial link."
                )
        
        # Parse video_duration_seconds if provided
        parsed_video_duration = None
        if video_duration_seconds is not None and video_duration_seconds.strip() != "":
            try:
                parsed_video_duration = int(video_duration_seconds)
                if parsed_video_duration < 0:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail="Video duration must be 0 or greater."
                    )
            except ValueError:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Video duration must be an integer."
                )
        
        # Set alt_text to title if not provided
        if not alt_text:
            alt_text = title
        
        # Create new course
        new_course_obj = Course(
            title=title,
            slug=slug,
            overview=overview,
            thumbnail_url=new_thumbnail_url,
            alt_text=alt_text,
            program_id=program_uuid,
            instructor_id=instructor_uuid,
            level=course_level,
            estimated_duration=estimated_duration,
            is_published=is_published,
            is_featured=is_featured,
            is_free=is_free,
            price=parsed_price,
            meta_description=meta_description,
            tags=parsed_tags,
            video_tutorial_link=video_tutorial_link,
            video_duration_seconds=parsed_video_duration
        )

        session.add(new_course_obj)
        
        # Commit transaction
        await session.commit()
        await session.refresh(new_course_obj)
        
        # Verify transaction success
        obj_state = sqlalchemy_inspect(new_course_obj)
        
        if not obj_state.persistent or new_course_obj.id is None:
            logger.error("Course object was not persisted to database")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to save course to database"
            )
        
        logger.info(f"Course created successfully with ID: {new_course_obj.id}")
        
        # Return as Pydantic model
        return CourseResponse.model_validate(new_course_obj)
        
    except HTTPException:
        # Re-raise HTTP exceptions (they already have proper status codes)
        raise
        
    except IntegrityError as e:
        await session.rollback()
        logger.error(f"Integrity error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Database integrity error. Duplicate entry or constraint violation."
        )
        
    except SQLAlchemyError as e:
        await session.rollback()
        logger.error(f"Database error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database transaction failed"
        )
    
    except ValidationError as exc:
        await session.rollback()
        logger.error(f"Validation error: {str(exc)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Validation error: {str(exc)}"
        )
        
    except Exception as e:
        await session.rollback()
        logger.error(f"Unexpected error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred"
        )
    

@router.post("/course_part/{course_id}", response_model=CoursePartResponse)
async def create_course_part(
    course_id: UUID,
    part_data: CoursePartRequest,
    session: SessionDep
):
    try:
        # Validate course_id exists
        find_statement_course = await session.execute(
            select(Course).where(Course.id == course_id)
        )
        existing_course = find_statement_course.first()
        
        if not existing_course:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Course not found."
            )
        
        # Validate required fields
        if not part_data.title or not part_data.title.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Title is required."
            )
        
        if not part_data.duration or not part_data.duration.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Duration is required."
            )
        
        # Validate course level
        try:
            course_level = CourseLevelEnum(part_data.level)
        except ValueError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid course level. Must be one of: Beginner, Intermediate, Advanced."
            )
        
        # Calculate next part_number for this course
        find_statement_max_part = await session.execute(
            select(CoursePart.part_number)
            .where(CoursePart.course_id == course_id)
            .order_by(CoursePart.part_number.desc())
            .limit(1)
        )
        max_part = find_statement_max_part.scalar_one_or_none()
        next_part_number = (max_part + 1) if max_part is not None else 1
        
        # Create new course part
        new_course_part_obj = CoursePart(
            course_id=course_id,
            part_number=next_part_number,
            title=part_data.title.strip(),
            duration=part_data.duration.strip(),
            level=course_level,
            description=part_data.description.strip() if part_data.description else "",
            is_published=part_data.is_published
        )

        session.add(new_course_part_obj)
        
        # Commit transaction
        await session.commit()
        await session.refresh(new_course_part_obj)
        
        # Verify transaction success
        obj_state = sqlalchemy_inspect(new_course_part_obj)
        
        if not obj_state.persistent or new_course_part_obj.id is None:
            logger.error("CoursePart object was not persisted to database")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to save course part to database"
            )
        
        logger.info(f"CoursePart created successfully with ID: {new_course_part_obj.id}")
        
        # Return as Pydantic model
        return CoursePartResponse.model_validate(new_course_part_obj)
        
    except HTTPException:
        # Re-raise HTTP exceptions (they already have proper status codes)
        raise
        
    except IntegrityError as e:
        await session.rollback()
        logger.error(f"Integrity error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Database integrity error. Duplicate entry or constraint violation."
        )
        
    except SQLAlchemyError as e:
        await session.rollback()
        logger.error(f"Database error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database transaction failed"
        )
        
    except ValidationError as exc:
        await session.rollback()
        logger.error(f"Validation error: {str(exc)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Validation error: {str(exc)}"
        )
        
    except Exception as e:
        await session.rollback()
        logger.error(f"Unexpected error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An unexpected error occurred"
        )
    
@router.post("/lesson", response_model=CreateLessonResponse)
async def create_lesson(
    session: SessionDep,
    course_id: Annotated[str, Form()],
    part_id: Annotated[str, Form()],
    serial_no: Annotated[int, Form()],
    title: Annotated[str, Form()],
    short_overview: Annotated[str, Form()],
    main_content: Annotated[str, Form()],
    slug: Annotated[str, Form()],
    alt_text: Annotated[str, Form()],
    is_published: Annotated[bool, Form()] = True,
    is_free_preview: Annotated[bool, Form()] = False,
    thumbnail: Annotated[Optional[UploadFile], File()] = None,
    video_tutorial_link: Annotated[Optional[str], Form()] = None,
    video_duration_seconds: Annotated[Optional[int], Form()] = None,
    resources: Annotated[Optional[str], Form()] = None,
    resource_files: Annotated[Optional[List[UploadFile]], File()] = None,
):
    try:
        # Log received parameters for debugging
        logger.info(f"Received lesson creation request - course_id: {course_id}, part_id: {part_id}, title: {title[:50] if title else None}...")
        
        # Check if course_id is provided and not empty
        if not course_id or (isinstance(course_id, str) and len(course_id.strip()) == 0):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="course_id is required and cannot be empty."
            )
        
        # Validate course_id format and existence
        try:
            course_uuid = UUID(course_id)
        except ValueError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid course ID format."
            )
        
        find_statement_course = await session.execute(
            select(Course).where(Course.id == course_uuid)
        )
        existing_course = find_statement_course.scalar_one_or_none()
        
        if not existing_course:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Course not found."
            )
        
        # Validate part_id format and existence
        try:
            part_uuid = UUID(part_id)
        except ValueError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid part ID format."
            )
        
        find_statement_part = await session.execute(
            select(CoursePart).where(CoursePart.id == part_uuid)
        )
        existing_part = find_statement_part.scalar_one_or_none()
        
        if not existing_part:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Course part not found."
            )
        
        # Validate that part belongs to course
        if existing_part.course_id != course_uuid:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Course part does not belong to the specified course."
            )
        
        # Validate slug format and check for uniqueness within course+part
        if not slug or len(slug.strip()) == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Slug is required."
            )
        
        find_statement_existing_slug = await session.execute(
            select(Lesson).where(
                Lesson.course_id == course_uuid,
                Lesson.part_id == part_uuid,
                Lesson.slug == slug
            )
        )
        existing_slug = find_statement_existing_slug.first()
        
        if existing_slug:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="This slug already exists for this course part."
            )
        
        # Check for existing serial_no within the part
        find_statement_existing_serial = await session.execute(
            select(Lesson).where(
                Lesson.part_id == part_uuid,
                Lesson.serial_no == serial_no
            )
        )
        existing_serial = find_statement_existing_serial.first()
        
        if existing_serial:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Serial number {serial_no} already exists for this course part."
            )
        
        # Validate serial_no
        if serial_no < 1:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Serial number must be 1 or greater."
            )
        
        # Validate title length
        if len(title) > 255:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Lesson title must be at most 255 characters."
            )
        
        # Validate and upload thumbnail if provided
        new_thumbnail_url = None
        if thumbnail:
            new_thumbnail_url = await save_upload_file(thumbnail, image_dir)
        
        # Validate video_tutorial_link URL if provided
        if video_tutorial_link:
            if len(video_tutorial_link) > 500:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Video tutorial link must be at most 500 characters."
                )
            try:
                result = urlparse(video_tutorial_link)
                if result.scheme not in ('http', 'https'):
                    raise ValueError("Please enter a valid URL.")
                if not result.netloc:
                    raise ValueError("Please enter a valid URL.")
            except Exception:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Please enter a valid URL for video tutorial link."
                )
        
        # Validate video_duration_seconds if provided
        if video_duration_seconds is not None and video_duration_seconds < 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Video duration must be 0 or greater."
            )
        
        # Parse and validate resources JSON if provided
        parsed_resources = []
        resource_files_list = list(resource_files) if resource_files else []
        
        if resources:
            try:
                resources_data = json.loads(resources)
                if not isinstance(resources_data, list):
                    raise ValueError("Resources must be a valid JSON array")
                
                # Validate that number of files matches number of resources (if files are provided)
                if resource_files_list and len(resource_files_list) > len(resources_data):
                    raise ValueError(
                        f"Number of resource files ({len(resource_files_list)}) exceeds number of resources ({len(resources_data)}). "
                        f"Each resource can have at most one file."
                    )
                
                for idx, resource in enumerate(resources_data):
                    if not isinstance(resource, dict):
                        raise ValueError(f"Resource at index {idx} must be an object")
                    
                    # Validate required fields
                    if "resource_type" not in resource:
                        raise ValueError(f"Resource at index {idx} is missing 'resource_type'")
                    if "title" not in resource:
                        raise ValueError(f"Resource at index {idx} is missing 'title'")
                    
                    # Link is required only if no file is provided for this resource
                    resource_file = resource_files_list[idx] if idx < len(resource_files_list) else None
                    if not resource_file:
                        # If no file, link is required
                        if "link" not in resource or not resource.get("link"):
                            raise ValueError(
                                f"Resource at index {idx} must have a link."
                            )
                    
                    # Convert resource_type from uppercase to lowercase and validate
                    resource_type_str = resource["resource_type"].upper()
                    # Map frontend types to backend enum values
                    type_mapping = {
                        "PDF": "pdf",
                        "VIDEO": "video",
                        "LINK": "link",
                        "DOCUMENT": "document",
                        "IMAGE": "document",  # Map IMAGE to DOCUMENT
                        "AUDIO": "video",     # Map AUDIO to VIDEO
                    }
                    
                    if resource_type_str not in type_mapping:
                        raise ValueError(
                            f"Resource at index {idx} has invalid resource_type '{resource['resource_type']}'. "
                            f"Must be one of: PDF, VIDEO, LINK, DOCUMENT, IMAGE, AUDIO"
                        )
                    
                    mapped_type = type_mapping[resource_type_str]
                    try:
                        resource_type_enum = ResourceTypeEnum(mapped_type)
                    except ValueError:
                        raise ValueError(
                            f"Resource at index {idx} has invalid resource_type '{resource['resource_type']}'"
                        )
                    
                    # Validate title length
                    if len(resource["title"]) > 255:
                        raise ValueError(f"Resource at index {idx} title must be at most 255 characters.")
                    
                    # Process file upload if provided
                    resource_link = resource.get("link", "")
                    resource_file_size = resource.get("file_size_bytes")
                    
                    if resource_file:
                        # Save uploaded file
                        try:
                            # Read file content first to get size if not provided
                            file_content = await resource_file.read()
                            if resource_file_size is None:
                                resource_file_size = len(file_content)
                            
                            # Reset file pointer for save_upload_file
                            await resource_file.seek(0)
                            
                            # Save the file
                            saved_file_url = await save_upload_file(resource_file, resources_dir)
                            resource_link = saved_file_url
                        except HTTPException as e:
                            raise HTTPException(
                                status_code=status.HTTP_400_BAD_REQUEST,
                                detail=f"Failed to upload file for resource at index {idx}: {e.detail}"
                            )
                        except Exception as e:
                            raise HTTPException(
                                status_code=status.HTTP_400_BAD_REQUEST,
                                detail=f"Error processing file for resource at index {idx}: {str(e)}"
                            )
                    else:
                        # Validate link if no file is provided
                        if not resource_link or len(resource_link.strip()) == 0:
                            raise ValueError(f"Resource at index {idx} link is required.")
                        
                        if len(resource_link) > 500:
                            raise ValueError(f"Resource at index {idx} link must be at most 500 characters.")
                        
                        # Validate URL format
                        try:
                            result = urlparse(resource_link)
                            # Allow both http/https URLs and relative paths (for uploaded files)
                            if result.scheme:
                                # If scheme is provided, it must be http or https
                                if result.scheme not in ('http', 'https'):
                                    raise ValueError(f"Resource at index {idx} link must use http or https protocol.")
                                if not result.netloc:
                                    raise ValueError(f"Resource at index {idx} link must be a valid URL.")
                            elif not resource_link.startswith('/'):
                                # If no scheme and doesn't start with /, it's likely invalid
                                raise ValueError(f"Resource at index {idx} link must be a valid URL or relative path starting with '/'.")
                        except ValueError:
                            # Re-raise ValueError as-is
                            raise
                        except Exception as e:
                            raise ValueError(f"Resource at index {idx} has invalid link format: {str(e)}")
                    
                    # Validate file_size_bytes if provided
                    if resource_file_size is not None:
                        if not isinstance(resource_file_size, int) or resource_file_size < 0:
                            raise ValueError(f"Resource at index {idx} file_size_bytes must be a non-negative integer.")
                    
                    # Validate display_order
                    display_order = resource.get("display_order", 0)
                    if not isinstance(display_order, int) or display_order < 0:
                        raise ValueError(f"Resource at index {idx} display_order must be a non-negative integer.")
                    
                    parsed_resources.append({
                        "resource_type": resource_type_enum,
                        "title": resource["title"],
                        "link": resource_link,
                        "description": resource.get("description"),
                        "file_size_bytes": resource_file_size,
                        "display_order": display_order,
                    })
                    
            except json.JSONDecodeError as e:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Invalid resources JSON format: {str(e)}"
                )
            except ValueError as e:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=str(e)
                )
            except HTTPException:
                # Re-raise HTTP exceptions
                raise

        existing_course.total_lessons += 1

        # Create new lesson
        new_lesson_obj = Lesson(
            course_id=course_uuid,
            part_id=part_uuid,
            serial_no=serial_no,
            title=title,
            slug=slug,
            short_overview=short_overview,
            main_content=main_content,
            thumbnail_url=new_thumbnail_url,
            alt_text=alt_text,
            video_tutorial_link=video_tutorial_link,
            video_duration_seconds=video_duration_seconds,
            is_published=is_published,
            is_free_preview=is_free_preview
        )

        session.add(new_lesson_obj)
        
        # Commit to get the lesson ID
        await session.flush()
        await session.refresh(new_lesson_obj)
        
        # Create lesson resources if provided
        if parsed_resources:
            for resource_data in parsed_resources:
                new_resource_obj = LessonResource(
                    lesson_id=new_lesson_obj.id,
                    resource_type=resource_data["resource_type"],
                    title=resource_data["title"],
                    link=resource_data["link"],
                    description=resource_data["description"],
                    file_size_bytes=resource_data["file_size_bytes"],
                    display_order=resource_data["display_order"]
                )
                session.add(new_resource_obj)
        
        # Commit transaction
        await session.commit()
        
        # Reload lesson with resources relationship
        find_statement_lesson = await session.execute(
            select(Lesson)
            .options(selectinload(Lesson.resources))
            .where(Lesson.id == new_lesson_obj.id)
        )
        new_lesson_obj = find_statement_lesson.scalar_one()
        
        # Verify transaction success
        obj_state = sqlalchemy_inspect(new_lesson_obj)
        
        if not obj_state.persistent or new_lesson_obj.id is None:
            logger.error("Lesson object was not persisted to database")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to save lesson to database"
            )
        
        logger.info(f"Lesson created successfully with ID: {new_lesson_obj.id}")
        
        # Return as Pydantic model
        return CreateLessonResponse.model_validate(new_lesson_obj)
        
    except HTTPException:
        # Re-raise HTTP exceptions (they already have proper status codes)
        raise
    
    except RequestValidationError as e:
        # FastAPI validation errors (missing/invalid form fields)
        logger.error(f"Request validation error: {str(e)}")
        # Extract more detailed error information
        error_details = []
        if hasattr(e, 'errors') and e.errors():
            for error in e.errors():
                field = ".".join(str(loc) for loc in error.get("loc", []))
                msg = error.get("msg", "Validation error")
                error_details.append(f"{field}: {msg}")
        detail_msg = "; ".join(error_details) if error_details else str(e)
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Validation error: {detail_msg}"
        )
        
    except IntegrityError as e:
        await session.rollback()
        logger.error(f"Integrity error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Database integrity error. Duplicate entry or constraint violation."
        )
        
    except SQLAlchemyError as e:
        await session.rollback()
        logger.error(f"Database error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database transaction failed"
        )
        
    except ValidationError as exc:
        await session.rollback()
        logger.error(f"Validation error: {str(exc)}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Validation error: {str(exc)}"
        )
        
    except Exception as e:
        await session.rollback()
        logger.error(f"Unexpected error: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred: {str(e)}"
        )
