// PostgreSQL/PostgREST error codes that mean "the resource does not exist":
// - PGRST116: the query (.single()) returned no rows
// - 22P02: invalid input syntax (e.g. a non-uuid id in a uuid column)
const NOT_FOUND_CODES = new Set(['PGRST116', '22P02'])

export function isNotFoundError(error: { code?: string } | null): boolean {
  return error?.code !== undefined && NOT_FOUND_CODES.has(error.code)
}
