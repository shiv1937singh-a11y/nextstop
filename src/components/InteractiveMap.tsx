import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bus, MapPin, Navigation, Wifi, WifiOff, AlertCircle, ZoomIn, ZoomOut } from 'lucide-react';

interface BusData {
  id: string;
  route: string;
  currentStop: string;
  nextStop: string;
  eta: number | null;
  status: string;
  coordinates: { lat: number; lng: number } | null;
}

interface InteractiveMapProps {
  buses: BusData[];
}

const InteractiveMap = ({ buses }: InteractiveMapProps) => {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(13);
  const [mapCenter, setMapCenter] = useState({ lat: 28.6139, lng: 77.2090 });
  const [animatingBuses, setAnimatingBuses] = useState<Set<string>>(new Set());

  // Simulate bus movement animation
  useEffect(() => {
    const interval = setInterval(() => {
      const liveBuses = buses.filter(bus => bus.status === 'live');
      if (liveBuses.length > 0) {
        const randomBus = liveBuses[Math.floor(Math.random() * liveBuses.length)];
        setAnimatingBuses(prev => new Set([...prev, randomBus.id]));
        
        setTimeout(() => {
          setAnimatingBuses(prev => {
            const newSet = new Set(prev);
            newSet.delete(randomBus.id);
            return newSet;
          });
        }, 2000);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [buses]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'text-green-500';
      case 'delayed': return 'text-yellow-500';
      default: return 'text-gray-400';
    }
  };

  const getStatusBadge = (status: string) => {
    if (status === 'live') {
      return <Badge className="bus-status-live text-xs"><Wifi className="w-3 h-3" />Live</Badge>;
    } else if (status === 'delayed') {
      return <Badge className="bus-status-delayed text-xs"><AlertCircle className="w-3 h-3" />Delayed</Badge>;
    } else {
      return <Badge className="bus-status-offline text-xs"><WifiOff className="w-3 h-3" />Offline</Badge>;
    }
  };

  const activeBuses = buses.filter(bus => bus.coordinates && bus.status !== 'offline');

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-900 rounded-lg overflow-hidden border-2">
      {/* Map Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
        <Button 
          size="sm" 
          variant="secondary"
          onClick={() => setZoomLevel(prev => Math.min(18, prev + 1))}
          className="w-8 h-8 p-0"
        >
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button 
          size="sm" 
          variant="secondary"
          onClick={() => setZoomLevel(prev => Math.max(10, prev - 1))}
          className="w-8 h-8 p-0"
        >
          <ZoomOut className="w-4 h-4" />
        </Button>
      </div>

      {/* Streets/Routes */}
      <div className="absolute inset-0">
        <svg width="100%" height="100%" className="absolute inset-0">
          <line x1="10%" y1="20%" x2="90%" y2="20%" stroke="currentColor" strokeWidth="3" className="text-gray-300 opacity-60" />
          <line x1="10%" y1="40%" x2="90%" y2="40%" stroke="currentColor" strokeWidth="3" className="text-gray-300 opacity-60" />
          <line x1="10%" y1="60%" x2="90%" y2="60%" stroke="currentColor" strokeWidth="3" className="text-gray-300 opacity-60" />
          <line x1="10%" y1="80%" x2="90%" y2="80%" stroke="currentColor" strokeWidth="3" className="text-gray-300 opacity-60" />
          <line x1="20%" y1="10%" x2="20%" y2="90%" stroke="currentColor" strokeWidth="3" className="text-gray-300 opacity-60" />
          <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="currentColor" strokeWidth="3" className="text-gray-300 opacity-60" />
          <line x1="80%" y1="10%" x2="80%" y2="90%" stroke="currentColor" strokeWidth="3" className="text-gray-300 opacity-60" />
        </svg>
      </div>

      {/* Bus Stops */}
      <div className="absolute inset-0">
        {[
          { name: 'Central Station', x: '20%', y: '20%' },
          { name: 'Mall Junction', x: '50%', y: '40%' },
          { name: 'Hospital Gate', x: '80%', y: '60%' },
          { name: 'University', x: '20%', y: '80%' },
          { name: 'Airport', x: '80%', y: '20%' },
        ].map((stop, index) => (
          <div
            key={index}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: stop.x, top: stop.y }}
          >
            <div className="w-3 h-3 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              {stop.name}
            </div>
          </div>
        ))}
      </div>

      {/* Bus Icons */}
      <div className="absolute inset-0">
        {activeBuses.map((bus, index) => {
          const x = 15 + (index * 15) + (Math.sin(Date.now() / 2000 + index) * 5);
          const y = 25 + (index * 12) + (Math.cos(Date.now() / 1500 + index) * 3);
          const isAnimating = animatingBuses.has(bus.id);
          
          return (
            <div
              key={bus.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 ${
                isAnimating ? 'animate-pulse scale-110' : 'hover:scale-125'
              } ${selectedBus === bus.id ? 'z-30' : 'z-10'}`}
              style={{ 
                left: `${x}%`, 
                top: `${y}%`,
                transition: 'all 2s ease-in-out'
              }}
              onClick={() => setSelectedBus(selectedBus === bus.id ? null : bus.id)}
            >
              <div className={`relative ${selectedBus === bus.id ? 'animate-bounce' : ''}`}>
                <Bus className={`w-6 h-6 ${getStatusColor(bus.status)} drop-shadow-lg`} />
                <div className="absolute -top-1 -right-1 text-xs font-bold text-white bg-blue-600 rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                  {bus.id.slice(-2)}
                </div>
                
                {/* Moving indicator for live buses */}
                {bus.status === 'live' && (
                  <div className="absolute -top-2 -right-2 w-3 h-3">
                    <div className="w-full h-full bg-green-500 rounded-full animate-ping opacity-75"></div>
                    <div className="absolute inset-0 w-full h-full bg-green-500 rounded-full opacity-100"></div>
                  </div>
                )}
              </div>

              {/* Bus Info Popup */}
              {selectedBus === bus.id && (
                <Card className="absolute top-8 left-1/2 transform -translate-x-1/2 w-64 z-40 animate-scale-in shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Bus {bus.id}</h3>
                      {getStatusBadge(bus.status)}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{bus.route}</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span>At: {bus.currentStop}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Navigation className="w-3 h-3 text-muted-foreground" />
                        <span>Next: {bus.nextStop}</span>
                      </div>
                      {bus.eta && (
                        <div className="flex items-center gap-2 font-medium text-primary">
                          <span>ETA: {bus.eta} min</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          );
        })}
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-800/90 rounded-lg p-3 text-xs space-y-1">
        <div className="font-semibold mb-2">Legend</div>
        <div className="flex items-center gap-2">
          <Bus className="w-4 h-4 text-green-500" />
          <span>Live Bus</span>
        </div>
        <div className="flex items-center gap-2">
          <Bus className="w-4 h-4 text-yellow-500" />
          <span>Delayed Bus</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
          <span>Bus Stop</span>
        </div>
      </div>

      {/* Click instruction */}
      {!selectedBus && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
          <div className="bg-white/90 dark:bg-slate-800/90 rounded-lg p-4 animate-fade-in">
            <Bus className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-sm font-medium">Click on any bus icon</p>
            <p className="text-xs text-muted-foreground">to see live tracking info</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveMap;