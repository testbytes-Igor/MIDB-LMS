import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { supabase } from "../lib/supabase";
import NovaCalibracaoModal from "../components/calibracoes/NovaCalibracaoModal";

export default function Calibracoes() {
  const [dados, setDados] = useState<any[]>([]);
  const [modalAberto, setModalAberto] = useState(false);

  async function carregar() {
    const { data } = await supabase
      .from("calibracoes")
      .select(`
        *,
        equipamentos(tag,descricao)
      `)
      .order("proxima_calibracao");

    setDados(data || []);
  }

  useEffect(() => {
    carregar();
  }, []);

  function corStatus(status: string) {
    switch (status) {
      case "Vigente":
        return "bg-green-900 text-green-300";

      case "A Vencer":
        return "bg-yellow-900 text-yellow-300";

      case "Vencido":
        return "bg-red-900 text-red-300";

      default:
        return "bg-slate-800";
    }
  }

  return (
    <Layout>

      <NovaCalibracaoModal
        aberto={modalAberto}
        onClose={() => setModalAberto(false)}
        onSuccess={carregar}
      />

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Calibrações
        </h1>

        <button
          onClick={() => setModalAberto(true)}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
        >
          + Nova Calibração
        </button>

      </div>

      <div className="bg-slate-900 rounded-xl p-6 overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-700">

              <th className="p-3 text-left">
                Tag
              </th>

              <th className="p-3 text-left">
                Descrição
              </th>

              <th className="p-3 text-left">
                Certificado
              </th>

              <th className="p-3 text-left">
                Próxima Calibração
              </th>

              <th className="p-3 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {dados.map((item) => (

              <tr
                key={item.id}
                className="border-b border-slate-800 hover:bg-slate-800"
              >

                <td className="p-3">
                  {item.equipamentos?.tag}
                </td>

                <td className="p-3">
                  {item.equipamentos?.descricao}
                </td>

                <td className="p-3">
                  {item.certificado_numero}
                </td>

                <td className="p-3">
                  {item.proxima_calibracao}
                </td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded ${corStatus(
                      item.status_calibracao
                    )}`}
                  >
                    {item.status_calibracao}
                  </span>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </Layout>
  );
}