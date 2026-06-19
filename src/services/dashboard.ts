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

  const { count: vencidos } = await supabase
    .from("calibracoes")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("status_calibracao", "Vencido");

  const { count: aVencer } = await supabase
    .from("calibracoes")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("status_calibracao", "A Vencer");

  return {
    totalEquipamentos: totalEquipamentos || 0,
    vigentes: vigentes || 0,
    vencidos: vencidos || 0,
    aVencer: aVencer || 0,
  };
}