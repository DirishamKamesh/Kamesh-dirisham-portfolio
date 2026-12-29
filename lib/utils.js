/**
 * Join CSS class names cleanly without external utility libraries.
 * @param {...(string | false | null | undefined)} inputs
 */
export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}
