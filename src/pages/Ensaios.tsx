import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { supabase } from "../lib/supabase";
import NovoEnsaioModal from "../components/agenda/NovoEnsaioModal";

interface Ensaio {
  id: string;
  projeto: string;
  modelo: string;
  responsavel: string;
  posto_id: string;
  data_inicio: string;
  data_fim_prevista: string;
  status: string;
  observacoes: string;
  postos: {
    id: string;
    nome: string;
    camara_id: string;
    camaras: {
      nome: string;
    };
  };
}

export default function Ensaios() {
  const [ensaios, setEnsaios] = useState<Ensaio[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);
  const [ensaioEditando, setEnsaioEditando] =
    useState<Ensaio | null>(null);

  async function carregarEnsaios() {
    const { data, error } = await supabase
      .from("ensaios")
      .select(`
        *,
        postos (
          id,
          nome,
          camara_id,
          camaras (
            nome
          )
        )
      `)
      .order("data_inicio");

    if (error) {
      console.error(error);
      return;
    }

    setEnsaios(data || []);
    setLoading(false);
  }

  async function excluirEnsaio(id: string) {
    const confirmar = window.confirm(
      "Deseja realmente excluir este ensaio?"
    );

    if (!confirmar) return;

    const { error } = await supabase
      .from("ensaios")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      alert("Erro ao excluir ensaio.");
      return;
    }

    carregarEnsaios();
  }

  useEffect(() => {
    carregarEnsaios();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div>Carregando...</div>
      </Layout>
    );
  }

  return (
    <Layout>

      <NovoEnsaioModal
        aberto={modalAberto}
        ensaio={ensaioEditando}
        onClose={() => {
          setModalAberto(false);
          setEnsaioEditando(null);
        }}
        onSuccess={carregarEnsaios}
      />

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Ensaios
        </h1>

        <button
          onClick={() => {
            setEnsaioEditando(null);
            setModalAberto(true);
          }}
          className="
            bg-blue-600
            hover:bg-blue-700
            px-4
            py-2
            rounded-lg
          "
        >
          + Novo Ensaio
        </button>

      </div>

      <div className="bg-slate-900 rounded-xl p-6 overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-700">

              <th className="p-3 text-left">
                Projeto
              </th>

              <th className="p-3 text-left">
                Modelo
              </th>

              <th className="p-3 text-left">
                Responsável
              </th>

              <th className="p-3 text-left">
                Câmara
              </th>

              <th className="p-3 text-left">
                Posto
              </th>

              <th className="p-3 text-left">
                Início
              </th>

              <th className="p-3 text-left">
                Fim Previsto
              </th>

              <th className="p-3 text-left">
                Status
              </th>

              <th className="p-3 text-center">
                Ações
              </th>

            </tr>

          </thead>

          <tbody>

            {ensaios.map((ensaio) => (

              <tr
                key={ensaio.id}
                className="
                  border-b
                  border-slate-800
                  hover:bg-slate-800
                "
              >

                <td className="p-3">
                  {ensaio.projeto}
                </td>

                <td className="p-3">
                  {ensaio.modelo}
                </td>

                <td className="p-3">
                  {ensaio.responsavel}
                </td>

                <td className="p-3">
                  {ensaio.postos?.camaras?.nome}
                </td>

                <td className="p-3">
                  {ensaio.postos?.nome}
                </td>

                <td className="p-3">
                  {ensaio.data_inicio}
                </td>

                <td className="p-3">
                  {ensaio.data_fim_prevista}
                </td>

                <td className="p-3">
                  {ensaio.status}
                </td>

                <td className="p-3">

                  <div className="flex justify-center gap-2">

                    <button
                      onClick={() => {
                        setEnsaioEditando(ensaio);
                        setModalAberto(true);
                      }}
                      className="
                        bg-yellow-600
                        hover:bg-yellow-700
                        px-3
                        py-1
                        rounded
                      "
                    >
                      ✏️
                    </button>

                    <button
                      onClick={() =>
                        excluirEnsaio(ensaio.id)
                      }
                      className="
                        bg-red-600
                        hover:bg-red-700
                        px-3
                        py-1
                        rounded
                      "
                    >
                      🗑️
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </Layout>
  );
}