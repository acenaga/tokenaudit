import { CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { pendingRequests } from '@/lib/data';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export default function AlertsView() {
  if (pendingRequests.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground">No pending requests</h3>
          <p className="text-muted-foreground mt-1">All requests have been processed.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {pendingRequests.map((request) => (
        <Card key={request.id}>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10 bg-blue-100 text-blue-600">
                    <AvatarFallback className="bg-transparent font-medium text-sm">
                      {request.consultant.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-foreground">{request.consultant}</h4>
                    <p className="text-sm text-muted-foreground">{request.country} • {request.date}</p>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-muted rounded-lg space-y-2">
                  <p className="text-sm text-foreground">
                    <span className="font-medium text-muted-foreground">Tokens requested:</span> {(request.requested / 1000).toFixed(0)}K tokens
                  </p>
                  <p className="text-sm text-foreground">
                    <span className="font-medium text-muted-foreground">Justification:</span> {request.reason}
                  </p>
                </div>
              </div>
              <div className="flex space-x-2 ml-auto sm:ml-4">
                <Button className="bg-emerald-500 hover:bg-emerald-600">
                  Approve
                </Button>
                <Button variant="outline">
                  Reject
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
