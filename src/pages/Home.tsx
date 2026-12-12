import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  CircleDollarSign,
  CreditCard,
  LockKeyhole,
  PieChart,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import { Link } from "react-router";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";

const features = [
  {
    icon: Wallet,
    title: "Controle financeiro",
    description:
      "Organize suas receitas e despesas em um só lugar e tenha controle total sobre seu dinheiro.",
  },
  {
    icon: BarChart3,
    title: "Relatórios inteligentes",
    description:
      "Visualize gráficos e relatórios que ajudam você a entender seus hábitos financeiros.",
  },
  {
    icon: PieChart,
    title: "Categorias personalizadas",
    description:
      "Organize suas movimentações por categorias e descubra para onde seu dinheiro está indo.",
  },
  {
    icon: CreditCard,
    title: "Gestão de transações",
    description:
      "Registre suas movimentações e acompanhe seu histórico financeiro de maneira simples.",
  },
  {
    icon: TrendingUp,
    title: "Acompanhamento mensal",
    description:
      "Compare seus resultados e acompanhe a evolução da sua vida financeira ao longo do tempo.",
  },
  {
    icon: ShieldCheck,
    title: "Privacidade e segurança",
    description:
      "Seus dados financeiros merecem cuidado. Tenha uma experiência focada em segurança e privacidade.",
  },
];

const benefits = [
  "Interface simples e intuitiva",
  "Todas as suas finanças em um só lugar",
  "Acompanhamento de receitas e despesas",
  "Visualização clara dos seus resultados",
];

