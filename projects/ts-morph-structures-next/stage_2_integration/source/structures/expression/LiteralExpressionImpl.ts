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
export class LiteralExpressionImpl
extends ExpressionStructureBase<ExpressionStructureKind.Literal>
{
  public static clone(
    other: LiteralExpressionImpl
  ): LiteralExpressionImpl
  {
    return new LiteralExpressionImpl(other.value);
  }

  public readonly kind = ExpressionStructureKind.Literal;
  public value: bigint | boolean | number | string;

  constructor(
    value: bigint | boolean | number | string
  )
  {
    super();
    this.value = value;
  }

  protected [WRITER_FUNCTION_KEY](
    writer: CodeBlockWriter
  ): void
  {
    if (typeof this.value === "string")
      writer.quote(this.value);
    else
      writer.write(this.value.toString());
    if (typeof this.value === "bigint")
      writer.write("n");
  }
}
LiteralExpressionImpl satisfies CloneableExpressionStructure<LiteralExpressionImpl>;
ExpressionStructureClassesMap.set(ExpressionStructureKind.Literal, LiteralExpressionImpl);
