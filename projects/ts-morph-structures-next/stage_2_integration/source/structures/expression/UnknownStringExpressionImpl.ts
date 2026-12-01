import type {
  CodeBlockWriter
} from "ts-morph";

import {
  ExpressionStructureKind
} from "../../base/ExpressionStructureKind.js";

import {
  ExpressionStructureBase
} from "./ExpressionStructureBase.js";

import {
  WRITER_FUNCTION_KEY
} from "../WriterStructuresBase.js";

import {
  CloneableExpressionStructure
} from "../../types/CloneableStructure.js";

import {
  ExpressionStructureClassesMap
} from "../../base/ExpressionStructureClassesMap.js";

/** For unparsed strings the user provides.  You should never need to construct these manually.  */
export class UnknownStringExpressionImpl
extends ExpressionStructureBase<ExpressionStructureKind.UnknownString>
{
  static clone(
    other: UnknownStringExpressionImpl
  ): UnknownStringExpressionImpl
  {
    return new UnknownStringExpressionImpl(other.value);
  }

  public readonly kind = ExpressionStructureKind.UnknownString;
  public readonly value: string;

  constructor(value: string) {
    super();
    this.value = value;
  }

  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void {
    writer.write(this.value);
  }
}
UnknownStringExpressionImpl satisfies CloneableExpressionStructure<UnknownStringExpressionImpl>;
ExpressionStructureClassesMap.set(ExpressionStructureKind.UnknownString, UnknownStringExpressionImpl);
