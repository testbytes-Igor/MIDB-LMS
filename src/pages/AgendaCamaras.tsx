import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { supabase } from "../lib/supabase";

interface Camara {
  id: string;
  nome: string;
  quantidade_postos: number;
}

interface Posto {
  id: string;
  nome: string;
  camara_id: string;
}

interface Ensaio {
  id: string;
  projeto: string;
  modelo: string;
  responsavel: string;
  posto_id: string;
  data_inicio: string;
  data_fim_prevista: string;
  status: string;
}

export default function AgendaCamaras() {
  const [camaras, setCamaras] = useState<Camara[]>([]);
  const [postos, setPostos] = useState<Posto[]>([]);
  const [ensaios, setEnsaios] = useState<Ensaio[]>([]);
  const [loading, setLoading] = useState(true);

  async function carregarDados() {
    const { data: camarasData } = await supabase
      .from("camaras")
      .select("*")
      .order("nome");

    const { data: postosData } = await supabase
      .from("postos")
      .select("*")
      .order("nome");

    const { data: ensaiosData } = await supabase
      .from("ensaios")
      .select("*");

    setCamaras(camarasData || []);
    setPostos(postosData || []);
    setEnsaios(ensaiosData || []);
    setLoading(false);
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function obterCor(status?: string) {
    switch (status) {
      case "Em Andamento":
        return "bg-blue-900 text-blue-300";

      case "Planejado":
        return "bg-yellow-900 text-yellow-300";

      case "Atrasado":
        return "bg-red-900 text-red-300";

      default:
        return "bg-green-900 text-green-300";
    }
  }

  if (loading) {
    return (
      <Layout>
        <div>Carregando...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Agenda de Câmaras
        </h1>

        <div className="text-slate-400">
          {postos.length} postos cadastrados
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {camaras.map((camara) => {

          const postosCamara = postos.filter(
            (posto) => posto.camara_id === camara.id
          );

          return (

            <div
              key={camara.id}
              className="bg-slate-900 rounded-xl p-5"
            >

              <div className="mb-4">

                <h2 className="text-xl font-bold">
                  {camara.nome}
                </h2>

                <p className="text-slate-400 text-sm">
                  {postosCamara.length} postos
                </p>

              </div>

              <div className="grid grid-cols-3 gap-3">

                {postosCamara.map((posto) => {

                  const ensaio = ensaios.find(
                    (e) => e.posto_id === posto.id
                  );

                  return (

                    <div
                      key={posto.id}
                      className={`
                        rounded-lg
                        p-3
                        text-center
                        cursor-pointer
                        hover:scale-105
                        transition
                        ${obterCor(ensaio?.status)}
                      `}
                    >

                      <div className="font-bold">
                        {posto.nome}
                      </div>

                      {!ensaio ? (
                        <div className="text-xs mt-2">
                          Livre
                        </div>
                      ) : (
                        <>
                          <div className="text-xs mt-2">
                            {ensaio.projeto}
                          </div>

                          <div className="text-xs">
                            {ensaio.responsavel}
                          </div>

                          <div className="text-xs">
                            {ensaio.status}
                          </div>

                          <div className="text-xs">
                            {ensaio.data_fim_prevista}
                          </div>
                        </>
                      )}

                    </div>

                  );
                })}

              </div>

            </div>

          );
        })}

      </div>

    </Layout>
  );
}