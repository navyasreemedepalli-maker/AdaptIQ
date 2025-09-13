import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockBadges } from '@/lib/placeholder-data';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function BadgesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Achievements</CardTitle>
        <CardDescription>
          Collect badges as you learn and master new topics.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="flex flex-wrap gap-4">
            {mockBadges.map((badge) => (
              <Tooltip key={badge.id}>
                <TooltipTrigger>
                  <div className="flex flex-col items-center gap-2">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-full bg-muted`}>
                      <badge.Icon className={`h-8 w-8 ${badge.color}`} />
                    </div>
                     <span className="text-xs font-medium">{badge.name}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{badge.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
