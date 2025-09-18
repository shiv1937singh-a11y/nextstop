import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, MapPin, Clock, Navigation, Bus, Wifi, WifiOff, AlertCircle } from 'lucide-react';

// Mock data for demonstration
const mockBuses = [
  {
    id: '101',
    route: 'City Center - Airport',
    currentStop: 'Central Station',
    nextStop: 'Mall Junction',
    eta: 3,
    status: 'live',
    coordinates: { lat: 28.6139, lng: 77.2090 }
  },
  {
    id: '205',
    route: 'Railway Station - Hospital',
    currentStop: 'Market Square',
    nextStop: 'Hospital Gate',
    eta: 8,
    status: 'delayed',
    coordinates: { lat: 28.6129, lng: 77.2295 }
  },
  {
    id: '308',
    route: 'University - Bus Stand',
    currentStop: 'College Road',
    nextStop: 'Main Bus Stand',
    eta: 15,
    status: 'live',
    coordinates: { lat: 28.6169, lng: 77.2085 }
  },
  {
    id: '142',
    route: 'Industrial Area - City Center',
    currentStop: 'Unknown',
    nextStop: 'Industrial Hub',
    eta: null,
    status: 'offline',
    coordinates: null
  }
];

const TrackBus = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [activeView, setActiveView] = useState('list');

  const filteredBuses = mockBuses.filter(bus => 
    bus.id.includes(searchTerm.toLowerCase()) || 
    bus.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bus.currentStop.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string, eta: number | null) => {
    if (status === 'live') {
      return <Badge className="bus-status-live"><Wifi className="w-3 h-3" />Live</Badge>;
    } else if (status === 'delayed') {
      return <Badge className="bus-status-delayed"><AlertCircle className="w-3 h-3" />Delayed</Badge>;
    } else {
      return <Badge className="bus-status-offline"><WifiOff className="w-3 h-3" />Offline</Badge>;
    }
  };

  const getETAClass = (eta: number | null, status: string) => {
    if (!eta || status === 'offline') return 'text-muted-foreground';
    if (eta <= 5) return 'eta-urgent';
    if (eta <= 10) return 'eta-soon';
    return 'eta-normal';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-headline-lg mb-2">Track Your Bus</h1>
          <p className="text-body-lg text-muted-foreground">
            Real-time bus locations and accurate arrival times
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search bus number, route, or stop..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* View Toggle */}
        <Tabs value={activeView} onValueChange={setActiveView} className="mb-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="map">Map View</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="mt-6">
            <div className="grid gap-4">
              {filteredBuses.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Bus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-headline-sm mb-2">No buses found</h3>
                    <p className="text-body-md text-muted-foreground">
                      Try searching with a different bus number or route name
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredBuses.map((bus) => (
                  <Card 
                    key={bus.id} 
                    className={`cursor-pointer transition-all hover:shadow-elevated ${
                      selectedBus === bus.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedBus(selectedBus === bus.id ? null : bus.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Bus className={`w-6 h-6 ${bus.status === 'live' ? 'text-primary pulse-bus' : 'text-muted-foreground'}`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-headline-sm">Bus {bus.id}</h3>
                              {getStatusBadge(bus.status, bus.eta)}
                            </div>
                            <p className="text-body-sm text-muted-foreground mb-1">{bus.route}</p>
                            <div className="flex items-center gap-4 text-body-sm">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                <span>{bus.currentStop}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Navigation className="w-4 h-4 text-muted-foreground" />
                                <span>→ {bus.nextStop}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          {bus.eta ? (
                            <>
                              <div className={`text-2xl font-bold ${getETAClass(bus.eta, bus.status)}`}>
                                {bus.eta}min
                              </div>
                              <div className="text-body-sm text-muted-foreground flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                ETA
                              </div>
                            </>
                          ) : (
                            <div className="text-muted-foreground">
                              <div className="text-lg font-medium">--</div>
                              <div className="text-body-sm">No ETA</div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="map" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Live Bus Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-headline-sm mb-2">Interactive Map</h3>
                    <p className="text-body-md text-muted-foreground max-w-md">
                      Live bus tracking map will be integrated here. Click on any bus icon to see detailed information and ETA.
                    </p>
                    <Button className="mt-4" variant="outline">
                      Enable Location Access
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <div className="mt-8 p-6 bg-accent/20 rounded-lg">
          <h3 className="text-headline-sm mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="justify-start gap-2">
              <Navigation className="w-4 h-4" />
              Find Nearest Stop
            </Button>
            <Button variant="outline" className="justify-start gap-2">
              <Clock className="w-4 h-4" />
              Set ETA Alert
            </Button>
            <Button variant="outline" className="justify-start gap-2">
              <MapPin className="w-4 h-4" />
              Save Favorite Routes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackBus;