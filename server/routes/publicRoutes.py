from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from enum import Enum
from sqlalchemy import select
from sqlalchemy.orm import selectinload
import logging
from uuid import UUID
from util.dependency import SessionDep
from models.sqlModels import Program, Instructor, Course, CoursePart, Lesson
from models.programModels import ProgramShortResponse

router = APIRouter(prefix="/public/read", tags=['public'])
logger = logging.getLogger(__name__)


class CourseLevelEnum(str, Enum):
    BEGINNER = "Beginner"
    INTERMEDIATE = "Intermediate"
    ADVANCED = "Advanced"


class ProgramPublicResponse(BaseModel):
    id: UUID
    slug: str
    title: str
    description: str
    thumbnail_url: Optional[str]
    alt_text: Optional[str]
    display_order: int
    
    class Config:
        from_attributes = True
    



class LessonShort(BaseModel):
    id: UUID
    title: str
    short_overview: str
    thumbnail_url: Optional[str]
    alt_text: Optional[str]
    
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

class CourseCardResponse(BaseModel):
    id: UUID
    slug: str
    title: str
    instructor_name: str
    total_lessons: int
    thumbnail_url: Optional[str]
    alt_text: Optional[str]

    class Config:
        from_attributes = True

class ProgramsWithCourseList(ProgramPublicResponse):
    courses_list: List[CourseCardResponse]
    class Config:
        from_attrbutes = True

class SingleProgramWithCoursesList(ProgramPublicResponse):
    courses_list: List[CourseCardResponse]
    class Config:
        from_attrbutes = True

class ProgramShortWithCourseList(ProgramShortResponse):
    description: str
    course_list: List[CourseCardResponse] = []
    class Config:
        from_attributes = True


class CourseDetailsPublicResponse(CourseCardResponse):
    # id: UUID
    # slug: str
    # title: str
    overview: str 
    video_tutorial_link: Optional[str]
    estimated_duration: str
    # total_lessons: int
    instructor_name: str
    instructor_thumbnail_url: Optional[str]
    instructor_bio: str
    # thumbnail_url: Optional[str]
    # alt_text: Optional[str]
    parts: List[PartShort] = []
    
    class Config:
        from_attributes = True

#all_short_list
@router.get("/programs_short", response_model= List[ProgramShortResponse])
async def read_all_programs_short(session: SessionDep):

    read_program_statement = await session.execute(select(Program))
    list_all_program_short = read_program_statement.scalars().all()

    return list_all_program_short

#all_program_details_for_landing_page
@router.get('/programs', response_model=List[ProgramPublicResponse])
async def read_all_programs_list(
    session: SessionDep,
):
    """Retrieve all programs."""
    find_program_statement = await session.execute(select(Program))
    list_all_program = find_program_statement.scalars().all()
    return list_all_program

#all_program_with_courses_for_all_program_page
@router.get('/programs-list/course-list', response_model=List[ProgramsWithCourseList])
async def read_all_program_with_course_list(
    session: SessionDep
):
    find_programs_with_course_List_statement = select(Program).options(selectinload(Program.courses).selectinload(Course.instructor))
    result = await session.execute(find_programs_with_course_List_statement)
    programs = result.scalars().all()

    program_list = [
        ProgramsWithCourseList(
            id = program.id,
            slug= program.slug,
            title = program.title,
            description= program.description,
            thumbnail_url= program.thumbnail_url,
            alt_text= program.alt_text,
            display_order=program.display_order,
            courses_list= [
                CourseCardResponse(
                    id = course.id,
                    slug= course.slug,
                    title= course.title,
                    instructor_name=course.instructor.name,
                    total_lessons=course.total_lessons,
                    thumbnail_url= course.thumbnail_url,
                    alt_text = course.alt_text
                )
                for course in program.courses
            ]
        )
        for program in programs
        ]
    
    return program_list

#single_program_details_with_course_list
@router.get('/program/{program_id}', response_model = SingleProgramWithCoursesList)
async def program_details_with_course_list(
    program_id: UUID,
    session:SessionDep
):
    find_program_with_courses_list = select(Program).where(Program.id == program_id).options(selectinload(Program.courses). selectinload(Course.instructor))
    result = await session.execute(find_program_with_courses_list)
    program_details = result.scalar_one_or_none()

    program_details_obj = SingleProgramWithCoursesList(
        id = program_details.id,
        slug = program_details.slug,
        title = program_details.title,
        description= program_details.description,
        thumbnail_url= program_details.thumbnail_url,
        alt_text= program_details.alt_text,
        display_order= program_details.display_order,
        courses_list= [
            CourseCardResponse(
                id = course.id,
                slug = course.slug,
                title = course.title,
                instructor_name = course.instructor.name,
                total_lessons = course.total_lessons,
                thumbnail_url = course.thumbnail_url,
                alt_text = course.alt_text
            )
            for course in program_details.courses
        ]
    )
    return program_details_obj


#courses under a program
@router.get('/programs/courses', response_model=List[ProgramShortWithCourseList])
async def find_courses_under_program(session:SessionDep):

    find_programs_short_with_course_List_statement = select(Program).options(selectinload(Program.courses).selectinload(Course.instructor))
    result = await session.execute(find_programs_short_with_course_List_statement)
    programs = result.scalars().all()
    
    program_list = [
        ProgramShortWithCourseList(
            id= program.id,
            slug = program.slug,
            title = program.title,
            description  = program.description,
            course_list = [
            CourseCardResponse(
            id = course.id,
            slug = course.slug,
            title = course.title,
            instructor_name = course.instructor.name,
            total_lessons = course.total_lessons,
            thumbnail_url =  course.thumbnail_url,
            alt_text = course.alt_text
        )
        for course in program.courses
        ]
        )
        for program in programs
    ]

    return program_list

@router.get('/course-details/{course_id}', response_model=CourseDetailsPublicResponse)
async def read_all_courses_list(
    course_id: UUID,
    session: SessionDep,
):
    """Retrieve all courses with instructor, parts, and lessons."""
    
    # CRITICAL: Chain selectinload to load nested relationships
    # This loads: Course -> Instructor
    #             Course -> Parts -> Lessons (nested)
    find_courses_statement = select(Course).where(Course.id == course_id).options(
        selectinload(Course.instructor),
        selectinload(Course.parts).selectinload(CoursePart.lessons)
    )
    
    result = await session.execute(find_courses_statement)
    course = result.scalar_one_or_none()
    
    courses_details_obj =  CourseDetailsPublicResponse(
            id=course.id,
            slug=course.slug,
            title=course.title,
            overview = course.overview,
            total_lessons = course.total_lessons,
            instructor_name=course.instructor.name,
            instructor_thumbnail_url = course.instructor.thumbnail_url,
            instructor_bio = course.instructor.bio,
            video_tutorial_link = course.video_tutorial_link,
            estimated_duration = course.estimated_duration,
            thumbnail_url=course.thumbnail_url,
            alt_text=course.alt_text,
            parts=[
                PartShort(
                    id=part.id,
                    part_number=part.part_number,
                    title=part.title,
                    level=part.level,
                    duration= part.duration,
                    lessons=[
                        LessonShort(
                            id=lesson.id,
                            title=lesson.title,
                            short_overview=lesson.short_overview,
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