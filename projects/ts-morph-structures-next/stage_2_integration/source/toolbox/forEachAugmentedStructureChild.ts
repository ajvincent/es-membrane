import {
  forEachStructureChild,
  type Structures,
} from "ts-morph";

import {
  STRUCTURE_CHILDREN,
} from "../base/symbolKeys.js";

import {
  StandardStructureBase
} from "../structures/standard/StandardStructureBase.js";
import {
  type AugmentedStructures,
} from "../types/AugmentedStructures.js";

type ArrayOrValue<T> = T | readonly T[];

/*
export function forEachStructureChild<TStructure>(
  structure: Structures | ReadonlyArray<Structures>,
  callback: (child: Structures) => TStructure | void
): TStructure | undefined
*/

/**
 * Iterates over the children of a structure (or type structure), or the elements of an array of structures and type structures.
 * @param structureOrArray - Structure or array of structures to iterate over.
 * @param callback - Callback to do on each structure, until the callback returns a truthy result.
 * @returns the first truthy result from the callback.
 *
 * @see {@link https://ts-morph.com/manipulation/structures#codeforeachstructurechildcode}
 */
export default function forEachAugmentedStructureChild<TStructure>(
  structureOrArray: ArrayOrValue<AugmentedStructures>,
  callback: (
    child: AugmentedStructures
  ) => TStructure | void
): TStructure | undefined
{
  if (Array.isArray(structureOrArray)) {
    for (const element of (structureOrArray as readonly AugmentedStructures[])) {
      const rv = callback(element);
      if (rv)
        return rv;
    }
    return;
  }

  const structureOrType = structureOrArray as AugmentedStructures;

  if (structureOrType instanceof StandardStructureBase) {
    const rv = forEachStructureChild(
      structureOrType as Structures,
      callback as (child: Structures) => TStructure | void
    );
    if (rv)
      return rv;
  }

  const iterator: IterableIterator<AugmentedStructures> = structureOrType[STRUCTURE_CHILDREN]();

  for (const child of iterator) {
    const rv = callback(child);
    if (rv)
      return rv;
  }

  return undefined;
}
