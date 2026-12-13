import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { MyListProvider } from "@/hooks/use-my-list";
import { OpeningVisitProvider } from "@/hooks/use-opening-visit";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">Erro 404</p>
        <h1 className="mt-4 text-4xl font-bold text-foreground">Não encontramos essa página.</h1>
        <p className="mt-3 text-muted-foreground">O endereço pode ter mudado ou o título não está mais no catálogo.</p>
        <Link to="/" className="mt-7 inline-flex rounded-sm bg-foreground px-6 py-3 font-semibold text-background hover:bg-muted-foreground">Voltar ao início</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold text-foreground">Não foi possível carregar a página</h1>
        <p className="mt-3 text-muted-foreground">Tente novamente ou volte para a página inicial.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-sm bg-foreground px-5 py-3 font-semibold text-background">Tentar novamente</button>
          <Link to="/" className="rounded-sm border border-input px-5 py-3 font-semibold text-foreground">Início</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "HOTFLIX — Filmes e séries" },
      { name: "description", content: "Catálogo de filmes e séries com abertura animada." },
      { name: "author", content: "Mateus Rodrigues" },
      { property: "og:title", content: "HOTFLIX — Filmes e séries" },
      { property: "og:description", content: "Catálogo de filmes e séries com abertura animada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anton&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();

  return (
    <QueryClientProvider client={queryClient}>
      <MyListProvider>
        <OpeningVisitProvider initialPath={location.pathname}>
        <div key={location.pathname} className="route-frame">
          <Outlet />
        </div>
        <Toaster position="bottom-center" richColors closeButton />
        </OpeningVisitProvider>
      </MyListProvider>
    </QueryClientProvider>
  );
}
