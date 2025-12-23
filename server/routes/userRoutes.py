from fastapi import APIRouter, Depends, HTTPException,status
from sqlmodel import select
from sqlalchemy.orm import selectinload
from typing import List, Optional
from enum import Enum
from pydantic import BaseModel
from typing import Annotated
from uuid import UUID
from datetime import datetime, timezone


from models.sqlModels import User, Program, Instructor, Course, CoursePart, Lesson, Enrollment, LessonProgress, LessonBookmark, LessonStar
from models.userModels import UserPublic

from util.dependency import  current_user
from util.db import SessionDep 

from test.test import dummy_current_user

router = APIRouter(
    prefix="/user",
    tags=["user-action", ]
)


class CourseLevelEnum(str, Enum):
    BEGINNER = "Beginner"
    INTERMEDIATE = "Intermediate"
    ADVANCED = "Advanced"

class ResourceTypeEnum(str, Enum):
    PDF = "pdf"
    VIDEO = "video"
    ARTICLE = "article"
    LINK = "link"
    DOCUMENT = "document"

class LessonBase(BaseModel):
    id: UUID
    slug: str
    title: str
    short_overview: str
    
    class Config:
        from_attributes = True

class LessonShort(LessonBase):
    video_duration_seconds: int
    thumbnail_url: Optional[str]
    alt_text: Optional[str]
    
    class Config:
        from_attributes = True

class LessonNav(LessonBase):
    is_completed: bool
    serial_no: Optional[int]
    
    class Config:
        from_attributes = True

class ResourceModel(BaseModel):
    id: UUID
    resource_type: ResourceTypeEnum
    title: str
    description: str
    link: str
    display_order: int

    class Config:
        from_attributes = True

class PartBase(BaseModel):
    id: UUID
    part_number: int
    title: str
    level: CourseLevelEnum
    
    class Config:
        from_attributes = True

class PartShort(BaseModel):
    id: UUID
    part_number: int
    title: str
    level: CourseLevelEnum 
    duration: str 
    lessons: List[LessonShort] = []
    
    class Config:
        from_attributes = True

class PartNav(PartBase):
    duration: Optional[str]
    lessons: List[LessonNav]
    
    class Config:
        from_attributes = True

class CourseNav(BaseModel):
    id: UUID
    slug: str
    total_lessons: int
    completed_lessons: int
    progress_percentage: float
    parts: List[PartNav] = []

    class Config:
        from_attributes = True

class CourseDetailsPublicResponse(BaseModel):
    id: UUID
    slug: str
    title: str
    overview: str 
    video_tutorial_link: Optional[str]
    estimated_duration: str
    total_lessons: int
    instructor_name: str
    instructor_thumbnail_url: Optional[str]
    instructor_alt_text: str
    thumbnail_url: Optional[str]
    alt_text: Optional[str]
    parts: List[PartShort] = []
    resources: List[ResourceModel] =  []
    
    class Config:
        from_attributes = True

class EnrollmentResponse(BaseModel):
    message: str
    enrollment_id: UUID
    course_title: str
    enrolled_at: datetime

    class Config:
        from_attributes = True

class EnrollmentStatusEnum(str, Enum):
    ACTIVE = "active"
    COMPLETED = "completed"
    DROPPED = "dropped"
    EXPIRED = "expired"

class LessonDetails(LessonBase):
    main_content: str
    thumbnail_url: str
    alt_text: str
    video_tutorial_link: str
    video_duration_seconds: int
    is_bookmarked: bool
    is_stared: bool
    resources: List[ResourceModel] = [] #resources under a lesson
    
    class Config:
        from_attributes = True

class LessonCompleteResponse(BaseModel):
    message: str
    lesson_id: UUID
    lesson_title: str
    is_completed: bool
    completed_at: datetime
    course_progress: float
    total_lessons: int
    completed_lessons: int

class BookmarkResponse(BaseModel):
    message: str
    lesson_id: UUID
    lesson_title: str
    is_bookmarked: bool
    bookmarked_at: datetime
    total_bookmarks: int

class StarResponse(BaseModel):
    message: str
    lesson_id: UUID
    lesson_title: str
    is_starred: bool
    starred_at: datetime
    total_stars: int

