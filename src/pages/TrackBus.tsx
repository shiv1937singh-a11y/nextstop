import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, MapPin, Clock, Navigation, Bus, Wifi, WifiOff, AlertCircle, Heart, Bell } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import InteractiveMap from '@/components/InteractiveMap';

// Dynamic data generation
const busRoutes = [
  'City Center - Airport', 'Railway Station - Hospital', 'University - Bus Stand',
  'Industrial Area - City Center', 'Mall Junction - Hospital', 'College Road - Market',
  'Bus Stand - Railway Station', 'Airport - University', 'Hospital - Industrial Area',
  'Market Square - City Center', 'Central Station - Mall', 'Industrial Hub - Airport'
];

const busStops = [
  'Central Station', 'Mall Junction', 'Market Square', 'Hospital Gate', 'College Road',
  'Main Bus Stand', 'Industrial Hub', 'Airport Terminal', 'University Gate', 'City Center',
  'Railway Platform', 'Shopping Complex', 'Medical College', 'Tech Park', 'Bus Depot'
];

const generateRandomBuses = () => {
  const busCount = Math.floor(Math.random() * 3) + 4; // 4-6 buses
  const buses = [];
  const usedBusNumbers = new Set(); // Prevent duplicate bus IDs
  
  for (let i = 0; i < busCount; i++) {
    let busNumber;
    do {
      busNumber = Math.floor(Math.random() * 900) + 100;
    } while (usedBusNumbers.has(busNumber));
    usedBusNumbers.add(busNumber);
    
    const route = busRoutes[Math.floor(Math.random() * busRoutes.length)];
    const currentStop = busStops[Math.floor(Math.random() * busStops.length)];
    const nextStop = busStops[Math.floor(Math.random() * busStops.length)];
    const statusOptions = ['live', 'delayed', 'offline'];
    const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
    
    let eta = null;
    let coordinates = null;
    
    if (status !== 'offline') {
      eta = Math.floor(Math.random() * 25) + 1; // 1-25 minutes
      coordinates = {
        lat: 28.6139 + (Math.random() - 0.5) * 0.01,
        lng: 77.2090 + (Math.random() - 0.5) * 0.01
      };
    }
    
    buses.push({
      id: busNumber.toString(),
      route,
      currentStop: status === 'offline' ? 'Unknown' : currentStop,
      nextStop,
      eta,
      status,
      coordinates
    });
  }
  
  return buses;
};

