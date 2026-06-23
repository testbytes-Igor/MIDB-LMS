import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface Props {
  aberto: boolean;
  ensaio?: any;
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

export default function NovoEnsaioModal({
  aberto,
  ensaio,
  onClose,
  onSuccess,
}: Props) {
  const [projeto, setProjeto] = useState("");
  const [modelo, setModelo] = useState("");
  const [responsavel, setResponsavel] = useState("");
  const [camaraId, setCamaraId] = useState("");
  const [postoId, setPostoId] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [status, setStatus] = useState("Planejado");
  const [observacoes, setObservacoes] = useState("");

  const [camaras, setCamaras] = useState<Camara[]>([]);
  const [postos, setPostos] = useState<Posto[]>([]);

  useEffect(() => {
    carregarDados();
  }, []);

  useEffect(() => {
    if (!ensaio) {
      limparFormulario();
      return;
    }

    setProjeto(ensaio.projeto || "");
    setModelo(ensaio.modelo || "");
    setResponsavel(ensaio.responsavel || "");
    setPostoId(ensaio.posto_id || "");
    setDataInicio(ensaio.data_inicio || "");
    setDataFim(ensaio.data_fim_prevista || "");
    setStatus(ensaio.status || "Planejado");
    setObservacoes(ensaio.observacoes || "");

    if (ensaio.postos?.camara_id) {
      setCamaraId(ensaio.postos.camara_id);
    }
  }, [ensaio]);

  function limparFormulario() {
    setProjeto("");
    setModelo("");
    setResponsavel("");
    setCamaraId("");
    setPostoId("");
    setDataInicio("");
    setDataFim("");
    setStatus("Planejado");
    setObservacoes("");
  }

  async function carregarDados() {
    const { data: camarasData } = await supabase
      .from("camaras")
      .select("*")
      .order("nome");

    const { data: postosData } = await supabase
      .from("postos")
      .select("*")
      .order("nome");

    setCamaras(camarasData || []);
    setPostos(postosData || []);
  }

  async function validarConflito() {
    const { data, error } = await supabase
      .from("ensaios")
      .select("*")
      .eq("posto_id", postoId);

    if (error) {
      console.error(error);
      return true;
    }

    const inicioNovo = new Date(dataInicio);
    const fimNovo = new Date(dataFim);

    const conflito = data.some((item) => {
      if (ensaio?.id && item.id === ensaio.id) {
        return false;
      }

      const inicioExistente = new Date(
        item.data_inicio
      );

      const fimExistente = new Date(
        item.data_fim_prevista
      );

      return (
        inicioNovo <= fimExistente &&
        fimNovo >= inicioExistente
      );
    });

    return conflito;
  }

  async function salvar() {
    if (
      !projeto ||
      !modelo ||
      !responsavel ||
      !postoId ||
      !dataInicio ||
      !dataFim
    ) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    const conflito = await validarConflito();

    if (conflito) {
      alert(
        "Conflito de agenda. Já existe um ensaio programado para este posto neste período."
      );
      return;
    }

    if (ensaio?.id) {
      const { error } = await supabase
        .from("ensaios")
        .update({
          projeto,
          modelo,
          responsavel,
          posto_id: postoId,
          data_inicio: dataInicio,
          data_fim_prevista: dataFim,
          status,
          observacoes,
        })
        .eq("id", ensaio.id);

      if (error) {
        console.error(error);
        alert("Erro ao atualizar ensaio.");
        return;
      }
    } else {
      const { error } = await supabase
        .from("ensaios")
        .insert({
          projeto,
          modelo,
          responsavel,
          posto_id: postoId,
          data_inicio: dataInicio,
          data_fim_prevista: dataFim,
          status,
          observacoes,
        });

      if (error) {
        console.error(error);
        alert("Erro ao salvar ensaio.");
        return;
      }
    }

    limparFormulario();
    onSuccess();
    onClose();
  }

  if (!aberto) return null;

  const postosFiltrados = postos.filter(
    (p) => p.camara_id === camaraId
  );

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-slate-900 rounded-xl p-6 w-full max-w-2xl">

        <h2 className="text-2xl font-bold mb-6">
          {ensaio ? "Editar Ensaio" : "Novo Ensaio"}
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <input
            placeholder="Projeto"
            value={projeto}
            onChange={(e) => setProjeto(e.target.value)}
            className="bg-slate-800 p-3 rounded"
          />

          <input
            placeholder="Modelo"
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            className="bg-slate-800 p-3 rounded"
          />

          <input
            placeholder="Responsável"
            value={responsavel}
            onChange={(e) =>
              setResponsavel(e.target.value)
            }
            className="bg-slate-800 p-3 rounded"
          />

          <select
            value={camaraId}
            onChange={(e) => {
              setCamaraId(e.target.value);
              setPostoId("");
            }}
            className="bg-slate-800 p-3 rounded"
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
            onChange={(e) => setPostoId(e.target.value)}
            className="bg-slate-800 p-3 rounded"
          >
            <option value="">
              Selecione o Posto
            </option>

            {postosFiltrados.map((posto) => (
              <option
                key={posto.id}
                value={posto.id}
              >
                {posto.nome}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-slate-800 p-3 rounded"
          >
            <option>Planejado</option>
            <option>Em Andamento</option>
            <option>Concluído</option>
            <option>Atrasado</option>
          </select>

          <input
            type="date"
            value={dataInicio}
            onChange={(e) =>
              setDataInicio(e.target.value)
            }
            className="bg-slate-800 p-3 rounded"
          />

          <input
            type="date"
            value={dataFim}
            onChange={(e) =>
              setDataFim(e.target.value)
            }
            className="bg-slate-800 p-3 rounded"
          />

        </div>

        <textarea
          placeholder="Observações"
          value={observacoes}
          onChange={(e) =>
            setObservacoes(e.target.value)
          }
          className="
            bg-slate-800
            p-3
            rounded
            w-full
            mt-4
            h-24
          "
        />

        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onClose}
            className="
              bg-slate-700
              px-4
              py-2
              rounded
            "
          >
            Cancelar
          </button>

          <button
            onClick={salvar}
            className="
              bg-blue-600
              px-4
              py-2
              rounded
            "
          >
            {ensaio ? "Atualizar" : "Salvar"}
          </button>

        </div>

      </div>
    </div>
  );
}