import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Hotel, Users, Calendar, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { useBooking } from '@/contexts/BookingContext';
import { hotels } from '@/data/hotels';
import { formatPrice } from '@/lib/utils';

const Admin = () => {
  const { user } = useAuth();
  const { bookings } = useBooking();
  const [selectedTab, setSelectedTab] = useState('dashboard');

  // Verifică dacă utilizatorul este admin
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  // Statistici pentru dashboard
  const stats = {
    totalHotels: hotels.length,
    totalBookings: bookings.length,
    totalRevenue: bookings.reduce((sum, booking) => sum + booking.totalPrice, 0),
    averageRating: hotels.reduce((sum, hotel) => sum + hotel.rating, 0) / hotels.length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Panou Admin</h1>
          <p className="text-gray-600">Gestionează hotelurile și rezervările</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="hotels">Hoteluri</TabsTrigger>
            <TabsTrigger value="bookings">Rezervări</TabsTrigger>
            <TabsTrigger value="users">Utilizatori</TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Hoteluri</CardTitle>
                  <Hotel className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalHotels}</div>
                  <p className="text-xs text-muted-foreground">
                    Hoteluri active în platformă
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rezervări</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalBookings}</div>
                  <p className="text-xs text-muted-foreground">
                    Rezervări totale
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Venituri</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatPrice(stats.totalRevenue)}</div>
                  <p className="text-xs text-muted-foreground">
                    Venituri totale
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rating Mediu</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.averageRating.toFixed(1)}</div>
                  <p className="text-xs text-muted-foreground">
                    Rating mediu hoteluri
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Rezervări recente</CardTitle>
              </CardHeader>
              <CardContent>
                {bookings.length > 0 ? (
                  <div className="space-y-4">
                    {bookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">{booking.hotelName}</h4>
                          <p className="text-sm text-gray-600">
                            {booking.userName} • {booking.checkIn} - {booking.checkOut}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{formatPrice(booking.totalPrice)}</p>
                          <p className="text-sm text-green-600">{booking.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">
                    Nu există rezervări încă
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Hotels Management */}
          <TabsContent value="hotels" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Gestionare Hoteluri</h2>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Adaugă Hotel
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.map((hotel) => (
                <Card key={hotel.id}>
                  <CardContent className="p-4">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                    <h3 className="font-semibold mb-2">{hotel.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{hotel.location}</p>
                    <p className="text-lg font-bold text-primary mb-4">
                      {formatPrice(hotel.price)} / noapte
                    </p>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4 mr-1" />
                        Editează
                      </Button>
                      <Button size="sm" variant="destructive">
                        <Trash2 className="w-4 h-4 mr-1" />
                        Șterge
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Bookings Management */}
          <TabsContent value="bookings" className="space-y-6">
            <h2 className="text-2xl font-bold">Gestionare Rezervări</h2>
            
            <Card>
              <CardContent className="p-6">
                {bookings.length > 0 ? (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="border rounded-lg p-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div>
                            <h4 className="font-semibold">{booking.hotelName}</h4>
                            <p className="text-sm text-gray-600">{booking.userName}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Check-in</p>
                            <p className="font-semibold">{booking.checkIn}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Check-out</p>
                            <p className="font-semibold">{booking.checkOut}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{formatPrice(booking.totalPrice)}</p>
                            <p className="text-sm text-green-600">{booking.status}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">
                    Nu există rezervări încă
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Management */}
          <TabsContent value="users" className="space-y-6">
            <h2 className="text-2xl font-bold">Gestionare Utilizatori</h2>
            
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-500 text-center py-8">
                  Funcționalitatea de gestionare utilizatori va fi implementată în curând
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
