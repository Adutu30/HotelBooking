import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';
import SearchForm from '@/components/SearchForm';
import HotelCard from '@/components/HotelCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { hotels, categories } from '@/data/hotels';
import { useBooking } from '@/contexts/BookingContext';

const Hotels = () => {
  const { searchParams } = useBooking();
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: 'all',
    rating: 'all',
    sortBy: 'rating'
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedHotels = useMemo(() => {
    let filtered = hotels;

    // Filtrare după destinație din search
    if (searchParams.destination) {
      filtered = filtered.filter(hotel => 
        hotel.location.toLowerCase().includes(searchParams.destination.toLowerCase())
      );
    }

    // Filtrare după categorie
    if (filters.category !== 'all') {
      filtered = filtered.filter(hotel => hotel.category === filters.category);
    }

    // Filtrare după preț
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(hotel => {
        if (max) {
          return hotel.price >= min && hotel.price <= max;
        } else {
          return hotel.price >= min;
        }
      });
    }

    // Filtrare după rating
    if (filters.rating !== 'all') {
      const minRating = parseFloat(filters.rating);
      filtered = filtered.filter(hotel => hotel.rating >= minRating);
    }

    // Sortare
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchParams, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Section */}
      <section className="bg-white shadow-sm py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchForm />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {searchParams.destination ? `Hoteluri în ${searchParams.destination}` : 'Toate hotelurile'}
            </h1>
            <p className="text-gray-600">
              {filteredAndSortedHotels.length} hoteluri găsite
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="sm:hidden"
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filtre
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-64 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filtre
              </h3>

              {/* Categorie */}
              <div className="space-y-2 mb-6">
                <Label>Categorie</Label>
                <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Preț */}
              <div className="space-y-2 mb-6">
                <Label>Preț per noapte</Label>
                <Select value={filters.priceRange} onValueChange={(value) => handleFilterChange('priceRange', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toate prețurile</SelectItem>
                    <SelectItem value="0-200">Sub 200 RON</SelectItem>
                    <SelectItem value="200-350">200 - 350 RON</SelectItem>
                    <SelectItem value="350-500">350 - 500 RON</SelectItem>
                    <SelectItem value="500">Peste 500 RON</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Rating */}
              <div className="space-y-2 mb-6">
                <Label>Rating minim</Label>
                <Select value={filters.rating} onValueChange={(value) => handleFilterChange('rating', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toate rating-urile</SelectItem>
                    <SelectItem value="4.5">4.5+ stele</SelectItem>
                    <SelectItem value="4.0">4.0+ stele</SelectItem>
                    <SelectItem value="3.5">3.5+ stele</SelectItem>
                    <SelectItem value="3.0">3.0+ stele</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Sortare */}
              <div className="space-y-2">
                <Label>Sortează după</Label>
                <Select value={filters.sortBy} onValueChange={(value) => handleFilterChange('sortBy', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="price-low">Preț crescător</SelectItem>
                    <SelectItem value="price-high">Preț descrescător</SelectItem>
                    <SelectItem value="name">Nume A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Hotels Grid */}
          <div className="flex-1">
            {filteredAndSortedHotels.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAndSortedHotels.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Nu am găsit hoteluri care să corespundă criteriilor tale.
                </p>
                <Button 
                  onClick={() => setFilters({ category: 'all', priceRange: 'all', rating: 'all', sortBy: 'rating' })}
                  className="mt-4"
                >
                  Resetează filtrele
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hotels;
