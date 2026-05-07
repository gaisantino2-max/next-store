import { NextResponse } from 'next/server';
import { db } from '@/services/firebase';
import { collection, addDoc } from 'firebase/firestore';

export async function POST(request) {
  try {
    const { userId, items, total } = await request.json();

    if (!userId || !items || !total) {
      return NextResponse.json(
        { error: 'userId, items, and total are required' },
        { status: 400 }
      );
    }

    const docRef = await addDoc(collection(db, 'orders'), {
      userId,
      items,
      total,
      status: 'pending',
      createdAt: new Date().toISOString()
    });

    return NextResponse.json({ id: docRef.id }, { status: 201 });
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
