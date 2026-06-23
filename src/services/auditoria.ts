import { supabase } from "../lib/supabase";

export async function registrarAuditoria(
  tabela: string,
  registroId: string,
  acao: string,
  campo: string,
  valorAntigo: string,
  valorNovo: string
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  await supabase
    .from("historico_auditoria")
    .insert({
      usuario_id: user.id,
      usuario_email: user.email,
      tabela,
      registro_id: registroId,
      acao,
      campo,
      valor_antigo: valorAntigo,
      valor_novo: valorNovo,
    });
}