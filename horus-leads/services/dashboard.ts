import { supabase } from "@/lib/supabase";
import { ProspectionStatus } from "@/types/status";

export interface DashboardStats {
  empresasImportadas: number;
  novosLeads: number;
  clientes: number;
  negociacoes: number;
  perdidos: number;
}

const EMPTY_STATS: DashboardStats = {
  empresasImportadas: 0,
  novosLeads: 0,
  clientes: 0,
  negociacoes: 0,
  perdidos: 0,
};

/**
 * Busca os números do Dashboard. Conta apenas o que o briefing pede:
 * Empresas Importadas (total), Novos Leads, Clientes, Negociações e Perdidos.
 * Se a tabela ainda não existir ou estiver vazia, retorna tudo zerado
 * em vez de quebrar a tela.
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  const { data, error } = await supabase.from("prospections").select("status");

  if (error || !data) {
    return EMPTY_STATS;
  }

  const countByStatus = (status: ProspectionStatus) =>
    data.filter((row) => row.status === status).length;

  return {
    empresasImportadas: data.length,
    novosLeads: countByStatus("novo"),
    clientes: countByStatus("cliente"),
    negociacoes: countByStatus("negociacao"),
    perdidos: countByStatus("perdido"),
  };
}
