/**
 * Adds the incoming messages that aren't in the list yet, newest (highest id) first.
 * Existing message objects are kept, so <For> doesn't rebuild their rows.
 */
export function mergeMessages<T extends { id: number }>(
  current: T[],
  incoming: readonly T[],
  maxLength: number,
): T[] {
  const knownIds = new Set(current.map((message) => message.id));
  const added = incoming.filter((message) => !knownIds.has(message.id));

  // Same array back = the signal sees no change
  if (added.length === 0) return current;

  return [...current, ...added].sort((a, b) => b.id - a.id).slice(0, maxLength);
}
