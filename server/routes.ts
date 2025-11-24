import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup Replit Auth
  await setupAuth(app);

  // Auth routes - public endpoint for checking authentication status
  app.get("/api/auth/user", async (req: any, res) => {
    try {
      if (!req.isAuthenticated() || !req.user?.claims?.sub) {
        return res.json({ user: null });
      }
      
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.json({ user: null });
      }
      
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Carbon footprint calculator routes
  app.post("/api/calculator/calculate", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Parse and validate input
      const monthlyElectricity = parseFloat(req.body.monthlyElectricity);
      const numberOfResidents = parseInt(req.body.numberOfResidents);

      if (isNaN(monthlyElectricity) || monthlyElectricity <= 0) {
        return res.status(400).json({ message: "Invalid monthly electricity value" });
      }

      if (isNaN(numberOfResidents) || numberOfResidents <= 0) {
        return res.status(400).json({ message: "Invalid number of residents" });
      }

      // Calculate annual energy use
      const annualEnergyUse = Math.round(monthlyElectricity * 12);

      // Calculate annual CO2 emissions
      // UK grid carbon intensity factor: ~0.233 kg CO2 per kWh
      const carbonIntensityFactor = 0.233;
      const annualCO2Calculated = annualEnergyUse * carbonIntensityFactor;

      // UK average household CO2 emissions: ~2,700 kg per year
      const ukAverageCO2 = 2700;

      // Generate recommendation based on comparison
      let recommendation = "";
      if (annualCO2Calculated < ukAverageCO2 * 0.8) {
        recommendation =
          "Excellent! Your household is well below the UK average. Continue your sustainable practices and consider sharing your energy-saving tips with others. You could further reduce emissions by switching to 100% renewable energy providers.";
      } else if (annualCO2Calculated < ukAverageCO2) {
        recommendation =
          "Good work! Your household is below the UK average. To reduce emissions further, consider switching to LED lighting throughout your home, upgrading to energy-efficient appliances, and exploring solar panel installation options.";
      } else if (annualCO2Calculated < ukAverageCO2 * 1.2) {
        recommendation =
          "Your household is around the UK average. You can reduce emissions by using LED bulbs, turning off appliances when not in use, improving home insulation, and considering solar panels or switching to a green energy tariff.";
      } else {
        recommendation =
          "Your household emissions are above the UK average. Significant savings are possible! Start by switching all lighting to LEDs, upgrading old appliances to A-rated models, improving home insulation, installing a smart thermostat, and strongly consider solar panel installation or switching to a 100% renewable energy provider.";
      }

      // Save the calculation result with proper numeric values
      const result = await storage.createCarbonFootprintResult({
        userId,
        monthlyElectricity,
        numberOfResidents,
        annualCO2: annualCO2Calculated.toFixed(2),
        annualEnergyUse,
        recommendation,
      });

      // Return the result with comparison data
      res.json({
        annualCO2: parseFloat(result.annualCO2),
        annualEnergyUse: result.annualEnergyUse,
        recommendation: result.recommendation,
        comparison: {
          userCO2: parseFloat(result.annualCO2),
          ukAverage: ukAverageCO2,
        },
      });
    } catch (error) {
      console.error("Error calculating carbon footprint:", error);
      res.status(500).json({ message: "Failed to calculate carbon footprint" });
    }
  });

  // Get user's calculation history
  app.get("/api/calculator/history", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const results = await storage.getUserCarbonFootprintResults(userId);
      res.json(results);
    } catch (error) {
      console.error("Error fetching calculation history:", error);
      res.status(500).json({ message: "Failed to fetch calculation history" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
