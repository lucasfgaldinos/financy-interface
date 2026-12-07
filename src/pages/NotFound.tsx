import { ArrowLeft, SearchX } from "lucide-react";
import { Link } from "react-router";

export function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl border bg-muted/50">
          <SearchX className="size-8 text-muted-foreground" />
        </div>

        <span className="text-sm font-semibold tracking-widest text-primary">
          ERRO 404
        </span>

        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Página não encontrada
        </h1>

        <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
          A página que você está procurando não existe ou foi movida. Verifique
          o endereço ou retorne à página inicial.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            <ArrowLeft className="size-4" />
            Voltar ao início
          </Link>
        </div>

        <div className="mt-12 border-t pt-6">
          <p className="text-xs text-muted-foreground">
            Se você acredita que isso é um erro, entre em contato com o suporte.
          </p>
        </div>
      </div>
    </main>
  );
}
