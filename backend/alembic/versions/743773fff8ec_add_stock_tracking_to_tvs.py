"""add stock tracking to tvs

Revision ID: 743773fff8ec
Revises: d983aaa9d32b
Create Date: 2026-07-20 00:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '743773fff8ec'
down_revision: Union[str, Sequence[str], None] = 'd983aaa9d32b'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    # --- tvs: stock tracking columns ---
    op.add_column('tvs', sa.Column('stock_quantity', sa.Integer(), nullable=False, server_default='0'))
    op.add_column('tvs', sa.Column('low_stock_threshold', sa.Integer(), nullable=False, server_default='5'))
    op.add_column('tvs', sa.Column('sku', sa.Text(), nullable=True))

    # Backfill sku for existing rows from a slugified product name.
    # `name` is not unique, so the row id is appended to guarantee a unique sku.
    op.execute(
        """
        UPDATE tvs
        SET sku = trim(both '-' from regexp_replace(lower(name), '[^a-z0-9]+', '-', 'g')) || '-' || id::text
        WHERE sku IS NULL
        """
    )

    op.create_unique_constraint('uq_tvs_sku', 'tvs', ['sku'])

    # --- stock_movements ---
    op.create_table(
        'stock_movements',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('product_id', sa.Integer(), nullable=False),
        sa.Column('change', sa.Integer(), nullable=False),
        sa.Column('reason', sa.Text(), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['product_id'], ['tvs.id'], ),
        sa.PrimaryKeyConstraint('id'),
    )
    op.create_index(op.f('ix_stock_movements_id'), 'stock_movements', ['id'], unique=False)
    op.create_index(op.f('ix_stock_movements_product_id'), 'stock_movements', ['product_id'], unique=False)


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_index(op.f('ix_stock_movements_product_id'), table_name='stock_movements')
    op.drop_index(op.f('ix_stock_movements_id'), table_name='stock_movements')
    op.drop_table('stock_movements')

    op.drop_constraint('uq_tvs_sku', 'tvs', type_='unique')
    op.drop_column('tvs', 'sku')
    op.drop_column('tvs', 'low_stock_threshold')
    op.drop_column('tvs', 'stock_quantity')
