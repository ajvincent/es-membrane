import type { CodeBlockWriter } from "ts-morph";

import { StatementStructureClassesMap } from "../../base/StatementStructureClassesMap.js";

import { StatementStructureKind } from "../../base/StatementStructureKind.js";

import { COPY_FIELDS, WRITE_BETWEEN_TRIVIA } from "../../base/symbolKeys.js";

import type { CloneableStatementStructure } from "../../types/CloneableStructure.js";

import type { AugmentedStatementStructures } from "./AugmentedStatements.js";

import { StatementWithTrivia } from "./StatementWithTrivia.js";

/**
 * @example `{\n  // other statements\n}`
 */
export class BlockStatementImpl extends StatementWithTrivia<StatementStructureKind.Block> {
  public static clone(source: BlockStatementImpl): BlockStatementImpl {
    const target = new BlockStatementImpl();
    this[COPY_FIELDS](source, target);
    return target;
  }

  protected static [COPY_FIELDS](
    source: BlockStatementImpl,
    target: BlockStatementImpl,
  ): void {
    super[COPY_FIELDS](source, target);
    target.statementsSequence.push(
      ...StatementStructureClassesMap.cloneArray(source.statementsSequence),
    );
  }

  readonly kind = StatementStructureKind.Block;
  readonly statementsSequence: AugmentedStatementStructures[] = [];

  protected [WRITE_BETWEEN_TRIVIA](writer: CodeBlockWriter): void {
    writer.block(() => {
      StatementWithTrivia.writeStatementsSequence(
        this.statementsSequence,
        writer,
      );
    });
  }
}
BlockStatementImpl satisfies CloneableStatementStructure<BlockStatementImpl>;
StatementStructureClassesMap.set(
  StatementStructureKind.Block,
  BlockStatementImpl,
);
