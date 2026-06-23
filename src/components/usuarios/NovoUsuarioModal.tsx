import { useState } from "react";
import { supabase } from "../../lib/supabase";

interface Props {
  aberto: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function NovoUsuarioModal({
  aberto,
  onClose,
  onSuccess,
}: Props) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [perfil, setPerfil] =
    useState("usuario");

  async function salvar() {
    if (!nome || !email) {
      alert("Preencha todos os campos.");
      return;
    }

    const { error } = await supabase
      .from("usuarios")
      .insert({
        nome,
        email,
        perfil,
        ativo: true,
      });

    if (error) {
      console.error(error);
      alert("Erro ao cadastrar.");
      return;
    }

    setNome("");
    setEmail("");
    setPerfil("usuario");

    onSuccess();
    onClose();
  }

  if (!aberto) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="bg-slate-900 p-6 rounded-xl w-full max-w-md">

        <h2 className="text-2xl font-bold mb-6">
          Novo Usuário
        </h2>

        <div className="space-y-4">

          <input
            placeholder="Nome"
            value={nome}
            onChange={(e) =>
              setNome(e.target.value)
            }
            className="bg-slate-800 p-3 rounded w-full"
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="bg-slate-800 p-3 rounded w-full"
          />

          <select
            value={perfil}
            onChange={(e) =>
              setPerfil(e.target.value)
            }
            className="bg-slate-800 p-3 rounded w-full"
          >
            <option value="usuario">
              Usuário
            </option>

            <option value="admin">
              Admin
            </option>
          </select>

        </div>

        <div className="flex justify-end gap-3 mt-6">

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