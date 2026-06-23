import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { supabase } from "../lib/supabase";

interface Historico {
  id: string;
  usuario_email: string;
  tabela: string;
  acao: string;
  campo: string;
  valor_antigo: string;
  valor_novo: string;
  data_hora: string;
}

export default function Historico() {
  const [dados, setDados] = useState<Historico[]>([]);
  const [loading, setLoading] = useState(true);

  const [filtroUsuario, setFiltroUsuario] =
    useState("");

  const [filtroTabela, setFiltroTabela] =
    useState("");

  const [filtroAcao, setFiltroAcao] =
    useState("");

  async function carregar() {
    let query = supabase
      .from("historico_auditoria")
      .select("*")
      .order("data_hora", {
        ascending: false,
      });

    if (filtroUsuario) {
      query = query.eq(
        "usuario_email",
        filtroUsuario
      );
    }

    if (filtroTabela) {
      query = query.eq(
        "tabela",
        filtroTabela
      );
    }

    if (filtroAcao) {
      query = query.eq(
        "acao",
        filtroAcao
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

  useEffect(() => {
    carregar();
  }, [
    filtroUsuario,
    filtroTabela,
    filtroAcao,
  ]);

  if (loading) {
    return (
      <Layout>
        <div>Carregando...</div>
      </Layout>
    );
  }

  const usuarios = [
    ...new Set(
      dados.map(
        (x) => x.usuario_email
      )
    ),
  ];

  const tabelas = [
    ...new Set(
      dados.map(
        (x) => x.tabela
      )
    ),
  ];

  const acoes = [
    ...new Set(
      dados.map(
        (x) => x.acao
      )
    ),
  ];

  return (
    <Layout>

      <h1 className="text-3xl font-bold mb-6">
        Histórico de Auditoria
      </h1>

      <div
        className="
          bg-slate-900
          rounded-xl
          p-6
          mb-6
          grid
          grid-cols-3
          gap-4
        "
      >

        <select
          value={filtroUsuario}
          onChange={(e) =>
            setFiltroUsuario(
              e.target.value
            )
          }
          className="
            bg-slate-800
            p-3
            rounded
          "
        >
          <option value="">
            Todos Usuários
          </option>

          {usuarios.map((u) => (
            <option
              key={u}
              value={u}
            >
              {u}
            </option>
          ))}
        </select>

        <select
          value={filtroTabela}
          onChange={(e) =>
            setFiltroTabela(
              e.target.value
            )
          }
          className="
            bg-slate-800
            p-3
            rounded
          "
        >
          <option value="">
            Todas Tabelas
          </option>

          {tabelas.map((t) => (
            <option
              key={t}
              value={t}
            >
              {t}
            </option>
          ))}
        </select>

        <select
          value={filtroAcao}
          onChange={(e) =>
            setFiltroAcao(
              e.target.value
            )
          }
          className="
            bg-slate-800
            p-3
            rounded
          "
        >
          <option value="">
            Todas Ações
          </option>

          {acoes.map((a) => (
            <option
              key={a}
              value={a}
            >
              {a}
            </option>
          ))}
        </select>

      </div>

      <div
        className="
          bg-slate-900
          rounded-xl
          p-6
          overflow-auto
        "
      >

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-700">

              <th className="p-3 text-left">
                Data/Hora
              </th>

              <th className="p-3 text-left">
                Usuário
              </th>

              <th className="p-3 text-left">
                Tabela
              </th>

              <th className="p-3 text-left">
                Ação
              </th>

              <th className="p-3 text-left">
                Campo
              </th>

              <th className="p-3 text-left">
                Valor Antigo
              </th>

              <th className="p-3 text-left">
                Valor Novo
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
                  {new Date(
                    item.data_hora
                  ).toLocaleString(
                    "pt-BR"
                  )}
                </td>

                <td className="p-3">
                  {item.usuario_email}
                </td>

                <td className="p-3">
                  {item.tabela}
                </td>

                <td className="p-3 font-semibold">
                  {item.acao}
                </td>

                <td className="p-3">
                  {item.campo}
                </td>

                <td className="p-3">
                  {item.valor_antigo}
                </td>

                <td className="p-3">
                  {item.valor_novo}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </Layout>
  );
}