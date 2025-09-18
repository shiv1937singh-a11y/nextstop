import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, Smartphone, Wifi, Clock, MessageSquare, Download } from 'lucide-react';

// Mock lite data - simplified for low bandwidth
const liteRoutes = [
  { id: '101', name: 'City-Airport', eta: '3 min', status: 'Live' },
  { id: '205', name: 'Station-Hospital', eta: '8 min', status: 'Delayed' },
  { id: '308', name: 'Univ-BusStand', eta: '15 min', status: 'Live' },
  { id: '142', name: 'Industrial-City', eta: 'No ETA', status: 'Offline' },
  { id: '156', name: 'Mall-Railway', eta: '5 min', status: 'Live' },
  { id: '203', name: 'Hospital-Market', eta: '12 min', status: 'Live' },
];

const LiteMode = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBus, setSelectedBus] = useState<string | null>(null);

  const filteredRoutes = liteRoutes.filter(route =>
    route.id.includes(searchTerm) ||
    route.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live':
        return 'text-success';
      case 'Delayed':
        return 'text-warning';
      case 'Offline':
        return 'text-muted-foreground';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-8 h-8 text-secondary-foreground" />
          </div>
          <h1 className="text-headline-lg mb-2">Lite Mode</h1>
          <p className="text-body-lg text-muted-foreground">
            Optimized for 2G/3G networks and low-end devices
          </p>
        </div>

        {/* Connection Status */}
        <Card className="mb-6 bg-success/5 border-success/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Wifi className="w-5 h-5 text-success" />
              <div>
                <div className="text-body-md font-medium text-success">Low Bandwidth Mode Active</div>
                <div className="text-body-sm text-muted-foreground">Data usage optimized • Faster loading</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Bus number or route..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 text-lg"
            />
          </div>
        </div>

        {/* Bus List - Simplified */}
        <div className="space-y-2 mb-8">
          <h2 className="text-headline-sm mb-4">Live Bus Status</h2>
          
          {filteredRoutes.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">No buses found</p>
              </CardContent>
            </Card>
          ) : (
            filteredRoutes.map((route) => (
              <Card 
                key={route.id}
                className={`cursor-pointer transition-colors hover:bg-accent/50 ${
                  selectedBus === route.id ? 'bg-accent border-primary' : ''
                }`}
                onClick={() => setSelectedBus(selectedBus === route.id ? null : route.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="font-semibold text-primary text-sm">{route.id}</span>
                      </div>
                      <div>
                        <div className="font-medium text-body-md">{route.name}</div>
                        <div className={`text-body-sm ${getStatusColor(route.status)}`}>
                          {route.status}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{route.eta}</div>
                      {route.eta !== 'No ETA' && (
                        <div className="text-body-sm text-muted-foreground">ETA</div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* SMS Service */}
        <Card className="mb-6 bg-secondary/10 border-secondary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-headline-sm">
              <MessageSquare className="w-5 h-5 text-secondary-foreground" />
              SMS Service
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-body-md mb-4">
              No internet? Get bus ETAs via SMS on any phone.
            </p>
            <div className="bg-background p-4 rounded-lg border border-border">
              <div className="text-body-sm font-mono">
                Text: <span className="font-bold">[BUS_NUMBER]</span><br />
                To: <span className="font-bold">12345</span><br />
                Example: <span className="font-bold">101</span>
              </div>
            </div>
            <p className="text-body-sm text-muted-foreground mt-2">
              Standard SMS charges apply. Response within 30 seconds.
            </p>
          </CardContent>
        </Card>

        {/* Offline Features */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-headline-sm">
              <Download className="w-5 h-5" />
              Offline Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
                <div>
                  <div className="font-medium">Route Timetables</div>
                  <div className="text-body-sm text-muted-foreground">Cached for offline viewing</div>
                </div>
                <Badge variant="secondary">Saved</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
                <div>
                  <div className="font-medium">Bus Stop Locations</div>
                  <div className="text-body-sm text-muted-foreground">GPS coordinates available</div>
                </div>
                <Badge variant="secondary">Ready</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
                <div>
                  <div className="font-medium">Emergency Contacts</div>
                  <div className="text-body-sm text-muted-foreground">Transport authority numbers</div>
                </div>
                <Badge variant="secondary">Saved</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="text-headline-sm">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-3">
            <Button variant="outline" className="justify-start h-12">
              <Clock className="w-4 h-4 mr-2" />
              View All Timetables
            </Button>
            <Button variant="outline" className="justify-start h-12">
              <MessageSquare className="w-4 h-4 mr-2" />
              SMS Help Guide
            </Button>
            <Button variant="outline" className="justify-start h-12">
              <Download className="w-4 h-4 mr-2" />
              Download Full App
            </Button>
          </div>
        </div>

        {/* Data Usage Info */}
        <Card className="mt-8 bg-muted/30">
          <CardContent className="p-4 text-center">
            <div className="text-body-sm text-muted-foreground">
              <strong>Data saved:</strong> This page uses ~10KB vs 2MB in full mode<br />
              <strong>Works on:</strong> 2G, 3G, and slow connections
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LiteMode;