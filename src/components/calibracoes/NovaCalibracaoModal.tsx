import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface Props {
  aberto: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function NovaCalibracaoModal({
  aberto,
  onClose,
  onSuccess,
}: Props) {
  const [equipamentos, setEquipamentos] = useState<any[]>([]);

  const [equipamentoId, setEquipamentoId] = useState("");
  const [certificado, setCertificado] = useState("");
  const [periodicidade, setPeriodicidade] = useState(12);
  const [dataCalibracao, setDataCalibracao] = useState("");
  const [proximaCalibracao, setProximaCalibracao] = useState("");

  useEffect(() => {
    carregarEquipamentos();
  }, []);

  useEffect(() => {
    if (!dataCalibracao) return;

    const data = new Date(dataCalibracao);

    data.setMonth(
      data.getMonth() + Number(periodicidade)
    );

    const dataFormatada =
      data.toISOString().split("T")[0];

    setProximaCalibracao(dataFormatada);
  }, [dataCalibracao, periodicidade]);

  async function carregarEquipamentos() {
    const { data } = await supabase
      .from("equipamentos")
      .select("id,tag")
      .order("tag");

    setEquipamentos(data || []);
  }

  function calcularStatus(data: string) {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const proxima = new Date(data);
    proxima.setHours(0, 0, 0, 0);

    const limite30Dias = new Date();
    limite30Dias.setHours(0, 0, 0, 0);
    limite30Dias.setDate(
      limite30Dias.getDate() + 30
    );

    if (proxima < hoje) {
      return "Vencida";
    }

    if (proxima <= limite30Dias) {
      return "A Vencer";
    }

    return "Vigente";
  }

  async function salvar() {
    const statusCalculado =
      calcularStatus(proximaCalibracao);

    const { error } = await supabase
      .from("calibracoes")
      .insert({
        equipamento_id: equipamentoId,
        certificado_numero: certificado,
        periodicidade_meses: periodicidade,
        data_calibracao: dataCalibracao,
        proxima_calibracao: proximaCalibracao,
        status_calibracao: statusCalculado,
      });

    if (error) {
      alert(error.message);
      return;
    }

    onSuccess();

    setEquipamentoId("");
    setCertificado("");
    setPeriodicidade(12);
    setDataCalibracao("");
    setProximaCalibracao("");

    onClose();
  }

  if (!aberto) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

      <div className="bg-slate-900 rounded-xl p-6 w-[600px]">

        <h2 className="text-2xl font-bold mb-6">
          Nova Calibração
        </h2>

        <div className="space-y-4">

          <select
            value={equipamentoId}
            onChange={(e) =>
              setEquipamentoId(e.target.value)
            }
            className="w-full p-3 rounded bg-slate-800"
          >
            <option value="">
              Selecione um equipamento
            </option>

            {equipamentos.map((e) => (
              <option key={e.id} value={e.id}>
                {e.tag}
              </option>
            ))}
          </select>

          <input
            placeholder="Número do Certificado"
            value={certificado}
            onChange={(e) =>
              setCertificado(e.target.value)
            }
            className="w-full p-3 rounded bg-slate-800"
          />

          <input
            type="number"
            placeholder="Periodicidade (meses)"
            value={periodicidade}
            onChange={(e) =>
              setPeriodicidade(
                Number(e.target.value)
              )
            }
            className="w-full p-3 rounded bg-slate-800"
          />

          <input
            type="date"
            value={dataCalibracao}
            onChange={(e) =>
              setDataCalibracao(e.target.value)
            }
            className="w-full p-3 rounded bg-slate-800"
          />

          <input
            type="date"
            value={proximaCalibracao}
            readOnly
            className="w-full p-3 rounded bg-slate-700 text-slate-300"
          />

          <div className="text-sm text-green-400">
            Próxima calibração calculada automaticamente.
          </div>

        </div>

        <div className="flex justify-end gap-2 mt-6">

          <button
            onClick={onClose}
            className="bg-slate-700 px-4 py-2 rounded"
          >
            Cancelar
          </button>

          <button
            onClick={salvar}
            className="bg-blue-600 px-4 py-2 rounded"
          >
            Salvar
          </button>

        </div>

      </div>

    </div>
  );
}