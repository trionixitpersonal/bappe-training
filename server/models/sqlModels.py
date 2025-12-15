# models.py - Complete SQLModel Schema for Course Platform
from sqlmodel import SQLModel, Field, Relationship, Column, JSON
from typing import Optional, List
from datetime import datetime, timezone
from enum import Enum
import uuid
from sqlalchemy import UniqueConstraint, Index, Text


# ==================== ENUMS ====================
class CourseLevelEnum(str, Enum):
    BEGINNER = "Beginner"
    INTERMEDIATE = "Intermediate"
    ADVANCED = "Advanced"

class UserRole(str, Enum):
    STUDENT = "student"
    ADMIN = "admin"

class UserAuthProvider(str, Enum):
    local = "local-jwt-auth"
    google = "https://accounts.google.com"
    facebook = "facebook-oauth2"

class ResourceTypeEnum(str, Enum):
    PDF = "pdf"
    VIDEO = "video"
    ARTICLE = "article"
    LINK = "link"
    DOCUMENT = "document"


class EnrollmentStatusEnum(str, Enum):
    ACTIVE = "active"
    COMPLETED = "completed"
    DROPPED = "dropped"
    EXPIRED = "expired"


# ==================== BASE MIXINS ====================
class TimestampMixin(SQLModel):
    """Mixin for created_at and updated_at timestamps"""
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)


class UUIDMixin(SQLModel):
    """Mixin for UUID primary keys"""
    id: uuid.UUID = Field(
        default_factory=uuid.uuid4,
        primary_key=True,
        index=True,
        nullable=False
    )


