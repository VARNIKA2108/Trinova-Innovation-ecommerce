import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { wishlistItems, products } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { 
          error: 'User ID is required',
          code: 'MISSING_USER_ID' 
        },
        { status: 400 }
      );
    }

    if (isNaN(parseInt(userId))) {
      return NextResponse.json(
        { 
          error: 'Valid User ID is required',
          code: 'INVALID_USER_ID' 
        },
        { status: 400 }
      );
    }

    const userWishlist = await db
      .select({
        id: wishlistItems.id,
        userId: wishlistItems.userId,
        productId: wishlistItems.productId,
        createdAt: wishlistItems.createdAt,
        product: {
          id: products.id,
          name: products.name,
          description: products.description,
          price: products.price,
          category: products.category,
          imageUrl: products.imageUrl,
          stock: products.stock,
          featured: products.featured,
          createdAt: products.createdAt,
        },
      })
      .from(wishlistItems)
      .innerJoin(products, eq(wishlistItems.productId, products.id))
      .where(eq(wishlistItems.userId, parseInt(userId)));

    return NextResponse.json(userWishlist, { status: 200 });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, productId } = body;

    if (!userId) {
      return NextResponse.json(
        { 
          error: 'User ID is required',
          code: 'MISSING_USER_ID' 
        },
        { status: 400 }
      );
    }

    if (!productId) {
      return NextResponse.json(
        { 
          error: 'Product ID is required',
          code: 'MISSING_PRODUCT_ID' 
        },
        { status: 400 }
      );
    }

    if (isNaN(parseInt(userId))) {
      return NextResponse.json(
        { 
          error: 'Valid User ID is required',
          code: 'INVALID_USER_ID' 
        },
        { status: 400 }
      );
    }

    if (isNaN(parseInt(productId))) {
      return NextResponse.json(
        { 
          error: 'Valid Product ID is required',
          code: 'INVALID_PRODUCT_ID' 
        },
        { status: 400 }
      );
    }

    const product = await db
      .select()
      .from(products)
      .where(eq(products.id, parseInt(productId)))
      .limit(1);

    if (product.length === 0) {
      return NextResponse.json(
        { 
          error: 'Product not found',
          code: 'PRODUCT_NOT_FOUND' 
        },
        { status: 404 }
      );
    }

    const existingItem = await db
      .select()
      .from(wishlistItems)
      .where(
        and(
          eq(wishlistItems.userId, parseInt(userId)),
          eq(wishlistItems.productId, parseInt(productId))
        )
      )
      .limit(1);

    if (existingItem.length > 0) {
      return NextResponse.json(
        { 
          error: 'Item already in wishlist',
          code: 'DUPLICATE_WISHLIST_ITEM' 
        },
        { status: 400 }
      );
    }

    const result = await db
      .insert(wishlistItems)
      .values({
        userId: parseInt(userId),
        productId: parseInt(productId),
        createdAt: new Date().toISOString(),
      })
      .returning()
      .execute();

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error as Error).message },
      { status: 500 }
    );
  }
}