from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from sqlalchemy import select
import logging
from uuid import UUID

from util.dependency import SessionDep
from models.sqlModels import Program, Instructor, Course, CoursePart





router = APIRouter(prefix= "/crud/read", tags=['read'])
logger = logging.getLogger(__name__)


class ProgramShortResponse(BaseModel):
    id: UUID
    title: str
    slug: str

    class Config:
        from_attributes = True

class InstructorShortResponse(BaseModel):
    id: UUID
    name: str
        
    class Config:
        from_attributes = True

class CoursesShortResponse(BaseModel):
    id: UUID
    title: str
        
    class Config:
        from_attributes = True


class CoursePartsShortResponse(BaseModel):
    id: UUID
    title: str
        
    class Config:
        from_attributes = True

#all_short_list
@router.get("/programs", response_model= List[ProgramShortResponse])
async def read_all_programs_short(session: SessionDep):

    read_program_statement = await session.execute(select(Program))
    list_all_program_short = read_program_statement.scalars().all()

    return list_all_program_short

#all_short_list
@router.get("/instructor", response_model= List[InstructorShortResponse])
async def read_all_instructor_short(session: SessionDep):

    read_instructor_statement = await session.execute(select(Instructor))
    list_all_instructor_short = read_instructor_statement.scalars().all()

    return list_all_instructor_short

#all_short_list
@router.get("/courses", response_model= List[CoursesShortResponse])
async def read_all_courses_short(session: SessionDep):

    read_courses_statement = await session.execute(select(Course))
    list_all_instructor_short = read_courses_statement.scalars().all()

    return list_all_instructor_short

#all_short_list
@router.get("/course_parts/{course_id}", response_model= List[CoursePartsShortResponse])
async def read_all_courseParts_short(
    course_id:UUID,
    session: SessionDep
    ):

    read_course_parts_statement = await session.execute(select(CoursePart).where(CoursePart.course_id==course_id))
    list_all_course_parts_short = read_course_parts_statement.scalars().all()

    return list_all_course_parts_short



