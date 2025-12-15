from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = '2d501d857451'
down_revision: Union[str, Sequence[str], None] = '31d5c67c5a8b'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
    """Upgrade schema."""
    # Create the custom Enum type before adding the column
    op.execute("CREATE TYPE userrole AS ENUM ('STUDENT', 'ADMIN')")
    
    # Add the 'role' column using the Enum type
    op.add_column('users', sa.Column('role', sa.Enum('STUDENT', 'ADMIN', name='userrole'), nullable=False))
    
    # Create an index on the 'role' column
    op.create_index(op.f('ix_users_role'), 'users', ['role'], unique=False)
    
    # Drop the old 'is_admin' column
    op.drop_column('users', 'is_admin')


def downgrade() -> None:
    """Downgrade schema."""
    # Add the 'is_admin' column back
    op.add_column('users', sa.Column('is_admin', sa.BOOLEAN(), autoincrement=False, nullable=False))
    
    # Drop the index on the 'role' column
    op.drop_index(op.f('ix_users_role'), table_name='users')
    
    # Drop the 'role' column
    op.drop_column('users', 'role')

    # Drop the custom Enum type if needed (optional)
    op.execute("DROP TYPE IF EXISTS userrole")
