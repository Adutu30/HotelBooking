import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Star, MapPin, Wifi, Car, Users, Phone, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import BookingModal from '@/components/BookingModal';
import { hotels } from '@/data/hotels';
import { formatPrice } from '@/lib/utils';

const HotelDetail = () => {
  const { id } = useParams();
  const hotel = hotels.find(h => h.id === parseInt(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  if (!hotel) {
    return <Navigate to="/hotels" replace />;
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === hotel.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? hotel.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">{hotel.name}</h1>
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="text-lg font-semibold">{hotel.rating}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-gray-600 mb-4">
            <MapPin className="w-5 h-5" />
            <span>{hotel.location}</span>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-3xl font-bold text-primary">
                {formatPrice(hotel.price)}
              </span>
              <span className="text-gray-600 ml-2">/ noapte</span>
            </div>
            <Button size="lg" onClick={() => setIsBookingModalOpen(true)}>
              Rezervă acum
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={hotel.images[currentImageIndex]}
                    alt={`${hotel.name} - Imagine ${currentImageIndex + 1}`}
                    className="w-full h-96 object-cover rounded-t-lg"
                  />
                  
                  {hotel.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                      
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        {hotel.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${
                              index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
                
                {/* Thumbnail Gallery */}
                {hotel.images.length > 1 && (
                  <div className="p-4">
                    <div className="grid grid-cols-4 gap-2">
                      {hotel.images.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`relative rounded-lg overflow-hidden ${
                            index === currentImageIndex ? 'ring-2 ring-primary' : ''
                          }`}
                        >
                          <img
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-20 object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4">Despre hotel</h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {hotel.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold">Numărul de camere:</span>
                    <span className="ml-2">{hotel.rooms}</span>
                  </div>
                  <div>
                    <span className="font-semibold">Categorie:</span>
                    <span className="ml-2 capitalize">{hotel.category}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4">Facilități</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {hotel.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Booking */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Rezervare rapidă</h3>
                <div className="space-y-4">
                  <div className="text-center">
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(hotel.price)}
                    </span>
                    <span className="text-gray-600 block">per noapte</span>
                  </div>
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={() => setIsBookingModalOpen(true)}
                  >
                    Rezervă acum
                  </Button>
                  <p className="text-xs text-gray-500 text-center">
                    Rezervare gratuită • Anulare flexibilă
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Contact hotel</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">+40 21 123 4567</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">contact@{hotel.name.toLowerCase().replace(/\s+/g, '')}.ro</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700">{hotel.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hotel Stats */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Informații</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rating</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{hotel.rating}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Camere</span>
                    <span className="font-semibold">{hotel.rooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Categorie</span>
                    <span className="font-semibold capitalize">{hotel.category}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <BookingModal 
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        hotel={hotel}
      />
    </div>
  );
};

export default HotelDetail;