class CourseProgressCard(BaseModel):
    course_id: UUID
    course_title: str
    course_thumnail_url: str
    course_alt_text: str
    total_lessons: int
    completed_lessons: int
    progress_percentage: float
    #on_going_lesson: The lesson a user is currently on, or the lesson a user will start
    lesson_id: UUID
    lesson_serial: int
    lesson_title: str                          
    lesson_thumbnail_url: str
    lesson_alt_text: str

    class Config:
        from_attributes = True




##course deails for user 
@router.get('/course-details/{course_id}', response_model=CourseDetailsPublicResponse)
async def read_all_course_details(
    course_id: UUID,
    session: SessionDep,
):
    
    find_courses_statement = select(Course).where(Course.id == course_id).options(
        selectinload(Course.instructor),
        selectinload(Course.parts).selectinload(CoursePart.lessons).selectinload(Lesson.resources)
    )
    
    result = await session.execute(find_courses_statement)
    course = result.scalar_one_or_none()

    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    resource_list = [
        ResourceModel(
            id=resource.id,
            resource_type=resource.resource_type,
            title=resource.title,
            description=resource.description,
            link=resource.link,
            display_order=resource.display_order
        )
        for part in course.parts
        for lesson in part.lessons
        for resource in lesson.resources
    ]


    
    courses_details_obj = CourseDetailsPublicResponse(
        id=course.id,
        slug=course.slug,
        title=course.title,
        overview=course.overview,
        total_lessons=course.total_lessons,
        instructor_name=course.instructor.name,
        instructor_thumbnail_url=course.instructor.thumbnail_url,
        instructor_alt_text=course.instructor.alt_text,
        video_tutorial_link=course.video_tutorial_link,
        estimated_duration=course.estimated_duration,
        thumbnail_url=course.thumbnail_url,
        alt_text=course.alt_text,
        resources=resource_list,
        parts=[
            PartShort(
                id=part.id,
                part_number=part.part_number,
                title=part.title,
                level=part.level,
                duration=part.duration,
                lessons=[
                    LessonShort(
                        id=lesson.id,
                        slug=lesson.slug,
                        title=lesson.title,
                        short_overview=lesson.short_overview,
                        video_duration_seconds=lesson.video_duration_seconds,
                        thumbnail_url=lesson.thumbnail_url,
                        alt_text=lesson.alt_text
                    )
                    for lesson in part.lessons
                ]
            )
            for part in course.parts
        ]
    )
    
    
    return courses_details_obj

#enroll into a course
@router.post('/enrollment/{course_id}', status_code=status.HTTP_201_CREATED)
async def enroll_into_a_course(
    session: SessionDep,
    user: Annotated[UserPublic, Depends(dummy_current_user)],
    course_id: UUID
):
    find_course_statement = select(Course).where(Course.id == course_id)
    result = await session.execute(find_course_statement)
    course = result.scalar_one_or_none()

    if not course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Course not found"
        )
    
    # Check if course is published
    if not course.is_published:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Course is not available for enrollment"
        )

    # Check if user is already enrolled
    existing_enrollment = await session.execute(
        select(Enrollment).where(
            Enrollment.user_id == user.id,
            Enrollment.course_id == course_id
        )
    )
    if existing_enrollment.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You are already enrolled in this course"
        )

    enrollment_obj = Enrollment(
        user_id = user.id,
        course_id = course.id,
        total_lessons = course.total_lessons,
        status=EnrollmentStatusEnum.ACTIVE,
    )

    course.total_enrollments += 1

    session.add(enrollment_obj)
    await session.commit()
    await session.refresh(enrollment_obj)

    return EnrollmentResponse(
        message="Successfully enrolled in the course",
        enrollment_id=enrollment_obj.id,
        course_title=course.title,
        enrolled_at=enrollment_obj.enrolled_at
    )