# ==================== USER MODEL ====================
class User(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "users"
    
    email: str = Field(unique=True, index=True, nullable=False, max_length=255)
    first_name:str = Field(unique=False, index=True, nullable=False, max_length=100)
    last_name:str = Field(unique=False, index=True, nullable=False, max_length=100)
    #use first name as username
    username: str = Field(unique=False, index=True, nullable=False, max_length=100)
    #combine first name and last name  as full name
    full_name: Optional[str] = Field(default=None, max_length=255)
    password_hash: str = Field(nullable=False, max_length=255)

    is_active: bool = Field(default=True, nullable=False)
    is_verified: bool = Field(default=False, nullable=False)
    role: UserRole = Field(default= UserRole.STUDENT, index=True)
    auth_provider: UserAuthProvider = Field(default=UserAuthProvider.local, index=True)
    
    profile_image_url: Optional[str] = Field(default=None, max_length=500)
    bio: Optional[str] = Field(default=None, sa_column=Column(Text))
    
    # Relationships
    enrollments: List["Enrollment"] = Relationship(back_populates="user")
    lesson_progress: List["LessonProgress"] = Relationship(back_populates="user")
    bookmarked_lessons: List["LessonBookmark"] = Relationship(back_populates="user")
    starred_lessons: List["LessonStar"] = Relationship(back_populates="user")


# ==================== PROGRAM MODEL ====================
class Program(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "programs"
    
    title: str = Field(nullable=False, max_length=255, index=True)
    slug: str = Field(unique=True, index=True, nullable=False, max_length=255)
    description: str = Field(sa_column=Column(Text))
    thumbnail_url: Optional[str] = Field(default=None, max_length=500)
    alt_text: Optional[str] = Field(default=None, max_length=255)
    is_active: bool = Field(default=True, nullable=False)
    display_order: int = Field(default=0, nullable=False)
    
    # Relationships
    courses: List["Course"] = Relationship(back_populates="program")


# ==================== INSTRUCTOR MODEL ====================
class Instructor(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "instructors"

    name: str = Field(nullable=False, max_length=255)
    bio: str = Field(sa_column=Column(Text))
    email: str = Field(nullable=False, max_length=255)
    thumbnail_url: Optional[str] = Field(default=None, max_length=500)
    alt_text: Optional[str] = Field(default=None, max_length=255)
    is_featured: bool = Field(default=False, nullable=False)

    # Social links (stored as JSON)
    social_links: Optional[dict] = Field(default=None, sa_column=Column(JSON))

    # Relationships
    courses: List["Course"] = Relationship(back_populates="instructor")


# ==================== COURSE MODEL ====================
class Course(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "courses"

    title: str = Field(nullable=False, max_length=255, index=True)
    slug: str = Field(unique=True, index=True, nullable=False, max_length=255)
    overview: str = Field(sa_column=Column(Text))

    thumbnail_url: Optional[str] = Field(default=None, max_length=500)
    alt_text: Optional[str] = Field(default=None, max_length=255)

    # Video and resources
    video_tutorial_link: Optional[str] = Field(default=None, max_length=500)
    video_duration_seconds: Optional[int] = Field(default=None)

    # Foreign Keys
    program_id: uuid.UUID = Field(foreign_key="programs.id", nullable=False, index=True)
    instructor_id: uuid.UUID = Field(foreign_key="instructors.id", nullable=False, index=True)

    # Course metadata
    level: CourseLevelEnum = Field(default=CourseLevelEnum.BEGINNER, nullable=False)
    estimated_duration: str = Field(nullable=False, max_length=100)

    # Status and visibility
    is_published: bool = Field(default=True, nullable=False)
    is_featured: bool = Field(default=False, nullable=False)
    published_at: Optional[datetime] = Field(default=None)

    # Pricing (for future use)
    is_free: bool = Field(default=True, nullable=False)
    price: Optional[float] = Field(default=None)

    # SEO and metadata
    meta_description: Optional[str] = Field(default=None, max_length=500)
    tags: Optional[List[str]] = Field(default=None, sa_column=Column(JSON))

    # Stats (denormalized for performance)
    total_enrollments: int = Field(default=0, nullable=False)
    total_lessons: int = Field(default=0, nullable=False)
    average_rating: Optional[float] = Field(default=None)

    # Relationships
    program: Optional[Program] = Relationship(back_populates="courses")
    instructor: Optional[Instructor] = Relationship(back_populates="courses")
    parts: List["CoursePart"] = Relationship(
        back_populates="course",
        sa_relationship_kwargs={"order_by": "CoursePart.part_number"}
    )
    lessons: List["Lesson"] = Relationship(back_populates="course")
    enrollments: List["Enrollment"] = Relationship(back_populates="course")

    __table_args__ = (
        Index('idx_course_slug', 'slug'),
        Index('idx_course_published', 'is_published', 'published_at'),
        Index('idx_course_program_published', 'program_id', 'is_published'),
    )


# ==================== COURSE PART MODEL ====================
class CoursePart(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "course_parts"
    
    course_id: uuid.UUID = Field(foreign_key="courses.id", nullable=False, index=True)
    part_number: int = Field(nullable=False)
    title: str = Field(nullable=False, max_length=255)
    duration: str = Field(nullable=False, max_length=100)
    level: CourseLevelEnum = Field(default=CourseLevelEnum.BEGINNER, nullable=False)
    description: str = Field(sa_column=Column(Text))
    is_published: bool = Field(default=True, nullable=False)
    
    # Relationships
    course: Optional[Course] = Relationship(back_populates="parts")
    lessons: List["Lesson"] = Relationship(
        back_populates="part",
        sa_relationship_kwargs={"order_by": "Lesson.serial_no"}
    )
    
    __table_args__ = (
        UniqueConstraint('course_id', 'part_number', name='uq_course_part_number'),
        Index('idx_part_course_number', 'course_id', 'part_number'),
    )


# ==================== LESSON MODEL ====================
class Lesson(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "lessons"
    
    course_id: uuid.UUID = Field(foreign_key="courses.id", nullable=False, index=True)
    part_id: uuid.UUID = Field(foreign_key="course_parts.id", nullable=False, index=True)
    serial_no: int = Field(nullable=False)
    title: str = Field(nullable=False, max_length=255, index=True)
    slug: str = Field(nullable=False, max_length=255, index=True)
    short_overview: str = Field(sa_column=Column(Text))
    main_content: str = Field(sa_column=Column(Text))
    
    thumbnail_url: Optional[str] = Field(default=None, max_length=500)
    alt_text: Optional[str] = Field(default=None, max_length=255)
    
    # Video and resources
    video_tutorial_link: Optional[str] = Field(default=None, max_length=500)
    video_duration_seconds: Optional[int] = Field(default=None)
    
    # Status
    is_published: bool = Field(default=True, nullable=False)
    is_free_preview: bool = Field(default=False, nullable=False)
    
    # Stats (denormalized)
    total_completions: int = Field(default=0, nullable=False)
    total_bookmarks: int = Field(default=0, nullable=False)
    total_stars: int = Field(default=0, nullable=False)
    
    # Relationships
    course: Optional[Course] = Relationship(back_populates="lessons")
    part: Optional[CoursePart] = Relationship(back_populates="lessons")
    resources: List["LessonResource"] = Relationship(
        back_populates="lesson",
        sa_relationship_kwargs={"cascade": "all, delete-orphan"}
    )
    progress_records: List["LessonProgress"] = Relationship(back_populates="lesson")
    bookmarks: List["LessonBookmark"] = Relationship(back_populates="lesson")
    stars: List["LessonStar"] = Relationship(back_populates="lesson")
    
    __table_args__ = (
        UniqueConstraint('course_id', 'part_id', 'serial_no', name='uq_course_part_lesson_serial'),
        UniqueConstraint('course_id', 'part_id', 'slug', name='uq_course_part_lesson_slug'),
        Index('idx_lesson_course', 'course_id'),
        Index('idx_lesson_part_serial', 'part_id', 'serial_no'),
        Index('idx_lesson_published', 'is_published'),
    )


# ==================== LESSON RESOURCE MODEL ====================
class LessonResource(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "lesson_resources"
    
    lesson_id: uuid.UUID = Field(foreign_key="lessons.id", nullable=False, index=True)
    resource_type: ResourceTypeEnum = Field(nullable=False)
    title: str = Field(nullable=False, max_length=255)
    link: str = Field(nullable=False, max_length=500)
    description: Optional[str] = Field(default=None, sa_column=Column(Text))
    file_size_bytes: Optional[int] = Field(default=None)
    display_order: int = Field(default=0, nullable=False)
    
    # Relationships
    lesson: Optional[Lesson] = Relationship(back_populates="resources")
    
    __table_args__ = (
        Index('idx_resource_lesson', 'lesson_id'),
    )


# ==================== ENROLLMENT MODEL ====================
class Enrollment(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "enrollments"
    
    user_id: uuid.UUID = Field(foreign_key="users.id", nullable=False, index=True)
    course_id: uuid.UUID = Field(foreign_key="courses.id", nullable=False, index=True)
    
    # Enrollment details
    status: EnrollmentStatusEnum = Field(
        default=EnrollmentStatusEnum.ACTIVE, 
        nullable=False
    )
    enrolled_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    completed_at: Optional[datetime] = Field(default=None)
    expires_at: Optional[datetime] = Field(default=None)
    
    # Progress tracking (denormalized for performance)
    total_lessons: int = Field(default=0, nullable=False)
    completed_lessons: int = Field(default=0, nullable=False)
    progress_percentage: float = Field(default=0.0, nullable=False)
    last_accessed_at: Optional[datetime] = Field(default=None)
    
    # Certificate
    certificate_issued: bool = Field(default=False, nullable=False)
    certificate_issued_at: Optional[datetime] = Field(default=None)
    certificate_url: Optional[str] = Field(default=None, max_length=500)
    
    # Relationships
    user: Optional[User] = Relationship(back_populates="enrollments")
    course: Optional[Course] = Relationship(back_populates="enrollments")
    
    __table_args__ = (
        UniqueConstraint('user_id', 'course_id', name='uq_user_course_enrollment'),
        Index('idx_enrollment_user_status', 'user_id', 'status'),
        Index('idx_enrollment_course_status', 'course_id', 'status'),
        Index('idx_enrollment_active', 'user_id', 'status', 'enrolled_at'),
    )


# ==================== LESSON PROGRESS MODEL ====================
class LessonProgress(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "lesson_progress"
    
    user_id: uuid.UUID = Field(foreign_key="users.id", nullable=False, index=True)
    lesson_id: uuid.UUID = Field(foreign_key="lessons.id", nullable=False, index=True)
    enrollment_id: uuid.UUID = Field(
        foreign_key="enrollments.id", 
        nullable=False, 
        index=True
    )
    
    # Progress tracking
    is_completed: bool = Field(default=False, nullable=False)
    completed_at: Optional[datetime] = Field(default=None)
    
    # Relationships
    user: Optional[User] = Relationship(back_populates="lesson_progress")
    lesson: Optional[Lesson] = Relationship(back_populates="progress_records")
    
    __table_args__ = (
        UniqueConstraint('user_id', 'lesson_id', name='uq_user_lesson_progress'),
        Index('idx_progress_user_lesson', 'user_id', 'lesson_id'),
        Index('idx_progress_enrollment', 'enrollment_id'),
        Index('idx_progress_completed', 'user_id', 'is_completed'),
    )


# ==================== LESSON BOOKMARK MODEL ====================
class LessonBookmark(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "lesson_bookmarks"
    
    user_id: uuid.UUID = Field(foreign_key="users.id", nullable=False, index=True)
    lesson_id: uuid.UUID = Field(foreign_key="lessons.id", nullable=False, index=True)
    
    # Optional note
    note: Optional[str] = Field(default=None, sa_column=Column(Text))
    
    # Relationships
    user: Optional[User] = Relationship(back_populates="bookmarked_lessons")
    lesson: Optional[Lesson] = Relationship(back_populates="bookmarks")
    
    __table_args__ = (
        UniqueConstraint('user_id', 'lesson_id', name='uq_user_lesson_bookmark'),
        Index('idx_bookmark_user', 'user_id', 'created_at'),
        Index('idx_bookmark_lesson', 'lesson_id'),
    )


# ==================== LESSON STAR MODEL ====================
class LessonStar(UUIDMixin, TimestampMixin, table=True):
    __tablename__ = "lesson_stars"
    
    user_id: uuid.UUID = Field(foreign_key="users.id", nullable=False, index=True)
    lesson_id: uuid.UUID = Field(foreign_key="lessons.id", nullable=False, index=True)
    
    # Relationships
    user: Optional[User] = Relationship(back_populates="starred_lessons")
    lesson: Optional[Lesson] = Relationship(back_populates="stars")
    
    __table_args__ = (
        UniqueConstraint('user_id', 'lesson_id', name='uq_user_lesson_star'),
        Index('idx_star_user', 'user_id', 'created_at'),
        Index('idx_star_lesson', 'lesson_id'),
    )
