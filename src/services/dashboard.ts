import { supabase } from "../lib/supabase";

export async function obterKPIsDashboard() {
  const { count: totalEquipamentos } = await supabase
    .from("equipamentos")
    .select("*", {
      count: "exact",
      head: true,
    });

  const { count: vigentes } = await supabase
    .from("calibracoes")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("status_calibracao", "Vigente");

  const { count: vencidosMasculino } = await supabase
    .from("calibracoes")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("status_calibracao", "Vencido");

  const { count: vencidosFeminino } = await supabase
    .from("calibracoes")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("status_calibracao", "Vencida");

  const { count: aVencer } = await supabase
    .from("calibracoes")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("status_calibracao", "A Vencer");

  const { count: totalPostos } = await supabase
    .from("postos")
    .select("*", {
      count: "exact",
      head: true,
    });

  const { count: emAndamento } = await supabase
    .from("ensaios")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("status", "Em Andamento");

  const { count: planejados } = await supabase
    .from("ensaios")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("status", "Planejado");

  const { count: atrasados } = await supabase
    .from("ensaios")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("status", "Atrasado");

  const postosOcupados = (emAndamento || 0) + (planejados || 0);

  const postosLivres =
    (totalPostos || 0) - postosOcupados;

  const taxaOcupacao =
    totalPostos && totalPostos > 0
      ? Number(
          (
            (postosOcupados / totalPostos) *
            100
          ).toFixed(1)
        )
      : 0;

  return {
    totalEquipamentos: totalEquipamentos || 0,
    vigentes: vigentes || 0,
    vencidos:
      (vencidosMasculino || 0) +
      (vencidosFeminino || 0),
    aVencer: aVencer || 0,

    totalPostos: totalPostos || 0,
    postosOcupados,
    postosLivres,
    taxaOcupacao,

    emAndamento: emAndamento || 0,
    planejados: planejados || 0,
    atrasados: atrasados || 0,
  };
}