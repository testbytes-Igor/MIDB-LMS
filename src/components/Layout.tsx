import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface Props {
  children: React.ReactNode;
}

export default function Layout({
  children,
}: Props) {
  const {
    user,
    perfil,
    logout,
  } = useAuth();

  async function sair() {
    await logout();
    window.location.href = "/login";
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-4 flex flex-col">

        <div>

          <h1 className="text-xl font-bold mb-2">
            MIDB LMS
          </h1>

          <div className="text-sm text-slate-400 mb-8">

            <div>
              {user?.email}
            </div>

            <div className="capitalize">
              Perfil: {perfil}
            </div>

          </div>

          <nav className="flex flex-col gap-2">

            <Link
              to="/"
              className="p-3 rounded-lg hover:bg-slate-800"
            >
              Dashboard
            </Link>

            <Link
              to="/solicitacoes"
              className="p-3 rounded-lg hover:bg-slate-800"
            >
              Solicitações
            </Link>

            {perfil?.toLowerCase() ===
              "admin" && (
              <>
              <Link
                to="/historico"
                className="p-3 rounded-lg hover:bg-slate-800"
                  >
                    Histórico
                    </Link>
                <Link
                  to="/usuarios"
                  className="p-3 rounded-lg hover:bg-slate-800"
                    >
                   Usuários
                  </Link>

                <Link
                  to="/equipamentos"
                  className="p-3 rounded-lg hover:bg-slate-800"
                >
                  Equipamentos
                </Link>

                <Link
                  to="/calibracoes"
                  className="p-3 rounded-lg hover:bg-slate-800"
                >
                  Calibrações
                </Link>

                <Link
                  to="/agenda-camaras"
                  className="p-3 rounded-lg hover:bg-slate-800"
                >
                  Agenda de Câmaras
                </Link>

                <Link
                  to="/ensaios"
                  className="p-3 rounded-lg hover:bg-slate-800"
                >
                  Ensaios
                </Link>

                <Link
                  to="/usuarios"
                  className="p-3 rounded-lg hover:bg-slate-800"
                >
                  Usuários
                </Link>

              </>
            )}

          </nav>

        </div>

        <div className="mt-auto">

          <button
            onClick={sair}
            className="
              w-full
              bg-red-600
              hover:bg-red-700
              p-3
              rounded-lg
              font-semibold
            "
          >
            Sair
          </button>

        </div>

      </aside>

      <main className="flex-1 p-6">
        {children}
      </main>

    </div>
  );
}