const TrackBus = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [activeView, setActiveView] = useState('list');
  const [buses, setBuses] = useState(generateRandomBuses());
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [refreshCount, setRefreshCount] = useState(0);
  const [favoriteRoutes, setFavoriteRoutes] = useState<Set<string>>(new Set());
  const [alertsEnabled, setAlertsEnabled] = useState(false);

  // Live tracking - update buses every 10 seconds
  useEffect(() => {
    if (!isLiveMode) return;
    
    const interval = setInterval(() => {
      setBuses(currentBuses => 
        currentBuses.map(bus => {
          if (bus.status === 'offline') return bus;
          
          // Simulate real-time updates
          const newEta = bus.eta ? Math.max(1, bus.eta - 1) : null;
          const newCoordinates = bus.coordinates ? {
            lat: bus.coordinates.lat + (Math.random() - 0.5) * 0.0005,
            lng: bus.coordinates.lng + (Math.random() - 0.5) * 0.0005
          } : null;
          
          return {
            ...bus,
            eta: newEta,
            coordinates: newCoordinates
          };
        })
      );
      setRefreshCount(prev => prev + 1);
    }, 10000);

    return () => clearInterval(interval);
  }, [isLiveMode]);

  // Generate new bus data on component mount
  useEffect(() => {
    setBuses(generateRandomBuses());
  }, []);

  const handleFindNearestStop = () => {
    toast({
      title: "Finding Nearest Stop",
      description: "Using your location to find the closest bus stop...",
    });
    // Simulate finding nearest stop
    setTimeout(() => {
      toast({
        title: "Nearest Stop Found!",
        description: "Central Station - 200m away",
      });
    }, 2000);
  };

  const handleSetETAAlert = () => {
    setAlertsEnabled(!alertsEnabled);
    toast({
      title: alertsEnabled ? "ETA Alerts Disabled" : "ETA Alerts Enabled",
      description: alertsEnabled 
        ? "You will no longer receive arrival notifications" 
        : "You'll be notified when your bus is 5 minutes away",
    });
  };

  const handleToggleFavorite = (route: string) => {
    const newFavorites = new Set(favoriteRoutes);
    if (newFavorites.has(route)) {
      newFavorites.delete(route);
      toast({
        title: "Removed from Favorites",
        description: `${route} removed from your favorite routes`,
      });
    } else {
      newFavorites.add(route);
      toast({
        title: "Added to Favorites",
        description: `${route} added to your favorite routes`,
      });
    }
    setFavoriteRoutes(newFavorites);
  };

  const handleRefreshData = () => {
    setBuses(generateRandomBuses());
    setRefreshCount(prev => prev + 1);
    toast({
      title: "Data Refreshed",
      description: "Bus tracking data has been updated",
    });
  };

  const filteredBuses = buses.filter(bus => 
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
        {/* Header with Controls */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-headline-lg mb-2">Track Your Bus</h1>
              <p className="text-body-lg text-muted-foreground">
                Real-time bus locations and accurate arrival times
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                onClick={handleRefreshData}
                variant="outline" 
                size="sm"
                className="animate-fade-in hover-scale"
              >
                <Navigation className={`w-4 h-4 mr-2 ${refreshCount % 2 === 0 ? '' : 'animate-spin'}`} />
                Refresh
              </Button>
              <Button 
                onClick={() => setIsLiveMode(!isLiveMode)}
                variant={isLiveMode ? "default" : "outline"}
                size="sm"
                className="animate-fade-in"
              >
                <Wifi className="w-4 h-4 mr-2" />
                {isLiveMode ? 'Live' : 'Paused'}
              </Button>
            </div>
          </div>
          {isLiveMode && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground animate-fade-in">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Live tracking active • Updates every 10 seconds
            </div>
          )}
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
                  <Badge variant="secondary" className="ml-auto">
                    {buses.filter(bus => bus.status === 'live').length} Active
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <InteractiveMap buses={buses} />
                <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                  <span>Real-time GPS tracking • Click buses for details</span>
                  <Button variant="ghost" size="sm">
                    <Navigation className="w-4 h-4 mr-2" />
                    Center on Location
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <div className="mt-8 p-6 bg-accent/20 rounded-lg animate-fade-in">
          <h3 className="text-headline-sm mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="justify-start gap-2 hover-scale"
              onClick={handleFindNearestStop}
            >
              <Navigation className="w-4 h-4" />
              Find Nearest Stop
            </Button>
            <Button 
              variant={alertsEnabled ? "default" : "outline"}
              className="justify-start gap-2 hover-scale"
              onClick={handleSetETAAlert}
            >
              <Bell className={`w-4 h-4 ${alertsEnabled ? 'animate-pulse' : ''}`} />
              {alertsEnabled ? 'Alerts On' : 'Set ETA Alert'}
            </Button>
            <Button 
              variant="outline" 
              className="justify-start gap-2 hover-scale"
              onClick={() => {
                const randomRoute = busRoutes[Math.floor(Math.random() * busRoutes.length)];
                handleToggleFavorite(randomRoute);
              }}
            >
              <Heart className={`w-4 h-4 ${favoriteRoutes.size > 0 ? 'text-red-500' : ''}`} />
              Save Favorite Routes
            </Button>
          </div>
          {favoriteRoutes.size > 0 && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">Favorite Routes:</p>
              <div className="flex flex-wrap gap-2">
                {Array.from(favoriteRoutes).map(route => (
                  <Badge 
                    key={route} 
                    variant="secondary" 
                    className="cursor-pointer hover-scale"
                    onClick={() => handleToggleFavorite(route)}
                  >
                    {route} ×
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackBus;