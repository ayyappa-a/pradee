/**
 * Location Services Utility
 * Handles Google Maps integration and location-based recommendations
 */

import axios from 'axios';

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export interface NearbyPlace {
  name: string;
  type: string;
  address: string;
  latitude: number;
  longitude: number;
  placeId: string;
  distance: number;
  rating?: number;
  openNow?: boolean;
  website?: string;
  phone?: string;
}

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

/**
 * Find nearby wellness locations
 */
export async function findNearbyPlaces(
  location: LocationCoordinates,
  placeType: string,
  radiusMeters: number = 2000
): Promise<NearbyPlace[]> {
  try {
    if (!GOOGLE_MAPS_API_KEY) {
      console.warn('Google Maps API key not configured');
      return [];
    }

    const placeTypeMap: Record<string, string> = {
      parks: 'park',
      cafes: 'cafe',
      quiet_spaces: 'library',
      clinics: 'hospital|doctor',
      therapy: 'health',
      support_groups: 'community_center',
    };

    const searchType = placeTypeMap[placeType] || placeType;

    const response = await axios.get(
      'https://maps.googleapis.com/maps/api/place/nearbysearch/json',
      {
        params: {
          location: `${location.latitude},${location.longitude}`,
          radius: radiusMeters,
          type: searchType,
          key: GOOGLE_MAPS_API_KEY,
        },
      }
    );

    if (!response.data.results) return [];

    // Calculate distances and format results
    return response.data.results.map((place: any) => ({
      name: place.name,
      type: place.types[0],
      address: place.vicinity,
      latitude: place.geometry.location.lat,
      longitude: place.geometry.location.lng,
      placeId: place.place_id,
      distance: calculateDistance(location, {
        latitude: place.geometry.location.lat,
        longitude: place.geometry.location.lng,
      }),
      rating: place.rating,
      openNow: place.opening_hours?.open_now,
    }));
  } catch (error) {
    console.error('Error finding nearby places:', error);
    return [];
  }
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
export function calculateDistance(
  coord1: LocationCoordinates,
  coord2: LocationCoordinates
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(coord2.latitude - coord1.latitude);
  const dLon = toRad(coord2.longitude - coord1.longitude);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(coord1.latitude)) *
      Math.cos(toRad(coord2.latitude)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in kilometers
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Get place details from Google Maps
 */
export async function getPlaceDetails(placeId: string) {
  try {
    const response = await axios.get(
      'https://maps.googleapis.com/maps/api/place/details/json',
      {
        params: {
          place_id: placeId,
          fields: 'name,formatted_address,formatted_phone_number,website,opening_hours,rating,reviews,photos',
          key: GOOGLE_MAPS_API_KEY,
        },
      }
    );

    return response.data.result;
  } catch (error) {
    console.error('Error getting place details:', error);
    return null;
  }
}

/**
 * Generate playful outdoor suggestion messages
 */
export function generateOutdoorSuggestion(place: NearbyPlace): string {
  const messages = [
    `Fresh air prescription: The ${place.name.toLowerCase()} ${Math.round(place.distance * 1000)}m away misses you 🌿`,
    `Your mood might appreciate a visit to ${place.name}. It's just ${Math.round(place.distance * 1000)}m away! ✨`,
    `The world outside is calling. ${place.name} is waiting for you 🌍`,
    `Need a reset? ${place.name} is ${Math.round(place.distance * 1000)}m away and has great vibes 🌳`,
    `Step outside! ${place.name} is nearby and could be exactly what you need right now 🌅`,
  ];

  return messages[Math.floor(Math.random() * messages.length)];
}

/**
 * Check if user has been inactive too long
 */
export function checkInactivityStatus(
  lastActivityTime: Date,
  inactivityThresholdMinutes: number = 120
): {
  isInactive: boolean;
  inactiveMinutes: number;
} {
  const now = new Date();
  const inactiveMinutes = Math.floor(
    (now.getTime() - lastActivityTime.getTime()) / (1000 * 60)
  );

  return {
    isInactive: inactiveMinutes >= inactivityThresholdMinutes,
    inactiveMinutes,
  };
}
