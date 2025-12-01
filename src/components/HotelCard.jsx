import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Wifi, Car } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';

const HotelCard = ({ hotel }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-md shadow-sm">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{hotel.rating}</span>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="text-lg font-semibold mb-2">{hotel.name}</h3>
        
        <div className="flex items-center space-x-1 text-gray-600 mb-3">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{hotel.location}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {hotel.amenities.slice(0, 3).map((amenity, index) => (
            <span
              key={index}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
            >
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="text-xs text-gray-500">
              +{hotel.amenities.length - 3} mai multe
            </span>
          )}
        </div>

        <p className="text-sm text-gray-600 line-clamp-2 mb-3">
          {hotel.description}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <div>
          <span className="text-2xl font-bold text-primary">
            {formatPrice(hotel.price)}
          </span>
          <span className="text-sm text-gray-600 ml-1">/ noapte</span>
        </div>
        
        <Button asChild>
          <Link to={`/hotel/${hotel.id}`}>
            Vezi detalii
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default HotelCard;
