import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Wifi, Car, Users, Shield } from 'lucide-react';
import SearchForm from '@/components/SearchForm';
import HotelCard from '@/components/HotelCard';
import { Button } from '@/components/ui/button';
import { hotels } from '@/data/hotels';

const Home = () => {
  const featuredHotels = hotels.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=600&fit=crop)'
          }}
        >
          <div className="absolute inset-0 bg-blue-900/70"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Descoperă hotelurile perfecte
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                Rezervă cu încredere din peste 1000 de hoteluri verificate în România
              </p>
            </div>
            
            <SearchForm className="max-w-4xl mx-auto" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              De ce să alegi HotelBooking?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferim cea mai bună experiență de rezervare cu servicii de încredere
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rezervare sigură</h3>
              <p className="text-gray-600">
                Toate rezervările sunt protejate și garantate. Plătești în siguranță.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Hoteluri verificate</h3>
              <p className="text-gray-600">
                Toate hotelurile sunt verificate și evaluate de oaspeții reali.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Suport 24/7</h3>
              <p className="text-gray-600">
                Echipa noastră este disponibilă non-stop pentru a te ajuta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Hoteluri recomandate
            </h2>
            <p className="text-lg text-gray-600">
              Descoperă cele mai populare destinații din România
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg">
              <Link to="/hotels">
                Vezi toate hotelurile
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Gata să îți planifici următoarea vacanță?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Alătură-te miilor de călători care au ales HotelBooking pentru experiențe de neuitat
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/hotels">
              Începe să explorezi
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
