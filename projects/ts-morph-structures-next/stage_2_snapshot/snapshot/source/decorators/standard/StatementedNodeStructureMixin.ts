//#region preamble
import { StatementsSequence } from "../../base/StatementsSequence.js";
import { StatementStructureClassesMap } from "../../base/StatementStructureClassesMap.js";
import { StructureClassesMap } from "../../base/StructureClassesMap.js";
import {
  COPY_FIELDS,
  REPLACE_WRITER_WITH_STRING,
  STRUCTURE_CHILDREN,
} from "../../base/symbolKeys.js";
import type {
  AugmentedStatementStructures,
  AugmentedStructures,
  StatementedNodeStructureClassIfc,
  StatementStructureImpls,
  stringOrWriterFunction,
} from "../../exports.js";
import type {
  RightExtendsLeft,
  StructureClassToJSON,
} from "../../internal-exports.js";
import { StandardStructureBase } from "../../structures/standard/StandardStructureBase.js";
import { isStatementStructure } from "../../structures/statement/isStatementStructure.js";
import type {
  MixinClass,
  StaticAndInstance,
  SubclassDecorator,
} from "mixin-decorators";
import type {
  StatementedNodeStructure,
  StatementStructures,
  Structures,
} from "ts-morph";
//#endregion preamble
declare const StatementedNodeStructureKey: unique symbol;
export type StatementedNodeStructureFields = RightExtendsLeft<
  StaticAndInstance<typeof StatementedNodeStructureKey>,
  {
    staticFields: object;
    instanceFields: StatementedNodeStructureClassIfc;
    symbolKey: typeof StatementedNodeStructureKey;
  }
>;

export function StatementedNodeStructureMixin(
  baseClass: typeof StandardStructureBase,
  context: ClassDecoratorContext,
): MixinClass<
  StatementedNodeStructureFields["staticFields"],
  StatementedNodeStructureFields["instanceFields"],
  typeof StandardStructureBase
> {
  void context;

  class StatementedNodeStructureMixin extends baseClass {
    readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
    readonly statementsSequence: AugmentedStatementStructures[] = [];

    constructor() {
      super();
      this.statements = StatementsSequence.createProxy(this.statementsSequence);
    }

    /** @internal */
    public static [COPY_FIELDS](
      source: StatementedNodeStructure & Structures,
      target: StatementedNodeStructureMixin & Structures,
    ): void {
      super[COPY_FIELDS](source, target);
      if (source instanceof StatementedNodeStructureMixin) {
        target.statementsSequence.push(
          ...StatementStructureClassesMap.cloneArray(source.statementsSequence),
        );
        return;
      }

      let statementsArray: (StatementStructures | stringOrWriterFunction)[] =
        [];
      if (Array.isArray(source.statements)) {
        statementsArray = source.statements;
      } else if (source.statements !== undefined) {
        statementsArray = [source.statements];
      }

      target.statements.push(
        ...statementsArray.map((statement) =>
          StatementedNodeStructureMixin.#cloneStatement(statement),
        ),
      );
    }

    static #cloneStatement(
      source: StatementStructures | stringOrWriterFunction,
    ): StatementStructureImpls | stringOrWriterFunction {
      if (typeof source !== "object") {
        return source;
      }

      return StructureClassesMap.clone<
        StatementStructures,
        StatementStructureImpls
      >(source);
    }

    /** @internal */
    *[STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures> {
      yield* this.statementsSequence;
      for (const structure of super[STRUCTURE_CHILDREN]()) {
        if (!isStatementStructure(structure)) {
          yield structure;
        }
      }
    }

    public toJSON(): StructureClassToJSON<StatementedNodeStructureMixin> {
      const rv =
        super.toJSON() as StructureClassToJSON<StatementedNodeStructureMixin>;
      rv.statements = this.statements.map((value) => {
        if (typeof value === "object") {
          return value;
        }
        return StandardStructureBase[REPLACE_WRITER_WITH_STRING](value);
      });
      return rv;
    }
  }

  return StatementedNodeStructureMixin;
}

StatementedNodeStructureMixin satisfies SubclassDecorator<
  StatementedNodeStructureFields,
  typeof StandardStructureBase,
  false
>;
