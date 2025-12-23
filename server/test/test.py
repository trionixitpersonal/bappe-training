from uuid import UUID
from models.userModels import UserPublic

async def dummy_current_user() -> UserPublic:
    """
    Dummy version of current_user dependency for testing.
    Returns a dummy UserPublic object without requiring authentication.
    """
    return UserPublic(
        id=UUID("09a6e955-7084-4c13-ae05-0bcd96449f63"),
        first_name="test",
        last_name="user",
        email="test.user@example.com",
        role="student"
    )