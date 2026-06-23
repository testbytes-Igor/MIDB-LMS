import { registrarAuditoria } from "../services/auditoria";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { supabase } from "../lib/supabase";
import AprovarSolicitacaoModal from "../components/solicitacoes/AprovarSolicitacaoModal";
import { useAuth } from "../context/AuthContext";

interface Solicitacao {
  id: string;
  solicitante: string;
  projeto: string;
  modelo: string;
  data_desejada: string;
  prioridade: string;
  justificativa: string;
  status: string;
  observacao_rt: string;
}

export default function Solicitacoes() { 
  const { user, perfil } = useAuth();
  const [dados, setDados] = useState<Solicitacao[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalAprovacaoAberto, setModalAprovacaoAberto] =
    useState(false);

  const [solicitacaoSelecionada, setSolicitacaoSelecionada] =
    useState<Solicitacao | null>(null);

  const [solicitante, setSolicitante] = useState("");
  const [projeto, setProjeto] = useState("");
  const [modelo, setModelo] = useState("");
  const [dataDesejada, setDataDesejada] = useState("");
  const [prioridade, setPrioridade] = useState("Média");
  const [justificativa, setJustificativa] = useState("");

  async function carregar() {
  if (!user) return;

  let query = supabase
    .from("solicitacoes")
    .select("*")
    .order("data_desejada");

  if (perfil !== "admin") {
    query = query.eq(
      "usuario_id",
      user.id
    );
  }

  const { data, error } =
    await query;

  if (error) {
    console.error(error);
    return;
  }

  setDados(data || []);
  setLoading(false);
}
  async function carregarUsuarioLogado() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("usuarios")
      .select("nome")
      .eq("id", user.id)
      .single();

    if (data) {
      setSolicitante(data.nome);
    }
  }

  useEffect(() => {
  if (!user) return;

  carregar();
  carregarUsuarioLogado();
}, [user, perfil]);

  async function criarSolicitacao() {
    if (
      !projeto ||
      !modelo ||
      !dataDesejada
    ) {
      alert("Preencha os campos obrigatórios.");
      return;
    }

    const { data, error } = await supabase
      .from("solicitacoes")
      .insert({
        usuario_id: user.id,
        solicitante,
        projeto,
        modelo,
        data_desejada: dataDesejada,
        prioridade,
        justificativa,
        status: "Pendente",
      })
      .select()
      .single();

    if (error) {
      console.error(error);
      alert("Erro ao criar solicitação.");
      return;
    }

    await registrarAuditoria(
      "solicitacoes",
      data.id,
      "CRIACAO",
      "solicitacao",
      "",
      `${projeto} - ${modelo}`
    );

    setProjeto("");
    setModelo("");
    setDataDesejada("");
    setPrioridade("Média");
    setJustificativa("");

    carregar();
  }

  async function rejeitar(id: string) {
    const observacao =
      prompt("Motivo da rejeição:");

    if (!observacao) return;

    const { error } = await supabase
      .from("solicitacoes")
      .update({
        status: "Rejeitada",
        observacao_rt: observacao,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      alert("Erro ao rejeitar.");
      return;
    }

    await registrarAuditoria(
      "solicitacoes",
      id,
      "REJEICAO",
      "status",
      "Pendente",
      "Rejeitada"
    );

    carregar();
  }

  function corStatus(status: string) {
    switch (status) {
      case "Aprovada":
        return "bg-green-900 text-green-300";

      case "Rejeitada":
        return "bg-red-900 text-red-300";

      default:
        return "bg-yellow-900 text-yellow-300";
    }
  }

  if (loading || !user) {
    return (
      <Layout>
        <div>Carregando...</div>
      </Layout>
    );
  }

  return (
    <Layout>

      <AprovarSolicitacaoModal
        aberto={modalAprovacaoAberto}
        solicitacao={solicitacaoSelecionada}
        onClose={() => {
          setModalAprovacaoAberto(false);
          setSolicitacaoSelecionada(null);
        }}
        onSuccess={carregar}
      />

      <h1 className="text-3xl font-bold mb-6">
        Solicitações de Engenharia
      </h1>

      <div className="bg-slate-900 rounded-xl p-6 mb-6">

        <h2 className="text-xl font-bold mb-4">
          Nova Solicitação
        </h2>

        <div className="mb-4 p-3 rounded bg-slate-800">
          <span className="text-slate-400">
            Solicitante:
          </span>

          <span className="ml-2 font-semibold">
            {solicitante}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">

          <input
            placeholder="Projeto"
            value={projeto}
            onChange={(e) =>
              setProjeto(e.target.value)
            }
            className="bg-slate-800 p-3 rounded"
          />

          <input
            placeholder="Modelo"
            value={modelo}
            onChange={(e) =>
              setModelo(e.target.value)
            }
            className="bg-slate-800 p-3 rounded"
          />

          <input
            type="date"
            value={dataDesejada}
            onChange={(e) =>
              setDataDesejada(e.target.value)
            }
            className="bg-slate-800 p-3 rounded"
          />

          <select
            value={prioridade}
            onChange={(e) =>
              setPrioridade(e.target.value)
            }
            className="bg-slate-800 p-3 rounded"
          >
            <option>Baixa</option>
            <option>Média</option>
            <option>Alta</option>
            <option>Crítica</option>
          </select>

        </div>

        <textarea
          placeholder="Justificativa"
          value={justificativa}
          onChange={(e) =>
            setJustificativa(e.target.value)
          }
          className="
            bg-slate-800
            p-3
            rounded
            w-full
            h-24
            mt-4
          "
        />

        <button
          onClick={criarSolicitacao}
          className="
            mt-4
            bg-blue-600
            hover:bg-blue-700
            px-4
            py-2
            rounded
          "
        >
          Criar Solicitação
        </button>

      </div>

      <div className="bg-slate-900 rounded-xl p-6 overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-700">

              <th className="p-3 text-left">
                Solicitante
              </th>

              <th className="p-3 text-left">
                Projeto
              </th>

              <th className="p-3 text-left">
                Modelo
              </th>

              <th className="p-3 text-left">
                Data Desejada
              </th>

              <th className="p-3 text-left">
                Prioridade
              </th>

              <th className="p-3 text-left">
                Status
              </th>

              <th className="p-3 text-left">
                Observação RT
              </th>

              <th className="p-3 text-center">
                Ações
              </th>

            </tr>

          </thead>

          <tbody>

            {dados.map((item) => (

              <tr
                key={item.id}
                className="
                  border-b
                  border-slate-800
                  hover:bg-slate-800
                "
              >

                <td className="p-3">
                  {item.solicitante}
                </td>

                <td className="p-3">
                  {item.projeto}
                </td>

                <td className="p-3">
                  {item.modelo}
                </td>

                <td className="p-3">
                  {item.data_desejada}
                </td>

                <td className="p-3">
                  {item.prioridade}
                </td>

                <td className="p-3">

                  <span
                    className={`px-2 py-1 rounded ${corStatus(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>

                </td>

                <td className="p-3">
                  {item.observacao_rt}
                </td>

                <td className="p-3">

                  <div className="flex gap-2 justify-center">

                    <button
                      onClick={() => {
                        setSolicitacaoSelecionada(item);
                        setModalAprovacaoAberto(true);
                      }}
                      className="
                        bg-green-600
                        hover:bg-green-700
                        px-3
                        py-1
                        rounded
                      "
                    >
                      ✓
                    </button>

                    <button
                      onClick={() =>
                        rejeitar(item.id)
                      }
                      className="
                        bg-red-600
                        hover:bg-red-700
                        px-3
                        py-1
                        rounded
                      "
                    >
                      ✕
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