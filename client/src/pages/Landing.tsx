import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Calculator, TrendingDown, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-full mb-4">
              <Leaf className="h-12 w-12 text-primary" />
            </div>
            
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
              Welcome to{" "}
              <span className="text-primary">RolsaConnect</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your partner in sustainable energy. Calculate your carbon footprint,
              discover energy-saving opportunities, and contribute to a greener future.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a href="/api/login">
                <Button size="lg" data-testid="button-get-started">
                  Get Started
                </Button>
              </a>
              <a href="#features">
                <Button variant="outline" size="lg" data-testid="button-learn-more">
                  Learn More
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold mb-4">
            Powerful Tools for Sustainable Living
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Simple, effective tools to help you understand and reduce your environmental impact
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card data-testid="card-feature-calculator">
            <CardContent className="pt-6 space-y-4">
              <div className="inline-flex p-3 bg-primary/10 rounded-lg">
                <Calculator className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-medium">Carbon Calculator</h3>
              <p className="text-muted-foreground">
                Calculate your household's carbon footprint based on energy consumption
                and get personalized recommendations for reduction.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-feature-insights">
            <CardContent className="pt-6 space-y-4">
              <div className="inline-flex p-3 bg-primary/10 rounded-lg">
                <TrendingDown className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-medium">Actionable Insights</h3>
              <p className="text-muted-foreground">
                Receive tailored recommendations on reducing emissions through
                energy-efficient practices and renewable energy adoption.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-feature-comparison">
            <CardContent className="pt-6 space-y-4">
              <div className="inline-flex p-3 bg-primary/10 rounded-lg">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-medium">UK Average Comparison</h3>
              <p className="text-muted-foreground">
                See how your household compares to UK averages and track your
                progress towards sustainable energy goals.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="bg-muted/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join RolsaConnect today and start your journey towards sustainable energy
          </p>
          <a href="/api/login">
            <Button size="lg" data-testid="button-join-now">
              Join Now
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
