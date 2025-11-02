import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { wishlistItems } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;

    // Validate ID is a valid integer
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        {
          error: 'Valid ID is required',
          code: 'INVALID_ID',
        },
        { status: 400 }
      );
    }

    const wishlistItemId = parseInt(id);

    // Check if wishlist item exists before deleting
    const existingItem = await db
      .select()
      .from(wishlistItems)
      .where(eq(wishlistItems.id, wishlistItemId))
      .limit(1);

    if (existingItem.length === 0) {
      return NextResponse.json(
        {
          error: 'Wishlist item not found',
          code: 'WISHLIST_ITEM_NOT_FOUND',
        },
        { status: 404 }
      );
    }

    // Delete the wishlist item
    const deleted = await db
      .delete(wishlistItems)
      .where(eq(wishlistItems.id, wishlistItemId))
      .returning();

    return NextResponse.json(
      {
        message: 'Wishlist item deleted successfully',
        deletedItem: deleted[0],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error: ' + (error as Error).message,
        code: 'INTERNAL_SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}