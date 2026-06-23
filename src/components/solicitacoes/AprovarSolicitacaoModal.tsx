import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { registrarAuditoria } from "../../services/auditoria";

interface Props {
  aberto: boolean;
  solicitacao: any;
  onClose: () => void;
  onSuccess: () => void;
}

interface Camara {
  id: string;
  nome: string;
}

interface Posto {
  id: string;
  nome: string;
  camara_id: string;
}

export default function AprovarSolicitacaoModal({
  aberto,
  solicitacao,
  onClose,
  onSuccess,
}: Props) {
  const [camaras, setCamaras] = useState<Camara[]>([]);
  const [postos, setPostos] = useState<Posto[]>([]);

  const [camaraId, setCamaraId] = useState("");
  const [postoId, setPostoId] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [observacaoRT, setObservacaoRT] =
    useState("");

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    const { data: camarasData } =
      await supabase
        .from("camaras")
        .select("*")
        .order("nome");

    const { data: postosData } =
      await supabase
        .from("postos")
        .select("*")
        .order("nome");

    setCamaras(camarasData || []);
    setPostos(postosData || []);
  }

  async function aprovar() {
    if (
      !postoId ||
      !dataInicio ||
      !dataFim
    ) {
      alert("Preencha todos os campos.");
      return;
    }

    const {
      data: ensaioCriado,
      error: erroEnsaio,
    } = await supabase
      .from("ensaios")
      .insert({
        projeto: solicitacao.projeto,
        modelo: solicitacao.modelo,
        responsavel:
          solicitacao.solicitante,
        posto_id: postoId,
        data_inicio: dataInicio,
        data_fim_prevista: dataFim,
        status: "Planejado",
        observacoes: observacaoRT,
      })
      .select()
      .single();

    if (erroEnsaio) {
      console.error(erroEnsaio);
      alert("Erro ao criar ensaio.");
      return;
    }

    const { error: erroSolicitacao } =
      await supabase
        .from("solicitacoes")
        .update({
          status: "Aprovada",
          observacao_rt: observacaoRT,
        })
        .eq("id", solicitacao.id);

    if (erroSolicitacao) {
      console.error(erroSolicitacao);
      alert("Erro ao atualizar solicitação.");
      return;
    }

    await registrarAuditoria(
      "solicitacoes",
      solicitacao.id,
      "APROVACAO",
      "status",
      "Pendente",
      "Aprovada"
    );

    await registrarAuditoria(
      "ensaios",
      ensaioCriado.id,
      "CRIACAO",
      "ensaio",
      "",
      `${solicitacao.projeto} - ${solicitacao.modelo}`
    );

    setCamaraId("");
    setPostoId("");
    setDataInicio("");
    setDataFim("");
    setObservacaoRT("");

    onSuccess();
    onClose();
  }

  if (!aberto) return null;

  const postosFiltrados = postos.filter(
    (posto) =>
      posto.camara_id === camaraId
  );

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="bg-slate-900 rounded-xl p-6 w-full max-w-xl">

        <h2 className="text-2xl font-bold mb-6">
          Aprovar Solicitação
        </h2>

        <div className="space-y-4">

          <div>
            <strong>Projeto:</strong>{" "}
            {solicitacao?.projeto}
          </div>

          <div>
            <strong>Modelo:</strong>{" "}
            {solicitacao?.modelo}
          </div>

          <div>
            <strong>Solicitante:</strong>{" "}
            {solicitacao?.solicitante}
          </div>

          <select
            value={camaraId}
            onChange={(e) => {
              setCamaraId(
                e.target.value
              );
              setPostoId("");
            }}
            className="bg-slate-800 p-3 rounded w-full"
          >
            <option value="">
              Selecione a Câmara
            </option>

            {camaras.map((camara) => (
              <option
                key={camara.id}
                value={camara.id}
              >
                {camara.nome}
              </option>
            ))}
          </select>

          <select
            value={postoId}
            onChange={(e) =>
              setPostoId(
                e.target.value
              )
            }
            className="bg-slate-800 p-3 rounded w-full"
          >
            <option value="">
              Selecione o Posto
            </option>

            {postosFiltrados.map(
              (posto) => (
                <option
                  key={posto.id}
                  value={posto.id}
                >
                  {posto.nome}
                </option>
              )
            )}
          </select>

          <input
            type="date"
            value={dataInicio}
            onChange={(e) =>
              setDataInicio(
                e.target.value
              )
            }
            className="bg-slate-800 p-3 rounded w-full"
          />

          <input
            type="date"
            value={dataFim}
            onChange={(e) =>
              setDataFim(
                e.target.value
              )
            }
            className="bg-slate-800 p-3 rounded w-full"
          />

          <textarea
            placeholder="Observação RT"
            value={observacaoRT}
            onChange={(e) =>
              setObservacaoRT(
                e.target.value
              )
            }
            className="bg-slate-800 p-3 rounded w-full h-24"
          />

        </div>

        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onClose}
            className="bg-slate-700 px-4 py-2 rounded"
          >
            Cancelar
          </button>

          <button
            onClick={aprovar}
            className="bg-green-600 px-4 py-2 rounded"
          >
            Aprovar e Criar Ensaio
          </button>

        </div>

      </div>

    </div>
  );
}