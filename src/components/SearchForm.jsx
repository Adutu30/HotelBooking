import React, { useState } from 'react';
import { Search, Calendar, Users, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { destinations } from '@/data/hotels';
import { useBooking } from '@/contexts/BookingContext';
import { useNavigate } from 'react-router-dom';

const SearchForm = ({ className = '' }) => {
  const { searchParams, updateSearchParams } = useBooking();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    destination: searchParams.destination || '',
    checkIn: searchParams.checkIn || '',
    checkOut: searchParams.checkOut || '',
    guests: searchParams.guests || 2
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSearchParams(formData);
    navigate('/hotels');
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Destinația */}
        <div className="space-y-2">
          <Label htmlFor="destination" className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span>Destinația</span>
          </Label>
          <Select value={formData.destination} onValueChange={(value) => handleInputChange('destination', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Alege destinația" />
            </SelectTrigger>
            <SelectContent>
              {destinations.map((destination) => (
                <SelectItem key={destination} value={destination}>
                  {destination}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Check-in */}
        <div className="space-y-2">
          <Label htmlFor="checkin" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Check-in</span>
          </Label>
          <Input
            id="checkin"
            type="date"
            value={formData.checkIn}
            onChange={(e) => handleInputChange('checkIn', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        {/* Check-out */}
        <div className="space-y-2">
          <Label htmlFor="checkout" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Check-out</span>
          </Label>
          <Input
            id="checkout"
            type="date"
            value={formData.checkOut}
            onChange={(e) => handleInputChange('checkOut', e.target.value)}
            min={formData.checkIn || new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        {/* Oaspeți */}
        <div className="space-y-2">
          <Label htmlFor="guests" className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>Oaspeți</span>
          </Label>
          <Select value={formData.guests.toString()} onValueChange={(value) => handleInputChange('guests', parseInt(value))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? 'oaspete' : 'oaspeți'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-6">
        <Button type="submit" className="w-full md:w-auto">
          <Search className="w-4 h-4 mr-2" />
          Caută hoteluri
        </Button>
      </div>
    </form>
  );
};

export default SearchForm;
