import { useEffect } from "react";
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Servico from "./pages/Servico";
import NaoEncontrada from "./pages/NaoEncontrada";

/** Volta ao topo ao trocar de página e rola até a seção quando o link tem #. */
const GerenciarRolagem = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const tentar = (n: number) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
        else if (n > 0) setTimeout(() => tentar(n - 1), 60);
      };
      tentar(10);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

// Na prévia (VITE_PREVIA=1) a navegação fica em memória, porque o visualizador não permite trocar o endereço.
const Roteador = import.meta.env.VITE_PREVIA ? MemoryRouter : BrowserRouter;

const App = () => (
  <Roteador>
    <GerenciarRolagem />
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/servicos/:slug" element={<Servico />} />
      {/* endereço antigo continua funcionando */}
      <Route path="/servicos-realizados" element={<Inicio />} />
      <Route path="*" element={<NaoEncontrada />} />
    </Routes>
  </Roteador>
);

export default App;
