import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Search, MapPin, Clock, Bus, Route, ArrowRight } from 'lucide-react';

// Mock route data
const mockRoutes = [
  {
    id: '101',
    name: 'City Center - Airport Express',
    description: 'Direct connection between city center and airport',
    distance: '25 km',
    duration: '45 mins',
    frequency: '15 mins',
    operatingHours: '5:00 AM - 11:00 PM',
    stops: [
      'City Center Bus Stand',
      'Central Railway Station',
      'Mall Junction',
      'University Gate',
      'Industrial Area',
      'Highway Junction',
      'Airport Terminal 1',
      'Airport Terminal 2'
    ],
    activeBuses: 8,
    fare: '₹35'
  },
  {
    id: '205',
    name: 'Railway Station - Hospital Circuit',
    description: 'Connects major railway station with city hospital',
    distance: '18 km',
    duration: '30 mins',
    frequency: '12 mins',
    operatingHours: '6:00 AM - 10:00 PM',
    stops: [
      'Railway Station Main Gate',
      'Market Square',
      'Government Office',
      'College Road',
      'Shopping Complex',
      'Residential Area',
      'Hospital Main Gate',
      'Medical College'
    ],
    activeBuses: 6,
    fare: '₹25'
  },
  {
    id: '308',
    name: 'University - Bus Stand Loop',
    description: 'Student special route covering educational institutions',
    distance: '12 km',
    duration: '25 mins',
    frequency: '8 mins',
    operatingHours: '7:00 AM - 9:00 PM',
    stops: [
      'University Main Gate',
      'Engineering College',
      'Student Hostel Area',
      'Library Square',
      'Canteen Junction',
      'Sports Complex',
      'Administrative Block',
      'Main Bus Stand'
    ],
    activeBuses: 10,
    fare: '₹20'
  },
  {
    id: '142',
    name: 'Industrial Area - City Center',
    description: 'Connects industrial zone with commercial district',
    distance: '22 km',
    duration: '40 mins',
    frequency: '20 mins',
    operatingHours: '5:30 AM - 10:30 PM',
    stops: [
      'Industrial Gate A',
      'Factory Complex',
      'Worker Housing',
      'Highway Cross',
      'Suburban Market',
      'Residential Colony',
      'Business District',
      'City Center'
    ],
    activeBuses: 5,
    fare: '₹30'
  }
];

const Routes = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRoutes = mockRoutes.filter(route => 
    route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.stops.some(stop => stop.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-headline-lg mb-2">Bus Routes & Timings</h1>
          <p className="text-body-lg text-muted-foreground">
            Complete route information with stops, timings, and live bus availability
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search routes, stops, or destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <Route className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">150+</div>
              <div className="text-body-sm text-muted-foreground">Total Routes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Bus className="w-8 h-8 text-success mx-auto mb-2" />
              <div className="text-2xl font-bold text-success">45</div>
              <div className="text-body-sm text-muted-foreground">Active Buses</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <MapPin className="w-8 h-8 text-secondary-foreground mx-auto mb-2" />
              <div className="text-2xl font-bold text-secondary-foreground">500+</div>
              <div className="text-body-sm text-muted-foreground">Bus Stops</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 text-warning mx-auto mb-2" />
              <div className="text-2xl font-bold text-warning">18h</div>
              <div className="text-body-sm text-muted-foreground">Daily Service</div>
            </CardContent>
          </Card>
        </div>

        {/* Routes List */}
        <div className="space-y-4">
          {filteredRoutes.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Route className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-headline-sm mb-2">No routes found</h3>
                <p className="text-body-md text-muted-foreground">
                  Try searching with a different route name or stop
                </p>
              </CardContent>
            </Card>
          ) : (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredRoutes.map((route) => (
                <AccordionItem key={route.id} value={route.id} className="border-0">
                  <Card>
                    <AccordionTrigger className="hover:no-underline p-0">
                      <CardHeader className="w-full">
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Bus className="w-6 h-6 text-primary" />
                            </div>
                            <div className="text-left">
                              <div className="flex items-center gap-2 mb-1">
                                <CardTitle className="text-headline-sm">Route {route.id}</CardTitle>
                                <Badge variant="secondary">{route.activeBuses} buses</Badge>
                              </div>
                              <h3 className="text-body-lg font-medium mb-1">{route.name}</h3>
                              <p className="text-body-sm text-muted-foreground">{route.description}</p>
                              <div className="flex items-center gap-4 mt-2 text-body-sm text-muted-foreground">
                                <span>Distance: {route.distance}</span>
                                <span>Duration: {route.duration}</span>
                                <span>Fare: {route.fare}</span>
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-muted-foreground" />
                        </div>
                      </CardHeader>
                    </AccordionTrigger>
                    <AccordionContent>
                      <CardContent className="pt-0">
                        <div className="grid md:grid-cols-2 gap-6">
                          {/* Route Details */}
                          <div>
                            <h4 className="text-headline-sm mb-3">Route Information</h4>
                            <div className="space-y-2 text-body-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Frequency:</span>
                                <span>Every {route.frequency}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Operating Hours:</span>
                                <span>{route.operatingHours}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Active Buses:</span>
                                <span className="text-success font-medium">{route.activeBuses} live</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Base Fare:</span>
                                <span className="font-medium">{route.fare}</span>
                              </div>
                            </div>

                            <div className="mt-4 flex gap-2">
                              <Button size="sm">
                                Track This Route
                              </Button>
                              <Button size="sm" variant="outline">
                                Set Alert
                              </Button>
                            </div>
                          </div>

                          {/* Stops List */}
                          <div>
                            <h4 className="text-headline-sm mb-3">Bus Stops ({route.stops.length})</h4>
                            <div className="space-y-2 max-h-64 overflow-y-auto">
                              {route.stops.map((stop, index) => (
                                <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-fast">
                                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium text-primary flex-shrink-0">
                                    {index + 1}
                                  </div>
                                  <span className="text-body-sm">{stop}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>

        {/* SMS Feature */}
        <Card className="mt-8 bg-secondary/10 border-secondary/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="text-headline-sm mb-1">SMS ETA Service</h3>
                <p className="text-body-md text-muted-foreground mb-2">
                  No internet? Get ETA via SMS! Text the bus number to get arrival times.
                </p>
                <p className="text-body-sm font-medium text-secondary-foreground">
                  Text "101" to 12345 for Route 101 ETA
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Routes;