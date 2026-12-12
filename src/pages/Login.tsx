import { ArrowRight, ChartNoAxesCombined, ShieldCheck } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";

export const Login = () => {
  const { signInWithGoogle, authState } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    signInWithGoogle();
  };

  useEffect(() => {
    if (authState.user && !authState.isLoading) {
      navigate("/dashboard");
    }
  }, [authState.user, authState.isLoading, navigate]);

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ChartNoAxesCombined className="size-6" />
            </div>

            <span className="text-2xl font-bold tracking-tight">
              financy<span className="text-primary">.</span>
            </span>
          </a>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border bg-card p-8 shadow-sm sm:p-10">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Bem-vindo ao Financy
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Organize suas finanças e tenha controle total sobre seu dinheiro.
            </p>
          </div>

          {/* Google Login */}
          <Button
            isLoading={authState.isLoading}
            onClick={handleLogin}
            variant="outline"
            className="h-12 w-full gap-3 text-sm font-medium"
          >
            <svg viewBox="0 0 48 48" className="size-5" aria-hidden="true">
              <path
                fill="#FFC107"
                d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
              />
              <path
                fill="#34A853"
                d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
              />
              <path
                fill="#4285F4"
                d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"
              />
              <path
                fill="#EA4335"
                d="M24 12c3 0 5.7 1 7.8 3l5.8-5.8C34.1 5.8 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"
              />
            </svg>
            Continuar com Google
            <ArrowRight className="ml-auto size-4" />
          </Button>

          {authState.error && (
            <div className="flex flex-col gap-2 p-2 rounded my-6 text-red-800 bg-red-800/30 ring-1 ring-red-800">
              <p className="text-center text-sm">
                Erro ao tentar logar com Google
              </p>
              <span className="text-[10px] text-center">{authState.error}</span>
            </div>
          )}

          {/* Security information */}
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-4 text-primary" />
            <span>Autenticação segura com sua conta Google</span>
          </div>

          <div className="my-8 border-t" />

          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            Ao continuar, você concorda com nossos{" "}
            <a
              href="/termos"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Termos de Uso
            </a>{" "}
            e{" "}
            <a
              href="/privacidade"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Política de Privacidade
            </a>
            .
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Financy. Todos os direitos reservados.
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Login;
