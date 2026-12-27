/** Interpolation params passed to the `t()` translate function. */
export type TranslationParams = Record<string, string | number>;

/** A nested tree of UI texts: `{ vi, en }` in the files, plain strings once a language is picked. */
export type TranslationTree<T = string> = { [key: string]: T | TranslationTree<T> };
