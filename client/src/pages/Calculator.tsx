import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator as CalcIcon, Leaf, Lightbulb, Sun } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface CalculationResult {
  annualCO2: number;
  annualEnergyUse: number;
  recommendation: string;
  comparison: {
    userCO2: number;
    ukAverage: number;
  };
}

export default function Calculator() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [monthlyElectricity, setMonthlyElectricity] = useState("");
  const [numberOfResidents, setNumberOfResidents] = useState("");
  const [result, setResult] = useState<CalculationResult | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

  const calculateMutation = useMutation({
    mutationFn: async (data: { monthlyElectricity: number; numberOfResidents: number }) => {
      const response = await apiRequest("POST", "/api/calculator/calculate", data);
      return await response.json();
    },
    onSuccess: (data: CalculationResult) => {
      setResult(data);
      toast({
        title: "Calculation Complete",
        description: "Your carbon footprint has been calculated successfully.",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Calculation Failed",
        description: error.message || "Failed to calculate carbon footprint.",
        variant: "destructive",
      });
    },
  });

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    
    const electricity = parseFloat(monthlyElectricity);
    const residents = parseInt(numberOfResidents);

    if (!electricity || electricity <= 0) {
      toast({
        title: "Invalid Input",
        description: "Please enter a valid monthly electricity usage.",
        variant: "destructive",
      });
      return;
    }

    if (!residents || residents <= 0) {
      toast({
        title: "Invalid Input",
        description: "Please enter a valid number of residents.",
        variant: "destructive",
      });
      return;
    }

    calculateMutation.mutate({
      monthlyElectricity: electricity,
      numberOfResidents: residents,
    });
  };

  const chartData = result && result.comparison
    ? [
        {
          name: "Your Home",
          co2: result.comparison.userCO2,
        },
        {
          name: "UK Average",
          co2: result.comparison.ukAverage,
        },
      ]
    : [];

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <CalcIcon className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Carbon Footprint Calculator</h1>
          <p className="text-muted-foreground">
            Calculate your household's environmental impact
          </p>
        </div>

        <Card className="mb-8" data-testid="card-calculator-form">
          <CardHeader>
            <CardTitle>General Household Energy Use</CardTitle>
            <CardDescription>
              Enter your monthly electricity consumption and household size
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCalculate} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="electricity">Monthly Electricity (kWh)</Label>
                <Input
                  id="electricity"
                  type="number"
                  placeholder="e.g., 350"
                  value={monthlyElectricity}
                  onChange={(e) => setMonthlyElectricity(e.target.value)}
                  min="0"
                  step="0.1"
                  data-testid="input-monthly-electricity"
                />
                <p className="text-xs text-muted-foreground">
                  Check your electricity bill for this information
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="residents">Number of Residents</Label>
                <Input
                  id="residents"
                  type="number"
                  placeholder="e.g., 2"
                  value={numberOfResidents}
                  onChange={(e) => setNumberOfResidents(e.target.value)}
                  min="1"
                  step="1"
                  data-testid="input-number-residents"
                />
                <p className="text-xs text-muted-foreground">
                  Total number of people living in your household
                </p>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={calculateMutation.isPending}
                data-testid="button-calculate"
              >
                {calculateMutation.isPending ? (
                  <>
                    <div className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent mr-2"></div>
                    Calculating...
                  </>
                ) : (
                  "Calculate Carbon Footprint"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {result && result.annualCO2 !== undefined && result.annualEnergyUse !== undefined && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <Card data-testid="card-results">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="h-5 w-5 text-primary" />
                  Your Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="p-6 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      Total Annual CO₂
                    </p>
                    <p className="text-3xl font-bold" data-testid="text-annual-co2">
                      {result.annualCO2?.toLocaleString() || '0'} kg
                    </p>
                  </div>

                  <div className="p-6 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      Annual Energy Use
                    </p>
                    <p className="text-3xl font-bold" data-testid="text-annual-energy">
                      {result.annualEnergyUse?.toLocaleString() || '0'} kWh
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium mb-2">Recommendations</h4>
                      <p className="text-sm text-muted-foreground" data-testid="text-recommendation">
                        {result.recommendation || 'No recommendation available'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-comparison">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sun className="h-5 w-5 text-primary" />
                  Comparison with UK Average
                </CardTitle>
                <CardDescription>
                  See how your household compares to the national average
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                      <XAxis
                        dataKey="name"
                        className="text-xs"
                        tick={{ fill: "hsl(var(--muted-foreground))" }}
                      />
                      <YAxis
                        className="text-xs"
                        tick={{ fill: "hsl(var(--muted-foreground))" }}
                        label={{
                          value: "Annual CO₂ (kg)",
                          angle: -90,
                          position: "insideLeft",
                          style: { fill: "hsl(var(--muted-foreground))" },
                        }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "6px",
                        }}
                        formatter={(value: number) => [`${value.toLocaleString()} kg`, "CO₂"]}
                      />
                      <Legend />
                      <Bar
                        dataKey="co2"
                        fill="hsl(var(--primary))"
                        name="Annual CO₂ (kg)"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