#Course sidebar
@router.get('/course/sidebar/{course_id}', response_model=CourseNav, status_code=status.HTTP_200_OK)
async def get_course_nav(
    course_id: UUID,
    session: SessionDep,
    user: Annotated[UserPublic, Depends(dummy_current_user)]
):
    """
    Get course navigation sidebar with user's progress.
    Returns course structure with parts, lessons, and completion status.
    """
    
    # Step 1: Fetch course with all related data using eager loading
    course_statement = (
        select(Course)
        .where(Course.id == course_id)
        .options(
            selectinload(Course.parts).selectinload(CoursePart.lessons)
        )
    )
    
    result = await session.execute(course_statement)
    course = result.scalar_one_or_none()
    
    if not course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found"
        )
    
    # Step 2: Check if user is enrolled in the course
    enrollment_statement = select(Enrollment).where(
        Enrollment.user_id == user.id,
        Enrollment.course_id == course_id
    )
    enrollment_result = await session.execute(enrollment_statement)
    enrollment = enrollment_result.scalar_one_or_none()
    
    if not enrollment:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not enrolled in this course"
        )
    
    # Step 3: Fetch all lesson progress for this user and course
    progress_statement = select(LessonProgress).where(
        LessonProgress.user_id == user.id,
        LessonProgress.enrollment_id == enrollment.id
    )
    progress_result = await session.execute(progress_statement)
    progress_records = progress_result.scalars().all()
    
    # Create a lookup dictionary for quick access: {lesson_id: is_completed}
    progress_lookup = {
        progress.lesson_id: progress.is_completed 
        for progress in progress_records
    }
    
    # Step 4: Build the response structure
    parts_data = []
    
    for part in sorted(course.parts, key=lambda p: p.part_number):
        lessons_data = []
        
        for lesson in sorted(part.lessons, key=lambda l: l.serial_no):
            # Check if lesson is completed (default to False if no progress record)
            is_completed = progress_lookup.get(lesson.id, False)
            
            lesson_nav = LessonNav(
                id=lesson.id,
                slug=lesson.slug,
                title=lesson.title,
                short_overview=lesson.short_overview,
                is_completed=is_completed,
                serial_no=lesson.serial_no
            )
            lessons_data.append(lesson_nav)
        
        part_nav = PartNav(
            id=part.id,
            part_number=part.part_number,
            title=part.title,
            level=part.level,
            duration=part.duration,
            lessons=lessons_data
        )
        parts_data.append(part_nav)
    
    # Step 5: Construct and return the final response
    course_nav = CourseNav(
        id=course.id,
        slug=course.slug,
        total_lessons=enrollment.total_lessons,
        completed_lessons=enrollment.completed_lessons,
        progress_percentage=enrollment.progress_percentage,
        parts=parts_data
    )
    
    return course_nav

#lesson details
from sqlalchemy import exists, and_

@router.get('/lesson-detail/{lesson_id}', response_model=LessonDetails, status_code=status.HTTP_200_OK)
async def get_lesson_details(
    lesson_id: UUID,
    session: SessionDep,
    user: Annotated[UserPublic, Depends(dummy_current_user)]
):
    """
    Get detailed information about a specific lesson.
    Ultra-optimized using EXISTS queries.
    """
    
    # Single query to get lesson with resources
    lesson_statement = (
        select(Lesson)
        .where(Lesson.id == lesson_id)
        .options(selectinload(Lesson.resources))
    )
    
    result = await session.execute(lesson_statement)
    lesson = result.scalar_one_or_none()
    
    if not lesson:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Lesson not found"
        )
    
    # Check enrollment (unless free preview)
    if not lesson.is_free_preview:
        enrollment_statement = select(Enrollment).where(
            Enrollment.user_id == user.id,
            Enrollment.course_id == lesson.course_id
        )
        enrollment_result = await session.execute(enrollment_statement)
        
        if not enrollment_result.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You must be enrolled in this course to access this lesson"
            )
    
    # Efficient boolean checks using EXISTS
    bookmark_check = select(
        exists().where(
            and_(
                LessonBookmark.lesson_id == lesson_id,
                LessonBookmark.user_id == user.id
            )
        )
    )
    is_bookmarked = await session.scalar(bookmark_check)
    
    star_check = select(
        exists().where(
            and_(
                LessonStar.lesson_id == lesson_id,
                LessonStar.user_id == user.id
            )
        )
    )
    is_starred = await session.scalar(star_check)
    
    # Build resources list
    resources_data = [
        ResourceModel(
            id=resource.id,
            resource_type=resource.resource_type,
            title=resource.title,
            description=resource.description or "",
            link=resource.link,
            display_order=resource.display_order,
        )
        for resource in sorted(lesson.resources, key=lambda r: r.display_order)
    ]
    
    # Return response
    return LessonDetails(
        id=lesson.id,
        slug=lesson.slug,
        title=lesson.title,
        short_overview=lesson.short_overview,
        main_content=lesson.main_content,
        thumbnail_url=lesson.thumbnail_url or "",
        alt_text=lesson.alt_text or "",
        video_tutorial_link=lesson.video_tutorial_link or "",
        video_duration_seconds=lesson.video_duration_seconds or 0,
        is_bookmarked=is_bookmarked,
        is_stared=is_starred,
        resources=resources_data
    )

