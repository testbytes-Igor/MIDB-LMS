import { Link } from "react-router-dom";

interface Props {
  children: React.ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-4">
        <h1 className="text-xl font-bold mb-8">
          MIDB LMS
        </h1>

        <nav className="flex flex-col gap-2">

          <Link
            to="/"
            className="p-3 rounded-lg hover:bg-slate-800"
          >
            Dashboard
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

        </nav>
      </aside>

      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
}