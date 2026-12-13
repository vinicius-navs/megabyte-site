/** Monta o aria-describedby de um campo: mensagem de erro tem prioridade sobre a dica. */
export function describedBy(id: string, error?: string, hint?: boolean) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}