#mark_lesson_as_complete
@router.post('/lesson-complete/{lesson_id}', 
            response_model=LessonCompleteResponse,
            status_code=status.HTTP_201_CREATED)
async def mark_lesson_as_complete(
    lesson_id: UUID,
    session: SessionDep,
    user: Annotated[UserPublic, Depends(dummy_current_user)]
):
    """
    Mark a lesson as complete and update progress tracking.
    """
    
    # Step 1: Fetch the lesson
    lesson_statement = select(Lesson).where(Lesson.id == lesson_id)
    lesson_result = await session.execute(lesson_statement)
    lesson = lesson_result.scalar_one_or_none()
    
    if not lesson:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Lesson not found"
        )
    
    # Step 2: Get user's enrollment
    enrollment_statement = select(Enrollment).where(
        Enrollment.user_id == user.id,
        Enrollment.course_id == lesson.course_id
    )
    enrollment_result = await session.execute(enrollment_statement)
    enrollment = enrollment_result.scalar_one_or_none()
    
    if not enrollment:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not enrolled in this course"
        )
    
    # Step 3: Check if lesson progress already exists
    progress_statement = select(LessonProgress).where(
        LessonProgress.user_id == user.id,
        LessonProgress.lesson_id == lesson_id
    )
    progress_result = await session.execute(progress_statement)
    lesson_progress = progress_result.scalar_one_or_none()
    
    # If already completed, return early (idempotent)
    if lesson_progress and lesson_progress.is_completed:
        return LessonCompleteResponse(
            message="Lesson already completed",
            lesson_id=lesson.id,
            lesson_title=lesson.title,
            is_completed=True,
            completed_at=lesson_progress.completed_at,
            course_progress=enrollment.progress_percentage,
            total_lessons=enrollment.total_lessons,
            completed_lessons=enrollment.completed_lessons
        )
    
    # Step 4: Mark as complete
    current_time = datetime.now(timezone.utc)
    
    if lesson_progress:
        # Update existing
        lesson_progress.is_completed = True
        lesson_progress.completed_at = current_time
    else:
        # Create new
        lesson_progress = LessonProgress(
            user_id=user.id,
            lesson_id=lesson_id,
            enrollment_id=enrollment.id,
            is_completed=True,
            completed_at=current_time
        )
        session.add(lesson_progress)
        enrollment.completed_lessons += 1
    
    # Step 5: Update enrollment progress
    enrollment.progress_percentage = (
        (enrollment.completed_lessons / enrollment.total_lessons) * 100
        if enrollment.total_lessons > 0 else 0.0
    )
    enrollment.last_accessed_at = current_time
    
    # Step 6: Update lesson stats
    lesson.total_completions += 1
    
    # Step 7: Check if course fully completed
    if enrollment.completed_lessons >= enrollment.total_lessons:
        enrollment.status = EnrollmentStatusEnum.COMPLETED
        enrollment.completed_at = current_time
    
    # Commit
    await session.commit()
    await session.refresh(lesson_progress)
    await session.refresh(enrollment)
    
    return LessonCompleteResponse(
        message="Lesson completed successfully",
        lesson_id=lesson.id,
        lesson_title=lesson.title,
        is_completed=True,
        completed_at=lesson_progress.completed_at,
        course_progress=round(enrollment.progress_percentage, 2),
        total_lessons=enrollment.total_lessons,
        completed_lessons=enrollment.completed_lessons
    )

