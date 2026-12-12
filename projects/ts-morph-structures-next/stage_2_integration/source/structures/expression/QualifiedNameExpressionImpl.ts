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

export class QualifiedNameExpressionImpl
extends ExpressionStructureBase<ExpressionStructureKind.QualifiedName>
{
  public static clone(
    other: QualifiedNameExpressionImpl
  ): QualifiedNameExpressionImpl
  {
    return new QualifiedNameExpressionImpl(other.names);
  }

  public readonly kind = ExpressionStructureKind.QualifiedName;
  public readonly names: string[];

  constructor(
    names: readonly string[]
  )
  {
    super();
    this.names = names.slice();
  }

  protected [WRITER_FUNCTION_KEY](
    writer: CodeBlockWriter
  ): void
  {
    writer.write(this.names.join("."));
  }
}
QualifiedNameExpressionImpl satisfies CloneableExpressionStructure<QualifiedNameExpressionImpl>;
ExpressionStructureClassesMap.set(ExpressionStructureKind.QualifiedName, QualifiedNameExpressionImpl);
