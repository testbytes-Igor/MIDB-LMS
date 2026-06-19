import { useState } from "react";
import { supabase } from "../../lib/supabase";

interface Props {
  aberto: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function NovoEquipamentoModal({
  aberto,
  onClose,
  onSuccess,
}: Props) {
  const [tag, setTag] = useState("");
  const [descricao, setDescricao] = useState("");
  const [fabricante, setFabricante] = useState("");
  const [modelo, setModelo] = useState("");
  const [status, setStatus] = useState("ATIVO");

  async function salvar() {
    const { error } = await supabase
      .from("equipamentos")
      .insert({
        tag,
        descricao,
        fabricante,
        modelo,
        status,
      });

    if (error) {
      alert(error.message);
      return;
    }

    onSuccess();

    setTag("");
    setDescricao("");
    setFabricante("");
    setModelo("");
    setStatus("ATIVO");

    onClose();
  }

  if (!aberto) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

      <div className="bg-slate-900 p-6 rounded-xl w-[500px]">

        <h2 className="text-2xl font-bold mb-6">
          Novo Equipamento
        </h2>

        <div className="space-y-4">

          <input
            placeholder="Tag"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="w-full p-3 rounded bg-slate-800"
          />

          <input
            placeholder="Descrição"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            className="w-full p-3 rounded bg-slate-800"
          />

          <input
            placeholder="Fabricante"
            value={fabricante}
            onChange={(e) => setFabricante(e.target.value)}
            className="w-full p-3 rounded bg-slate-800"
          />

          <input
            placeholder="Modelo"
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            className="w-full p-3 rounded bg-slate-800"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full p-3 rounded bg-slate-800"
          >
            <option>ATIVO</option>
            <option>INATIVO</option>
          </select>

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