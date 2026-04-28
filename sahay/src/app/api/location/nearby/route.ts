import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { findNearbyPlaces, generateOutdoorSuggestion } from '@/utils/locationServices';

export async function POST(request: NextRequest) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { latitude, longitude, placeType = 'parks' } = body;

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Update user location
    await prisma.user.update({
      where: { id: user.id },
      data: {
        latitude,
        longitude,
        lastLocation: new Date(),
      },
    });

    // Find nearby places
    const places = await findNearbyPlaces(
      { latitude, longitude },
      placeType,
      2000 // 2km radius
    );

    // Generate suggestions
    const suggestions = places.slice(0, 3).map((place) => ({
      place,
      message: generateOutdoorSuggestion(place),
    }));

    return NextResponse.json({
      places,
      suggestions,
    });
  } catch (error) {
    console.error('Error finding nearby places:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