#bookmark_a_lesson
@router.post('/bookmark-lesson/{lesson_id}', 
            response_model=BookmarkResponse,
            status_code=status.HTTP_201_CREATED)
async def bookmark_a_lesson(
    lesson_id: UUID,
    session: SessionDep,
    user: Annotated[UserPublic, Depends(dummy_current_user)]
):
    """
    Bookmark a lesson for later reference.
    Idempotent - returns success if already bookmarked.
    """
    
    # Step 1: Verify lesson exists
    lesson_statement = select(Lesson).where(Lesson.id == lesson_id)
    lesson_result = await session.execute(lesson_statement)
    lesson = lesson_result.scalar_one_or_none()
    
    if not lesson:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Lesson not found"
        )
    
    # Step 2: Check if user is enrolled in the course
    enrollment_statement = select(Enrollment).where(
        Enrollment.user_id == user.id,
        Enrollment.course_id == lesson.course_id
    )
    enrollment_result = await session.execute(enrollment_statement)
    
    if not enrollment_result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You must be enrolled in this course to bookmark lessons"
        )
    
    # Step 3: Check if already bookmarked
    bookmark_statement = select(LessonBookmark).where(
        LessonBookmark.user_id == user.id,
        LessonBookmark.lesson_id == lesson_id
    )
    bookmark_result = await session.execute(bookmark_statement)
    existing_bookmark = bookmark_result.scalar_one_or_none()
    
    if existing_bookmark:
        # Already bookmarked - return success (idempotent)
        return BookmarkResponse(
            message="Lesson already bookmarked",
            lesson_id=lesson.id,
            lesson_title=lesson.title,
            is_bookmarked=True,
            bookmarked_at=existing_bookmark.created_at,
            total_bookmarks=lesson.total_bookmarks
        )
    
    # Step 4: Create bookmark
    current_time = datetime.now(timezone.utc)
    bookmark = LessonBookmark(
        user_id=user.id,
        lesson_id=lesson_id,
        created_at=current_time
    )
    
    # Step 5: Update lesson bookmark count
    lesson.total_bookmarks += 1
    
    # Step 6: Save to database
    session.add(bookmark)
    await session.commit()
    await session.refresh(bookmark)
    await session.refresh(lesson)
    
    return BookmarkResponse(
        message="Lesson bookmarked successfully",
        lesson_id=lesson.id,
        lesson_title=lesson.title,
        is_bookmarked=True,
        bookmarked_at=bookmark.created_at,
        total_bookmarks=lesson.total_bookmarks
    )
    
#star_a_lesson
@router.post('/star-lesson/{lesson_id}', 
            response_model=StarResponse,
            status_code=status.HTTP_201_CREATED)
async def star_a_lesson(
    lesson_id: UUID,
    session: SessionDep,
    user: Annotated[UserPublic, Depends(dummy_current_user)]
):
    """
    Star a lesson to mark it as favorite.
    Idempotent - returns success if already starred.
    """
    
    # Step 1: Verify lesson exists
    lesson_statement = select(Lesson).where(Lesson.id == lesson_id)
    lesson_result = await session.execute(lesson_statement)
    lesson = lesson_result.scalar_one_or_none()
    
    if not lesson:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Lesson not found"
        )
    
    # Step 2: Check if user is enrolled in the course
    enrollment_statement = select(Enrollment).where(
        Enrollment.user_id == user.id,
        Enrollment.course_id == lesson.course_id
    )
    enrollment_result = await session.execute(enrollment_statement)
    
    if not enrollment_result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You must be enrolled in this course to star lessons"
        )
    
    # Step 3: Check if already starred
    star_statement = select(LessonStar).where(
        LessonStar.user_id == user.id,
        LessonStar.lesson_id == lesson_id
    )
    star_result = await session.execute(star_statement)
    existing_star = star_result.scalar_one_or_none()
    
    if existing_star:
        # Already starred - return success (idempotent)
        return StarResponse(
            message="Lesson already starred",
            lesson_id=lesson.id,
            lesson_title=lesson.title,
            is_starred=True,
            starred_at=existing_star.created_at,
            total_stars=lesson.total_stars
        )
    
    # Step 4: Create star
    current_time = datetime.now(timezone.utc)
    star = LessonStar(
        user_id=user.id,
        lesson_id=lesson_id,
        created_at=current_time
    )
    
    # Step 5: Update lesson star count
    lesson.total_stars += 1
    
    # Step 6: Save to database
    session.add(star)
    await session.commit()
    await session.refresh(star)
    await session.refresh(lesson)
    
    return StarResponse(
        message="Lesson starred successfully",
        lesson_id=lesson.id,
        lesson_title=lesson.title,
        is_starred=True,
        starred_at=star.created_at,
        total_stars=lesson.total_stars
    )

