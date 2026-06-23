import * as XLSX from "xlsx";
import { supabase } from "../../lib/supabase";

export default function ImportarEquipamentos() {
  async function importarArquivo(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    try {
      const arquivo = event.target.files?.[0];

      if (!arquivo) return;

      const buffer = await arquivo.arrayBuffer();

      const workbook = XLSX.read(buffer);

      const nomeAba =
        workbook.SheetNames.find(
          (nome) =>
            nome.toLowerCase().includes("equip")
        ) || workbook.SheetNames[0];

      const sheet =
        workbook.Sheets[nomeAba];

      const linhas: any[] =
        XLSX.utils.sheet_to_json(sheet, {
          defval: "",
          raw: false,
        });

      console.log("ABA:", nomeAba);
      console.log("LINHAS:", linhas);

      let equipamentosCriados = 0;
      let calibracoesCriadas = 0;

      for (const linha of linhas) {
        const tag = linha["Tag/ID"];

        if (!tag) continue;

        let equipamentoId: string | null = null;

        const { data: existente } =
          await supabase
            .from("equipamentos")
            .select("id")
            .eq("tag", tag)
            .maybeSingle();

        if (existente) {
          equipamentoId = existente.id;
        } else {
          const { data: novoEquipamento, error } =
            await supabase
              .from("equipamentos")
              .insert({
                tag: linha["Tag/ID"],
                descricao:
                  linha["Descrição do Equipamento"],
                fabricante:
                  linha["Fabricante"],
                modelo:
                  linha["Modelo"],
                numero_serie:
                  linha["Número de Série"],
                acessorios:
                  linha["Acessórios"],
                software_firmware:
                  linha["Software / Firmware (versão)"],
                local_instalacao:
                  linha["Local de Instalação"],
                plano_calibracao:
                  linha["Plano de Calibração"],
                pontos_calibracao:
                  linha["Pontos de Calibração"],
                criterio_aceitacao:
                  linha["Critério de Aceitação"],
                observacoes:
                  linha["Observações"],
                status: "ATIVO",
              })
              .select()
              .single();

          if (error) {
            console.error(
              "ERRO EQUIPAMENTO:",
              error
            );
            continue;
          }

          equipamentoId =
            novoEquipamento.id;

          equipamentosCriados++;
        }

        if (!equipamentoId) continue;

        const certificado =
          linha[
            "Certificado de Calibração Nº"
          ] || null;

        let calibExistente = null;

        if (certificado) {
          const { data } =
            await supabase
              .from("calibracoes")
              .select("id")
              .eq(
                "certificado_numero",
                certificado
              )
              .maybeSingle();

          calibExistente = data;
        }

        if (calibExistente) {
          continue;
        }

        const periodicidade =
          Number(
            linha[
              "Periodicidade (meses)"
            ]
          ) || 12;

        const dataCalibracao =
          linha["Data da Calibração"];

        const proximaCalibracao =
          linha["Próxima Calibração"];

        const status =
          linha["Status Calibração"] ||
          "Vigente";

        const {
          error: erroCalibracao,
        } = await supabase
          .from("calibracoes")
          .insert({
            equipamento_id:
              equipamentoId,

            certificado_numero:
              certificado || "",

            rastreabilidade:
              linha[
                "Rastreabilidade"
              ],

            periodicidade_meses:
              periodicidade,

            data_calibracao:
              dataCalibracao,

            proxima_calibracao:
              proximaCalibracao,

            status_calibracao:
              status,

            criterio_aceitacao:
              linha[
                "Critério de Aceitação"
              ],

            pontos_calibracao:
              linha[
                "Pontos de Calibração"
              ],

            plano_calibracao:
              linha[
                "Plano de Calibração"
              ],

            janela_30_dias:
              linha[
                "Janela 30 dias"
              ],

            observacoes:
              linha["Observações"],
          });

        if (erroCalibracao) {
          console.error(
            "ERRO CALIBRAÇÃO:",
            erroCalibracao
          );

          alert(
            `Erro ao importar calibração do equipamento ${tag}\n\n${erroCalibracao.message}`
          );

          continue;
        }

        calibracoesCriadas++;
      }

      alert(
        `Importação concluída!

Equipamentos criados: ${equipamentosCriados}

Calibrações criadas: ${calibracoesCriadas}`
      );
    } catch (erro) {
      console.error(erro);

      alert(
        "Erro durante importação. Verifique o console."
      );
    }
  }

  return (
    <label className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg cursor-pointer">
      Importar Excel

      <input
        hidden
        type="file"
        accept=".xlsx,.xls"
        onChange={importarArquivo}
      />
    </label>
  );
}