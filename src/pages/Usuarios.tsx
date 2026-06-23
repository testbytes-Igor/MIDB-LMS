import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { supabase } from "../lib/supabase";

interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: string;
  ativo: boolean;
}

export default function Usuarios() {
  const [usuarios, setUsuarios] =
    useState<Usuario[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function carregarUsuarios() {
    const { data, error } =
      await supabase
        .from("usuarios")
        .select("*")
        .order("nome");

    if (error) {
      console.error(error);
      return;
    }

    setUsuarios(data || []);
    setLoading(false);
  }

  useEffect(() => {
    carregarUsuarios();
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

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Usuários
        </h1>

        <button
          className="
            bg-blue-600
            hover:bg-blue-700
            px-4
            py-2
            rounded-lg
          "
        >
          + Novo Usuário
        </button>

      </div>

      <div className="bg-slate-900 rounded-xl p-6 overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-700">

              <th className="p-3 text-left">
                Nome
              </th>

              <th className="p-3 text-left">
                Email
              </th>

              <th className="p-3 text-left">
                Perfil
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

            {usuarios.map((usuario) => (

              <tr
                key={usuario.id}
                className="
                  border-b
                  border-slate-800
                  hover:bg-slate-800
                "
              >

                <td className="p-3">
                  {usuario.nome}
                </td>

                <td className="p-3">
                  {usuario.email}
                </td>

                <td className="p-3">

                  <span
                    className={
                      usuario.perfil === "admin"
                        ? "bg-purple-900 text-purple-300 px-2 py-1 rounded"
                        : "bg-blue-900 text-blue-300 px-2 py-1 rounded"
                    }
                  >
                    {usuario.perfil}
                  </span>

                </td>

                <td className="p-3">

                  <span
                    className={
                      usuario.ativo
                        ? "bg-green-900 text-green-300 px-2 py-1 rounded"
                        : "bg-red-900 text-red-300 px-2 py-1 rounded"
                    }
                  >
                    {usuario.ativo
                      ? "Ativo"
                      : "Inativo"}
                  </span>

                </td>

                <td className="p-3">

                  <div className="flex justify-center">

                    <button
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