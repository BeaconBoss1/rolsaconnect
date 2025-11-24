import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/useAuth";
import { Moon, Sun, Leaf } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, isLoading, user } = useAuth();

  return (
    <nav className="border-b bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 cursor-pointer">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="text-xl font-semibold">RolsaConnect</span>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            {!isLoading && (
              <>
                <Link href="/">
                  <button
                    data-testid="link-home-nav"
                    className={`text-sm font-medium transition-colors hover-elevate active-elevate-2 rounded-md px-3 py-2 ${
                      location === "/"
                        ? "text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    Home
                  </button>
                </Link>

                {isAuthenticated && (
                  <Link href="/calculator">
                    <button
                      data-testid="link-calculator"
                      className={`text-sm font-medium transition-colors hover-elevate active-elevate-2 rounded-md px-3 py-2 ${
                        location === "/calculator"
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      Calculator
                    </button>
                  </Link>
                )}

                {!isAuthenticated && (
                  <a href="/api/login">
                    <Button
                      variant="ghost"
                      size="sm"
                      data-testid="button-login-nav"
                    >
                      Log In
                    </Button>
                  </a>
                )}

                {isAuthenticated && (
                  <a href="/api/logout">
                    <Button
                      variant="ghost"
                      size="sm"
                      data-testid="button-logout"
                    >
                      Log Out
                    </Button>
                  </a>
                )}
              </>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
