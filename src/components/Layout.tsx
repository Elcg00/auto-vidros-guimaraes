import type { ReactNode } from "react";
import { Cabecalho } from "./Cabecalho";
import { Rodape } from "./Rodape";
import { BotoesFixos } from "./BotoesFixos";

export const Layout = ({ children }: { children: ReactNode }) => (
  <>
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
      Pular para o conteúdo
    </a>
    <Cabecalho />
    <main id="conteudo">{children}</main>
    <Rodape />
    <BotoesFixos />
  </>
);
