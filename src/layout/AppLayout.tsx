import {
  ArrowLeftRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/Avatar";
import { Button } from "../components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/DropdownMenu";
import { Separator } from "../components/ui/Separator";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/Sheet";
import { useAuth } from "../context/AuthContext";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Transações",
    href: "/transactions",
    icon: ArrowLeftRight,
  },
];

const user = {
  name: "Lucas Galdino",
  email: "lucas@email.com",
  avatar: "",
};

const SidebarContent = ({ onNavigate }: { onNavigate?: () => void }) => {
  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 px-6">
        <a href="/" className="flex items-center gap-2.5">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Wallet className="size-6" />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            financy<span className="text-primary">.</span>
          </span>
        </a>
      </div>

      <Separator />

      {/* Navigation */}
      <div className="flex-1 px-3 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Menu principal
        </p>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === "/dashboard"}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-zinc-200"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`
                }
              >
                <Icon className="size-4.5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export const AppLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { signOut } = useAuth();

  const currentPage =
    [...navItems]
      .sort((a, b) => b.href.length - a.href.length)
      .find(
        (item) =>
          location.pathname === item.href ||
          location.pathname.startsWith(`${item.href}/`),
      )?.label ?? "Financy";

  const handleSignOut = async () => {
    signOut();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r bg-background lg:block">
          <SidebarContent />
        </aside>

        {/* Main Content */}
        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          {/* Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/80 sm:px-6">
            <div className="flex items-center gap-3">
              {/* Mobile Menu */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      className="lg:hidden"
                      aria-label="Abrir menu"
                    >
                      <Menu className="size-5" />
                    </Button>
                  }
                />

                <SheetContent side="left" className="w-72 p-0">
                  <SidebarContent onNavigate={() => setMobileMenuOpen(false)} />
                </SheetContent>
              </Sheet>

              <div>
                <h1 className="text-base font-semibold">{currentPage}</h1>
                <p className="hidden text-xs text-muted-foreground sm:block">
                  Gerencie suas finanças com inteligência.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 px-2"
                    >
                      <Avatar className="size-8">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback className="bg-emerald-100 text-emerald-700">
                          LG
                        </AvatarFallback>
                      </Avatar>

                      <span className="hidden text-sm font-medium sm:block">
                        {user.name}
                      </span>

                      <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
                    </Button>
                  }
                />

                <DropdownMenuContent align="end" className="w-60">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold">
                          {user.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {user.email}
                        </span>
                      </div>
                    </DropdownMenuLabel>

                    <DropdownMenuItem onClick={() => navigate("/settings")}>
                      <Settings className="mr-2 size-4" />
                      Configurações
                    </DropdownMenuItem>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 size-4" />
                    Sair da conta
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-7xl">
              <Outlet />
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t bg-background px-6 py-4">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
              <p>© {new Date().getFullYear()} Financy.</p>
              <p>Suas finanças, sob seu controle.</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};
