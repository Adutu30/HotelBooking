import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useBooking } from '@/contexts/BookingContext';
import { formatPrice, formatDate } from '@/lib/utils';
import { Calendar, Users, CreditCard } from 'lucide-react';

const BookingModal = ({ isOpen, onClose, hotel }) => {
  const { user } = useAuth();
  const { addBooking, searchParams } = useBooking();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [bookingData, setBookingData] = useState({
    checkIn: searchParams.checkIn || '',
    checkOut: searchParams.checkOut || '',
    guests: searchParams.guests || 2,
    specialRequests: ''
  });

  const calculateNights = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) return 0;
    const checkIn = new Date(bookingData.checkIn);
    const checkOut = new Date(bookingData.checkOut);
    const diffTime = Math.abs(checkOut - checkIn);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    return nights * hotel.price;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    setIsProcessing(true);
    
    // Simulare procesare rezervare
    await new Promise(resolve => setTimeout(resolve, 2000));

    const booking = {
      hotelId: hotel.id,
      hotelName: hotel.name,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      ...bookingData,
      nights: calculateNights(),
      totalPrice: calculateTotal(),
      currency: 'RON'
    };

    addBooking(booking);
    setIsProcessing(false);
    onClose();
    
    // Aici ar trebui să redirectionezi către o pagină de confirmare
    alert('Rezervarea a fost confirmată cu succes!');
  };

  if (!hotel) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Rezervă la {hotel.name}</DialogTitle>
        </DialogHeader>

        {!user ? (
          <div className="text-center py-6">
            <p className="text-gray-600 mb-4">
              Trebuie să te conectezi pentru a face o rezervare.
            </p>
            <Button onClick={onClose}>
              Conectează-te
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Detalii hotel */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold">{hotel.name}</h4>
              <p className="text-sm text-gray-600">{hotel.location}</p>
              <p className="text-lg font-bold text-primary mt-2">
                {formatPrice(hotel.price)} / noapte
              </p>
            </div>

            {/* Date rezervare */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="checkin" className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Check-in</span>
                </Label>
                <Input
                  id="checkin"
                  type="date"
                  value={bookingData.checkIn}
                  onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="checkout" className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Check-out</span>
                </Label>
                <Input
                  id="checkout"
                  type="date"
                  value={bookingData.checkOut}
                  onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                  min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="guests" className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Numărul de oaspeți</span>
              </Label>
              <Input
                id="guests"
                type="number"
                min="1"
                max="6"
                value={bookingData.guests}
                onChange={(e) => setBookingData({ ...bookingData, guests: parseInt(e.target.value) })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requests">Cerințe speciale (opțional)</Label>
              <textarea
                id="requests"
                className="w-full p-2 border border-gray-300 rounded-md"
                rows="3"
                value={bookingData.specialRequests}
                onChange={(e) => setBookingData({ ...bookingData, specialRequests: e.target.value })}
                placeholder="Ex: pat suplimentar, vedere la mare, etc."
              />
            </div>

            {/* Sumar rezervare */}
            {calculateNights() > 0 && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Sumar rezervare</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>{calculateNights()} nopți</span>
                    <span>{formatPrice(hotel.price)} × {calculateNights()}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>{formatPrice(calculateTotal())}</span>
                  </div>
                </div>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full" 
              disabled={isProcessing || calculateNights() === 0}
            >
              <CreditCard className="w-4 h-4 mr-2" />
              {isProcessing ? 'Se procesează...' : 'Confirmă rezervarea'}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
