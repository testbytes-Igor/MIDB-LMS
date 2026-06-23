import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { obterKPIsDashboard } from "../services/dashboard";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface DashboardKPIs {
  totalEquipamentos: number;
  vigentes: number;
  vencidos: number;
  aVencer: number;

  totalPostos: number;
  postosOcupados: number;
  postosLivres: number;
  taxaOcupacao: number;

  emAndamento: number;
  planejados: number;
  atrasados: number;
}

export default function Dashboard() {
  const [dados, setDados] =
    useState<DashboardKPIs>({
      totalEquipamentos: 0,
      vigentes: 0,
      vencidos: 0,
      aVencer: 0,

      totalPostos: 0,
      postosOcupados: 0,
      postosLivres: 0,
      taxaOcupacao: 0,

      emAndamento: 0,
      planejados: 0,
      atrasados: 0,
    });

  useEffect(() => {
    carregarDashboard();
  }, []);

  async function carregarDashboard() {
    const resultado =
      await obterKPIsDashboard();

    setDados(resultado);
  }

  const conformidade =
    dados.totalEquipamentos > 0
      ? (
          (dados.vigentes /
            dados.totalEquipamentos) *
          100
        ).toFixed(1)
      : "0";

  const pieCalibracoes = [
    {
      name: "Vigentes",
      value: dados.vigentes,
    },
    {
      name: "A Vencer",
      value: dados.aVencer,
    },
    {
      name: "Vencidos",
      value: dados.vencidos,
    },
  ];

  const pieOcupacao = [
    {
      name: "Ocupados",
      value: dados.postosOcupados,
    },
    {
      name: "Livres",
      value: dados.postosLivres,
    },
  ];

  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      {/* METROLOGIA */}

      <h2 className="text-xl font-bold mb-4">
        Metrologia
      </h2>

      <div className="grid grid-cols-5 gap-4 mb-8">

        <div className="bg-slate-900 rounded-xl p-6">
          <p>Equipamentos</p>
          <h2 className="text-4xl font-bold">
            {dados.totalEquipamentos}
          </h2>
        </div>

        <div className="bg-green-900 rounded-xl p-6">
          <p>Vigentes</p>
          <h2 className="text-4xl font-bold">
            {dados.vigentes}
          </h2>
        </div>

        <div className="bg-yellow-700 rounded-xl p-6">
          <p>A Vencer</p>
          <h2 className="text-4xl font-bold">
            {dados.aVencer}
          </h2>
        </div>

        <div className="bg-red-900 rounded-xl p-6">
          <p>Vencidos</p>
          <h2 className="text-4xl font-bold">
            {dados.vencidos}
          </h2>
        </div>

        <div className="bg-blue-900 rounded-xl p-6">
          <p>Conformidade</p>
          <h2 className="text-4xl font-bold">
            {conformidade}%
          </h2>
        </div>

      </div>

      {/* OPERAÇÃO */}

      <h2 className="text-xl font-bold mb-4">
        Operação do Laboratório
      </h2>

      <div className="grid grid-cols-4 gap-4 mb-8">

        <div className="bg-slate-900 rounded-xl p-6">
          <p>Total Postos</p>
          <h2 className="text-4xl font-bold">
            {dados.totalPostos}
          </h2>
        </div>

        <div className="bg-blue-900 rounded-xl p-6">
          <p>Ocupados</p>
          <h2 className="text-4xl font-bold">
            {dados.postosOcupados}
          </h2>
        </div>

        <div className="bg-green-900 rounded-xl p-6">
          <p>Livres</p>
          <h2 className="text-4xl font-bold">
            {dados.postosLivres}
          </h2>
        </div>

        <div className="bg-purple-900 rounded-xl p-6">
          <p>Taxa Ocupação</p>
          <h2 className="text-4xl font-bold">
            {dados.taxaOcupacao}%
          </h2>
        </div>

      </div>

      {/* ENSAIOS */}

      <h2 className="text-xl font-bold mb-4">
        Ensaios
      </h2>

      <div className="grid grid-cols-3 gap-4 mb-8">

        <div className="bg-blue-900 rounded-xl p-6">
          <p>Em Andamento</p>
          <h2 className="text-4xl font-bold">
            {dados.emAndamento}
          </h2>
        </div>

        <div className="bg-yellow-700 rounded-xl p-6">
          <p>Planejados</p>
          <h2 className="text-4xl font-bold">
            {dados.planejados}
          </h2>
        </div>

        <div className="bg-red-900 rounded-xl p-6">
          <p>Atrasados</p>
          <h2 className="text-4xl font-bold">
            {dados.atrasados}
          </h2>
        </div>

      </div>

      {/* GRÁFICOS */}

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-slate-900 rounded-xl p-6 h-[450px]">

          <h2 className="text-xl font-bold mb-4">
            Status das Calibrações
          </h2>

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={pieCalibracoes}
                dataKey="value"
                outerRadius={140}
                label
              >
                <Cell fill="#16a34a" />
                <Cell fill="#eab308" />
                <Cell fill="#dc2626" />
              </Pie>

              <Legend />
            </PieChart>
          </ResponsiveContainer>

        </div>

        <div className="bg-slate-900 rounded-xl p-6 h-[450px]">

          <h2 className="text-xl font-bold mb-4">
            Ocupação do Laboratório
          </h2>

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={pieOcupacao}
                dataKey="value"
                outerRadius={140}
                label
              >
                <Cell fill="#2563eb" />
                <Cell fill="#16a34a" />
              </Pie>

              <Legend />
            </PieChart>
          </ResponsiveContainer>

        </div>

      </div>

    </Layout>
  );
}