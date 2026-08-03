import { supabase } from "@/lib/supabase";
import { Note } from "@/types/prospection";

interface NoteRow {
  id: string;
  prospection_id: string;
  usuario: string;
  texto: string;
  criado_em: string;
}

function mapRow(row: NoteRow): Note {
  return {
    id: row.id,
    prospectionId: row.prospection_id,
    data: row.criado_em,
    usuario: row.usuario,
    texto: row.texto,
  };
}

/** Busca o histórico de observações de uma prospecção, da mais recente para a mais antiga. */
export async function getNotes(prospectionId: string): Promise<Note[]> {
  const { data, error } = await supabase
    .from("notes")
    .select("id, prospection_id, usuario, texto, criado_em")
    .eq("prospection_id", prospectionId)
    .order("criado_em", { ascending: false });

  if (error || !data) return [];
  return (data as NoteRow[]).map(mapRow);
}

/** Registra uma nova observação no histórico da prospecção. */
export async function addNote(
  prospectionId: string,
  usuario: string,
  texto: string
): Promise<Note | null> {
  const { data, error } = await supabase
    .from("notes")
    .insert({ prospection_id: prospectionId, usuario, texto })
    .select("id, prospection_id, usuario, texto, criado_em")
    .single();

  if (error || !data) return null;
  return mapRow(data as NoteRow);
}
