import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Layout from "../components/Layout";

interface Equipamento {
  id: string;
  tag: string;
  descricao: string;
  fabricante: string;
  modelo: string;
  status: string;
}

export default function Equipamentos() {
  const [equipamentos, setEquipamentos] = useState<Equipamento[]>([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState("");

  async function carregarEquipamentos() {
    const { data, error } = await supabase
      .from("equipamentos")
      .select("*")
      .order("tag");

    if (error) {
      console.error(error);
      return;
    }

    setEquipamentos(data || []);
    setLoading(false);
  }

  useEffect(() => {
    carregarEquipamentos();
  }, []);

  const equipamentosFiltrados = equipamentos.filter(
    (e) =>
      e.tag?.toLowerCase().includes(busca.toLowerCase()) ||
      e.descricao?.toLowerCase().includes(busca.toLowerCase()) ||
      e.fabricante?.toLowerCase().includes(busca.toLowerCase()) ||
      e.modelo?.toLowerCase().includes(busca.toLowerCase())
  );

  if (loading) {
    return (
      <Layout>
        <div>Carregando...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Equipamentos
        </h1>

        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium">
          + Novo Equipamento
        </button>
      </div>

      <input
        type="text"
        placeholder="Pesquisar equipamento..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="w-full mb-6 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white"
      />

      <div className="bg-slate-900 rounded-xl p-6 overflow-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left p-3">Tag</th>
              <th className="text-left p-3">Descrição</th>
              <th className="text-left p-3">Fabricante</th>
              <th className="text-left p-3">Modelo</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {equipamentosFiltrados.map((item) => (
              <tr
                key={item.id}
                className="border-b border-slate-800 hover:bg-slate-800"
              >
                <td className="p-3">{item.tag}</td>
                <td className="p-3">{item.descricao}</td>
                <td className="p-3">{item.fabricante}</td>
                <td className="p-3">{item.modelo}</td>
                <td className="p-3">
                  <span className="bg-green-900 text-green-300 px-2 py-1 rounded">
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {equipamentosFiltrados.length === 0 && (
          <div className="text-center text-slate-400 py-8">
            Nenhum equipamento encontrado.
          </div>
        )}
      </div>
    </Layout>
  );
}