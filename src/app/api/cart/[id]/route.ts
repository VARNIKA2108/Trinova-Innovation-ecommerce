import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { cartItems } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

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

    const cartItemId = parseInt(id);

    // Parse request body
    const body = await request.json();
    const { quantity } = body;

    // Validate quantity is provided
    if (quantity === undefined || quantity === null) {
      return NextResponse.json(
        {
          error: 'Quantity is required',
          code: 'MISSING_QUANTITY',
        },
        { status: 400 }
      );
    }

    // Validate quantity is a positive integer >= 1
    if (
      typeof quantity !== 'number' ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return NextResponse.json(
        {
          error: 'Quantity must be a positive integer greater than or equal to 1',
          code: 'INVALID_QUANTITY',
        },
        { status: 400 }
      );
    }

    // Check if cart item exists
    const existingItem = await db
      .select()
      .from(cartItems)
      .where(eq(cartItems.id, cartItemId))
      .limit(1);

    if (existingItem.length === 0) {
      return NextResponse.json(
        {
          error: 'Cart item not found',
          code: 'CART_ITEM_NOT_FOUND',
        },
        { status: 404 }
      );
    }

    // Update the cart item
    const updated = await db
      .update(cartItems)
      .set({
        quantity,
      })
      .where(eq(cartItems.id, cartItemId))
      .returning();

    return NextResponse.json(updated[0], { status: 200 });
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error: ' + (error as Error).message,
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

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

    const cartItemId = parseInt(id);

    // Check if cart item exists
    const existingItem = await db
      .select()
      .from(cartItems)
      .where(eq(cartItems.id, cartItemId))
      .limit(1);

    if (existingItem.length === 0) {
      return NextResponse.json(
        {
          error: 'Cart item not found',
          code: 'CART_ITEM_NOT_FOUND',
        },
        { status: 404 }
      );
    }

    // Delete the cart item
    const deleted = await db
      .delete(cartItems)
      .where(eq(cartItems.id, cartItemId))
      .returning();

    return NextResponse.json(
      {
        message: 'Cart item successfully deleted',
        deletedItem: deleted[0],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error: ' + (error as Error).message,
      },
      { status: 500 }
    );
  }
}