export function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Wallet className="size-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              financy<span className="text-primary">.</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#sobre"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Sobre
            </a>
            <a
              href="#vantagens"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Vantagens
            </a>
            <a
              href="#funcionalidades"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Funcionalidades
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a href="/login">
              <Button variant="ghost">Entrar</Button>
            </a>

            <a href="/login">
              <Button>
                Começar agora
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative px-6 pb-24 pt-20 lg:pb-32 lg:pt-28">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 size-150 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <Badge
                variant="outline"
                className="mb-6 gap-2 rounded-full px-4 py-1.5"
              >
                <Sparkles className="size-3.5 text-primary" />
                Uma nova forma de cuidar do seu dinheiro
              </Badge>

              <h1 className="max-w-xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                Suas finanças sob controle.
                <span className="text-primary"> Sua vida em equilíbrio.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
                Simplifique sua vida financeira com o Financy. Organize suas
                despesas, acompanhe suas receitas e tome decisões melhores com
                mais clareza.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="/login">
                  <Button size="lg" className="h-12 px-6">
                    Começar gratuitamente
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                </a>

                <a href="#funcionalidades">
                  <Button variant="link">Conhecer plataforma</Button>
                </a>
              </div>

              <div className="mt-10 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="flex size-9 items-center justify-center rounded-full border-2 border-background bg-primary/20 text-xs font-bold">
                    F
                  </div>
                  <div className="flex size-9 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-bold">
                    N
                  </div>
                  <div className="flex size-9 items-center justify-center rounded-full border-2 border-background bg-primary/10 text-xs font-bold">
                    +
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Organização financeira começa com
                  <span className="font-semibold text-foreground">
                    {" "}
                    pequenas decisões.
                  </span>
                </p>
              </div>
            </div>

            {/* DASHBOARD PREVIEW */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" />

              <Card className="relative overflow-hidden rounded-2xl border-border/70 bg-card shadow-2xl shadow-black/5">
                <div className="flex items-center justify-between border-b p-5">
                  <div className="flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Wallet className="size-4" />
                    </div>
                    <span className="font-semibold">Visão geral</span>
                  </div>
                  <Badge variant="secondary">Exemplo ilustrativo</Badge>
                </div>

                <div className="space-y-5 p-5">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Saldo disponível
                    </p>
                    <div className="mt-1 flex items-center justify-between">
                      <h2 className="text-3xl font-bold tracking-tight">
                        R$ 12.450,00
                      </h2>
                      <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                        <TrendingUp className="size-3" />
                        +12,5%
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border bg-background p-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="rounded-lg bg-primary/10 p-2 text-primary">
                          <ArrowUpRight className="size-4" />
                        </div>
                        Receitas
                      </div>
                      <p className="mt-3 text-xl font-bold">R$ 8.500</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Este mês
                      </p>
                    </div>

                    <div className="rounded-xl border bg-background p-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="rounded-lg bg-destructive/10 p-2 text-destructive">
                          <ArrowRight className="size-4" />
                        </div>
                        Despesas
                      </div>
                      <p className="mt-3 text-xl font-bold">R$ 3.200</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Este mês
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border p-4">
                    <div className="mb-5 flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Visão financeira</p>
                        <p className="text-xs text-muted-foreground">
                          Últimos 6 meses
                        </p>
                      </div>
                      <BarChart3 className="size-5 text-primary" />
                    </div>

                    <div className="flex h-36 items-end justify-between gap-3">
                      {[45, 65, 50, 85, 60, 95].map((height, index) => (
                        <div
                          // biome-ignore lint: false positive
                          key={index}
                          className="flex h-full flex-1 flex-col justify-end gap-2"
                        >
                          <div
                            className="w-full rounded-t-md bg-primary/80 transition-all"
                            style={{ height: `${height}%` }}
                          />
                          <span className="text-center text-[10px] text-muted-foreground">
                            {["Jul", "Ago", "Set", "Out", "Nov", "Dez"][index]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="font-semibold">Últimas movimentações</p>
                      <span className="text-xs text-primary">Ver todas</span>
                    </div>

                    {[
                      {
                        name: "Salário",
                        category: "Receita",
                        amount: "+ R$ 5.000",
                        positive: true,
                      },
                      {
                        name: "Supermercado",
                        category: "Alimentação",
                        amount: "- R$ 450",
                        positive: false,
                      },
                      {
                        name: "Internet",
                        category: "Moradia",
                        amount: "- R$ 120",
                        positive: false,
                      },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between border-t py-3 first:border-0"
                      >
                        <div>
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.category}
                          </p>
                        </div>
                        <span
                          className={`text-sm font-semibold ${item.positive ? "text-primary" : "text-foreground"}`}
                        >
                          {item.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <div className="absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-xl border bg-card p-4 shadow-xl sm:flex">
                <div className="rounded-lg bg-primary/10 p-3 text-primary">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Mais organização</p>
                  <p className="text-xs text-muted-foreground">
                    Mais clareza nas suas finanças
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="border-y bg-muted/30 px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge variant="outline" className="mb-5">
              Sobre o Financy
            </Badge>

            <h2 className="max-w-lg text-3xl font-bold tracking-tight sm:text-4xl">
              Cuidar do seu dinheiro não precisa ser complicado.
            </h2>

            <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
              O Financy nasceu com um propósito: tornar o controle financeiro
              mais acessível, organizado e intuitivo.
            </p>

            <p className="mt-4 max-w-lg leading-7 text-muted-foreground">
              Acreditamos que entender suas finanças é o primeiro passo para
              construir um futuro mais tranquilo. Por isso, reunimos ferramentas
              essenciais em uma plataforma simples e moderna.
            </p>

            <a href="#funcionalidades">
              <Button variant="link" className="mt-5 px-0">
                Conheça nossas funcionalidades
                <ChevronRight className="ml-1 size-4" />
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6">
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Zap className="size-5" />
              </div>
              <h3 className="font-semibold">Simplicidade</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Tudo organizado para facilitar seu dia a dia.
              </p>
            </Card>

            <Card className="mt-8 p-6">
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <TrendingUp className="size-5" />
              </div>
              <h3 className="font-semibold">Evolução</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Acompanhe seus resultados e sua evolução financeira.
              </p>
            </Card>

            <Card className="p-6">
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="size-5" />
              </div>
              <h3 className="font-semibold">Confiança</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Uma experiência pensada para cuidar dos seus dados.
              </p>
            </Card>

            <Card className="mt-8 p-6">
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Sparkles className="size-5" />
              </div>
              <h3 className="font-semibold">Praticidade</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Informações importantes sempre ao seu alcance.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* VANTAGENS */}
      <section id="vantagens" className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge variant="outline" className="mb-5">
              Por que escolher o Financy?
            </Badge>

            <h2 className="max-w-lg text-3xl font-bold tracking-tight sm:text-4xl">
              Tenha mais controle. Tome decisões melhores.
            </h2>

            <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
              Uma boa organização financeira começa quando você consegue
              enxergar com clareza tudo o que acontece com seu dinheiro.
            </p>

            <div className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="size-4" />
                  </div>
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <Card className="relative overflow-hidden border-primary/20 bg-primary/4 p-8 sm:p-10">
            <div className="absolute -right-16 -top-16 size-48 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <CircleDollarSign className="size-6" />
              </div>

              <h3 className="mt-8 text-2xl font-bold">
                Seu dinheiro merece atenção.
              </h3>

              <p className="mt-4 leading-7 text-muted-foreground">
                Quando você entende suas receitas, despesas e hábitos, fica mais
                fácil planejar, priorizar e construir seus objetivos.
              </p>

              <div className="mt-8 border-t pt-6">
                <p className="text-sm font-semibold">
                  O primeiro passo está nas suas mãos.
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Comece a organizar sua vida financeira com o Financy.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* FUNCIONALIDADES */}
      <section id="funcionalidades" className="bg-muted/30 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="outline" className="mb-5">
              Funcionalidades
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Tudo o que você precisa para organizar suas finanças.
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              Ferramentas essenciais reunidas em uma única plataforma, para você
              ter uma visão mais completa do seu dinheiro.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="size-5" />
                </div>

                <h3 className="mt-6 text-lg font-semibold">{feature.title}</h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-7 py-16 text-primary-foreground sm:px-14 sm:py-20">
          <div className="absolute -right-20 -top-32 size-96 rounded-full border border-white/10" />
          <div className="absolute -right-5 -top-20 size-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-20 size-80 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-2xl text-center">
            <Badge
              variant="outline"
              className="border-white/30 bg-white/10 text-white"
            >
              Comece hoje
            </Badge>

            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl">
              Sua organização financeira começa aqui.
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-primary-foreground/80">
              Dê o primeiro passo para ter mais clareza sobre seu dinheiro.
              Conheça o Financy e transforme a maneira como você organiza suas
              finanças.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a href="/login">
                <Button size="lg" variant="secondary" className="h-12 px-7">
                  Criar minha conta
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </a>

              <a href="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/30 bg-transparent px-7 text-white hover:bg-white/10 hover:text-white"
                >
                  Já tenho uma conta
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-muted/20 px-6">
        <div className="mx-auto max-w-7xl py-14">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Link to="/" className="inline-flex items-center gap-2">
                <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Wallet className="size-5" />
                </div>
                <span className="text-xl font-bold tracking-tight">
                  financy<span className="text-primary">.</span>
                </span>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
                Uma maneira mais simples e inteligente de organizar suas
                finanças. Tenha mais clareza, controle e tranquilidade na sua
                vida financeira.
              </p>
            </div>

            <div>
              <h4 className="font-semibold">Plataforma</h4>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#sobre"
                    className="transition-colors hover:text-foreground"
                  >
                    Sobre nós
                  </a>
                </li>
                <li>
                  <a
                    href="#vantagens"
                    className="transition-colors hover:text-foreground"
                  >
                    Vantagens
                  </a>
                </li>
                <li>
                  <a
                    href="#funcionalidades"
                    className="transition-colors hover:text-foreground"
                  >
                    Funcionalidades
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold">Acesso</h4>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link
                    to="/login"
                    className="transition-colors hover:text-foreground"
                  >
                    Entrar
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="transition-colors hover:text-foreground"
                  >
                    Cadastrar-se
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy"
                    className="transition-colors hover:text-foreground"
                  >
                    Privacidade
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="transition-colors hover:text-foreground"
                  >
                    Termos de uso
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Financy. Todos os direitos
              reservados.
            </p>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <LockKeyhole className="size-3.5" />
              Sua vida financeira, mais organizada.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
