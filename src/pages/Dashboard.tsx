import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { obterKPIsDashboard } from "../services/dashboard";

interface DashboardKPIs {
  totalEquipamentos: number;
  vigentes: number;
  vencidos: number;
  aVencer: number;
}

export default function Dashboard() {
  const [dados, setDados] = useState<DashboardKPIs>({
    totalEquipamentos: 0,
    vigentes: 0,
    vencidos: 0,
    aVencer: 0,
  });

  async function carregarDashboard() {
    const resultado = await obterKPIsDashboard();
    setDados(resultado);
  }

  useEffect(() => {
    carregarDashboard();
  }, []);

  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-4">

        <div className="bg-slate-900 rounded-xl p-6">
          <p className="text-slate-400">
            Equipamentos
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {dados.totalEquipamentos}
          </h2>
        </div>

        <div className="bg-green-900 rounded-xl p-6">
          <p>
            Vigentes
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {dados.vigentes}
          </h2>
        </div>

        <div className="bg-yellow-700 rounded-xl p-6">
          <p>
            A vencer
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {dados.aVencer}
          </h2>
        </div>

        <div className="bg-red-900 rounded-xl p-6">
          <p>
            Vencidos
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {dados.vencidos}
          </h2>
        </div>

      </div>

    </Layout>
  );
}