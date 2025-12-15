"""Added auth-provider and is_verified column in User table

Revision ID: 6b6ce28d35e8
Revises: 2d501d857451
Create Date: 2025-12-09 13:52:37.523019

"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = '6b6ce28d35e8'
down_revision: Union[str, Sequence[str], None] = '2d501d857451'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
    """Upgrade schema."""
    # Create the custom Enum type before adding the column
    op.execute("CREATE TYPE userauthprovider AS ENUM ('local', 'google', 'facebook')")
    
    # Add the 'auth_provider' column using the Enum type
    op.add_column('users', sa.Column('auth_provider', sa.Enum('local', 'google', 'facebook', name='userauthprovider'), nullable=False))
    
    # Add the 'is_verified' column
    op.add_column('users', sa.Column('is_verified', sa.Boolean(), nullable=False))
    
    # Create an index on the 'auth_provider' column
    op.create_index(op.f('ix_users_auth_provider'), 'users', ['auth_provider'], unique=False)


def downgrade() -> None:
    """Downgrade schema."""
    # Drop the index on the 'auth_provider' column
    op.drop_index(op.f('ix_users_auth_provider'), table_name='users')
    
    # Drop the 'auth_provider' and 'is_verified' columns
    op.drop_column('users', 'auth_provider')
    op.drop_column('users', 'is_verified')
    
    # Drop the custom Enum type if needed (optional)
    op.execute("DROP TYPE IF EXISTS userauthprovider")
