import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { orders, orderItems, products } from '@/db/schema';
import { eq, desc, and } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');

    if (!userId || isNaN(parseInt(userId))) {
      return NextResponse.json(
        { error: 'Valid userId is required', code: 'INVALID_USER_ID' },
        { status: 400 }
      );
    }

    const limit = Math.min(parseInt(searchParams.get('limit') ?? '10'), 50);
    const offset = parseInt(searchParams.get('offset') ?? '0');

    // Fetch orders for the user with pagination
    const userOrders = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, parseInt(userId)))
      .orderBy(desc(orders.createdAt))
      .limit(limit)
      .offset(offset);

    // For each order, fetch its items with product details
    const ordersWithItems = await Promise.all(
      userOrders.map(async (order) => {
        const items = await db
          .select({
            id: orderItems.id,
            productId: orderItems.productId,
            quantity: orderItems.quantity,
            price: orderItems.price,
            createdAt: orderItems.createdAt,
            product: products,
          })
          .from(orderItems)
          .leftJoin(products, eq(orderItems.productId, products.id))
          .where(eq(orderItems.orderId, order.id));

        return {
          ...order,
          items,
        };
      })
    );

    return NextResponse.json(ordersWithItems, { status: 200 });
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
    const { userId, shippingAddress, items } = body;

    // Validate required fields
    if (!userId || isNaN(parseInt(userId))) {
      return NextResponse.json(
        { error: 'Valid userId is required', code: 'INVALID_USER_ID' },
        { status: 400 }
      );
    }

    if (!shippingAddress || typeof shippingAddress !== 'string' || shippingAddress.trim() === '') {
      return NextResponse.json(
        { error: 'Shipping address is required', code: 'MISSING_SHIPPING_ADDRESS' },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Items array is required and must not be empty', code: 'INVALID_ITEMS' },
        { status: 400 }
      );
    }

    // Validate each item
    for (const item of items) {
      if (!item.productId || isNaN(parseInt(item.productId))) {
        return NextResponse.json(
          { error: 'Each item must have a valid productId', code: 'INVALID_PRODUCT_ID' },
          { status: 400 }
        );
      }

      if (!item.quantity || isNaN(parseInt(item.quantity)) || parseInt(item.quantity) < 1) {
        return NextResponse.json(
          { error: 'Each item must have a quantity >= 1', code: 'INVALID_QUANTITY' },
          { status: 400 }
        );
      }
    }

    // Fetch all products
    const productIds = items.map((item) => parseInt(item.productId));
    const allProducts = [];
    for (const productId of productIds) {
      const product = await db
        .select()
        .from(products)
        .where(eq(products.id, productId))
        .limit(1);

      if (product.length === 0) {
        return NextResponse.json(
          { error: `Product with ID ${productId} does not exist`, code: 'PRODUCT_NOT_FOUND' },
          { status: 404 }
        );
      }

      allProducts.push(product[0]);
    }

    // Create a map for quick product lookup
    const productMap = new Map(allProducts.map((p) => [p.id, p]));

    // Check stock and calculate total amount
    let totalAmount = 0;
    for (const item of items) {
      const product = productMap.get(parseInt(item.productId));
      
      if (!product) {
        return NextResponse.json(
          { error: `Product with ID ${item.productId} does not exist`, code: 'PRODUCT_NOT_FOUND' },
          { status: 404 }
        );
      }

      const quantity = parseInt(item.quantity);

      if (product.stock < quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for product ${product.name}. Available: ${product.stock}, Requested: ${quantity}`, code: 'INSUFFICIENT_STOCK' },
          { status: 400 }
        );
      }

      totalAmount += product.price * quantity;
    }

    const createdAt = new Date().toISOString();

    // Create order
    const newOrder = await db
      .insert(orders)
      .values({
        userId: parseInt(userId),
        totalAmount,
        status: 'pending',
        shippingAddress: shippingAddress.trim(),
        createdAt,
      })
      .returning()
      .execute();

    if (newOrder.length === 0) {
      return NextResponse.json(
        { error: 'Failed to create order', code: 'ORDER_CREATION_FAILED' },
        { status: 500 }
      );
    }

    const orderId = newOrder[0].id;

    // Create order items and update stock
    const createdOrderItems = [];
    for (const item of items) {
      const product = productMap.get(parseInt(item.productId));
      const quantity = parseInt(item.quantity);

      const orderItem = await db
        .insert(orderItems)
        .values({
          orderId,
          productId: parseInt(item.productId),
          quantity,
          price: product!.price,
          createdAt,
        })
        .returning()
        .execute();

      // Update product stock
      await db
        .update(products)
        .set({ stock: product!.stock - quantity })
        .where(eq(products.id, parseInt(item.productId)));

      createdOrderItems.push({
        ...orderItem[0],
        product,
      });
    }

    // Return complete order with items
    const completeOrder = {
      ...newOrder[0],
      items: createdOrderItems,
    };

    return NextResponse.json(completeOrder, { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error as Error).message },
      { status: 500 }
    );
  }
}