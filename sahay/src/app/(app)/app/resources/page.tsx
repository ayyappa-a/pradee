'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import { MapPin, Phone, Globe, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Place {
  name: string;
  type: string;
  address: string;
  distance: number;
  rating?: number;
  phone?: string;
  website?: string;
}

export default function ResourcesPage() {
  const { userId } = useAuth();
  const [places, setPlaces] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedType, setSelectedType] = useState('parks');

  const resourceTypes = [
    { value: 'parks', label: '🌳 Parks & Nature' },
    { value: 'cafes', label: '☕ Quiet Cafes' },
    { value: 'quiet_spaces', label: '📚 Quiet Spaces' },
    { value: 'clinics', label: '🏥 Clinics' },
    { value: 'therapy', label: '💆 Therapy' },
    { value: 'support_groups', label: '👥 Support Groups' },
  ];

  const handleGetLocation = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported');
      return;
    }

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const response = await fetch('/api/location/nearby', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              placeType: selectedType,
            }),
          });

          const data = await response.json();
          setPlaces(data.places || []);
        } catch (error) {
          console.error('Error fetching nearby places:', error);
        } finally {
          setIsLoading(false);
        }
      },
      () => {
        setIsLoading(false);
        alert('Unable to access location');
      }
    );
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Wellness Resources</h1>
          <p className="text-text-secondary">
            Nearby places and services to support your wellbeing
          </p>
        </div>

        {/* Filter and Location */}
        <div className="glass-card p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-3">
              What are you looking for?
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {resourceTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setSelectedType(type.value)}
                  className={`px-4 py-2 rounded-lg transition ${
                    selectedType === type.value
                      ? 'bg-primary-accent text-white'
                      : 'bg-white bg-opacity-5 hover:bg-opacity-10'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleGetLocation}
            disabled={isLoading}
            className="btn-premium w-full"
          >
            {isLoading ? 'Finding nearby places...' : 'Find Nearby'}
          </Button>
        </div>

        {/* Places List */}
        {places.length === 0 && !isLoading ? (
          <div className="glass-card p-12 text-center">
            <MapPin className="w-12 h-12 text-primary-accent mx-auto mb-4 opacity-50" />
            <p className="text-text-secondary">
              Enable location and search to find nearby resources
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {places.map((place, i) => (
              <div key={i} className="wellness-card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{place.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-text-secondary mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{Math.round(place.distance * 1000)}m away</span>
                    </div>
                  </div>
                  {place.rating && (
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span>{place.rating.toFixed(1)}</span>
                    </div>
                  )}
                </div>

                <p className="text-sm text-text-secondary mb-3">{place.address}</p>

                <div className="flex gap-2 flex-wrap">
                  {place.phone && (
                    <a
                      href={`tel:${place.phone}`}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white bg-opacity-5 hover:bg-opacity-10 transition text-xs"
                    >
                      <Phone className="w-3 h-3" />
                      Call
                    </a>
                  )}
                  {place.website && (
                    <a
                      href={place.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white bg-opacity-5 hover:bg-opacity-10 transition text-xs"
                    >
                      <Globe className="w-3 h-3" />
                      Website
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