#list on going courses
@router.get('/list-ongoing-courses', 
            response_model=List[CourseProgressCard], 
            status_code=status.HTTP_200_OK)
async def get_ongoing_courses(
    session: SessionDep,
    user: Annotated[UserPublic, Depends(dummy_current_user)]
):
    """
    Optimized version: Fetches all data in fewer queries.
    """
    
    try:
        # Step 1: Fetch all active enrollments with courses
        enrollments_statement = (
            select(Enrollment)
            .where(
                Enrollment.user_id == user.id,
                Enrollment.status == EnrollmentStatusEnum.ACTIVE
            )
            .options(selectinload(Enrollment.course))
            .order_by(Enrollment.last_accessed_at.desc().nullslast())
        )
        
        result = await session.execute(enrollments_statement)
        enrollments = result.scalars().all()
        
        if not enrollments:
            return []
        
        # Step 2: Get all course IDs
        course_ids = [e.course_id for e in enrollments]
        
        # Step 3: Fetch all lessons for these courses in one query
        lessons_statement = (
            select(Lesson)
            .join(Lesson.part)
            .where(
                Lesson.course_id.in_(course_ids),
                Lesson.is_published == True
            )
            .order_by(Lesson.course_id, Lesson.part_id, Lesson.serial_no)
        )
        
        lessons_result = await session.execute(lessons_statement)
        all_lessons = lessons_result.scalars().all()
        
        # Group lessons by course_id
        lessons_by_course = {}
        for lesson in all_lessons:
            if lesson.course_id not in lessons_by_course:
                lessons_by_course[lesson.course_id] = []
            lessons_by_course[lesson.course_id].append(lesson)
        
        # Step 4: Fetch all lesson progress for user in these courses
        progress_statement = select(LessonProgress).where(
            LessonProgress.user_id == user.id,
            LessonProgress.lesson_id.in_([lesson.id for lesson in all_lessons]),
            LessonProgress.is_completed == True
        )
        
        progress_result = await session.execute(progress_statement)
        completed_progresses = progress_result.scalars().all()
        
        # Create set of completed lesson IDs
        completed_lesson_ids = {progress.lesson_id for progress in completed_progresses}
        
        # Step 5: Build response
        ongoing_courses = []
        
        for enrollment in enrollments:
            course = enrollment.course
            
            if not course.is_published:
                continue
            
            # Get lessons for this course
            course_lessons = lessons_by_course.get(course.id, [])
            
            if not course_lessons:
                continue
            
            # Find next incomplete lesson
            next_lesson = None
            for lesson in course_lessons:
                if lesson.id not in completed_lesson_ids:
                    next_lesson = lesson
                    break
            
            # If all completed, use last lesson
            if not next_lesson:
                next_lesson = course_lessons[-1]
            
            # Create course card
            course_card = CourseProgressCard(
                course_id=course.id,
                course_title=course.title,
                course_thumbnail_url=course.thumbnail_url,
                course_alt_text=course.alt_text,
                total_lessons=enrollment.total_lessons,
                completed_lessons=enrollment.completed_lessons,
                progress_percentage=round(enrollment.progress_percentage, 2),
                lesson_id=next_lesson.id,
                lesson_serial=next_lesson.serial_no,
                lesson_title=next_lesson.title,
                lesson_thumbnail_url=next_lesson.thumbnail_url,
                lesson_alt_text=next_lesson.alt_text
            )
            
            ongoing_courses.append(course_card)
        
        return ongoing_courses
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error fetching ongoing courses: {str(e)}"
        )