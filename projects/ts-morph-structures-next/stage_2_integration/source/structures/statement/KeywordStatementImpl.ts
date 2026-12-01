import type {
  CodeBlockWriter
} from "ts-morph";

import {
  StatementStructureClassesMap
} from "../../base/StatementStructureClassesMap.js";

import {
  StatementStructureKind
} from "../../base/StatementStructureKind.js";

import {
  COPY_FIELDS,
  WRITE_BETWEEN_TRIVIA,
} from "../../base/symbolKeys.js";

import type {
  CloneableStatementStructure
} from "../../types/CloneableStructure.js";

import {
  StatementWithTrivia,
} from "./StatementWithTrivia.js";

export enum KeywordStatementEnum {
  Break = "break",
  Continue = "continue",
  Debugger = "debugger",
  Empty = "",
}

/**
 * @example `break;`
 */
export class KeywordStatementImpl extends StatementWithTrivia<StatementStructureKind.Keyword> {
  public static clone(
    source: KeywordStatementImpl
  ): KeywordStatementImpl
  {
    const target = new KeywordStatementImpl(source.keyword);
    this[COPY_FIELDS](source, target);
    return target;
  }

  readonly kind = StatementStructureKind.Keyword;
  readonly keyword: KeywordStatementEnum;
  label?: string;

  constructor(keyword: KeywordStatementEnum, label?: string) {
    super();
    this.keyword = keyword;
    this.label = label;
  }

  protected [WRITE_BETWEEN_TRIVIA](writer: CodeBlockWriter): void {
    writer.writeLine(this.keyword + (this.label ? " " + this.label : "") + ";");
  }
}
KeywordStatementImpl satisfies CloneableStatementStructure<KeywordStatementImpl>;
StatementStructureClassesMap.set(StatementStructureKind.Block, KeywordStatementImpl);
