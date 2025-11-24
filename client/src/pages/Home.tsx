import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calculator, Leaf, TrendingDown } from "lucide-react";
import { Link } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Home() {
  const { user } = useAuth();

  const getInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
    }
    if (user?.email) {
      return user.email[0].toUpperCase();
    }
    return "U";
  };

  const getDisplayName = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    if (user?.firstName) {
      return user.firstName;
    }
    return user?.email || "User";
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="h-16 w-16" data-testid="avatar-user">
              <AvatarImage src={user?.profileImageUrl || ""} alt={getDisplayName()} />
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                {getInitials()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold" data-testid="text-welcome">
                Welcome back, {getDisplayName()}!
              </h1>
              <p className="text-muted-foreground">
                Ready to continue your sustainability journey?
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="hover-elevate cursor-pointer" data-testid="card-quick-calculate">
            <Link href="/calculator">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Calculator className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Carbon Footprint Calculator</CardTitle>
                    <CardDescription>
                      Calculate your household's carbon emissions
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Input your monthly electricity usage and household size to get
                  personalized insights and recommendations.
                </p>
                <Button className="w-full" data-testid="button-go-to-calculator">
                  Start Calculation
                </Button>
              </CardContent>
            </Link>
          </Card>

          <Card data-testid="card-impact-overview">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Your Impact</CardTitle>
                  <CardDescription>
                    Understanding your environmental footprint
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Every step counts towards a sustainable future. Use our tools to
                measure, track, and reduce your carbon emissions.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <TrendingDown className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">
                  Small changes lead to big impacts
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card data-testid="card-getting-started">
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
            <CardDescription>
              Quick tips for making the most of RolsaConnect
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                1
              </div>
              <div>
                <h4 className="font-medium mb-1">Calculate Your Footprint</h4>
                <p className="text-sm text-muted-foreground">
                  Use the carbon calculator to understand your current energy consumption
                  and environmental impact.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                2
              </div>
              <div>
                <h4 className="font-medium mb-1">Review Recommendations</h4>
                <p className="text-sm text-muted-foreground">
                  Get personalized suggestions for reducing your carbon emissions through
                  energy-efficient practices.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                3
              </div>
              <div>
                <h4 className="font-medium mb-1">Take Action</h4>
                <p className="text-sm text-muted-foreground">
                  Implement the recommended changes and track your progress towards a
                  more sustainable lifestyle.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
