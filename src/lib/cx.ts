/** Assemble des noms de classes, en ignorant les valeurs vides. */
export const cx = (...names: (string | false | null | undefined)[]): string => names.filter(Boolean).join(' ')
