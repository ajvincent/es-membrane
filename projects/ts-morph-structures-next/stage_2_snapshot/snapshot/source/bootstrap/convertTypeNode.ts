import { Node, StructureKind, SyntaxKind } from "ts-morph";

import type {
  ArrayTypeNode,
  ConditionalTypeNode,
  ConstructorTypeNode,
  EntityName,
  ExpressionWithTypeArguments,
  FunctionTypeNode,
  Identifier,
  ImportAttribute,
  ImportAttributes,
  ImportTypeNode,
  IndexedAccessTypeNode,
  InferTypeNode,
  IntersectionTypeNode,
  MappedTypeNode,
  NamedTupleMember,
  NumericLiteral,
  OptionalTypeNode,
  ParameterDeclaration,
  ParenthesizedTypeNode,
  StringLiteral,
  TemplateLiteralTypeNode,
  ThisTypeNode,
  TupleTypeNode,
  TypeLiteralNode,
  TypeNode,
  TypeOperatorTypeNode,
  TypeParameterDeclaration,
  TypePredicateNode,
  TypeQueryNode,
  TypeReferenceNode,
  UnionTypeNode,
} from "ts-morph";

import type { ImportAttributeImpl } from "../structures/standard/ImportAttributeImpl.js";

import type { TypeParameterDeclarationImpl } from "../structures/standard/TypeParameterDeclarationImpl.js";

import {
  ArrayTypeStructureImpl,
  ConditionalTypeStructureImpl,
  type FunctionTypeContext,
  FunctionTypeStructureImpl,
  FunctionWriterStyle,
  ImportTypeStructureImpl,
  IndexedAccessTypeStructureImpl,
  InferTypeStructureImpl,
  IntersectionTypeStructureImpl,
  LiteralTypeStructureImpl,
  MappedTypeStructureImpl,
  MemberedObjectTypeStructureImpl,
  NamedTupleMemberTypeStructureImpl,
  NumberTypeStructureImpl,
  OptionalTypeStructureImpl,
  ParameterTypeStructureImpl,
  ParenthesesTypeStructureImpl,
  PrefixOperatorsTypeStructureImpl,
  type PrefixUnaryOperator,
  QualifiedNameTypeStructureImpl,
  StringTypeStructureImpl,
  TemplateLiteralTypeStructureImpl,
  TupleTypeStructureImpl,
  TypeArgumentedTypeStructureImpl,
  TypePredicateTypeStructureImpl,
  TypeStructureKind,
  type TypeStructures,
  UnionTypeStructureImpl,
  type TypeStructuresOrNull,
} from "../structures/type/allTypeStructures.js";

import type {
  SubstructureResolver,
  TypeNodeToTypeStructure,
  NodeToStructureConsole,
} from "./types/conversions.js";

const LiteralKeywords: ReadonlyMap<SyntaxKind, string> = new Map([
  [SyntaxKind.AnyKeyword, "any"],
  [SyntaxKind.BigIntKeyword, "bigint"],
  [SyntaxKind.BooleanKeyword, "boolean"],
  [SyntaxKind.FalseKeyword, "false"],
  /*
  [SyntaxKind.JSDocAllType, "*"],
  [SyntaxKind.JSDocUnknownType, "?"],
  */
  [SyntaxKind.NeverKeyword, "never"],
  [SyntaxKind.NullKeyword, "null"],
  [SyntaxKind.NumberKeyword, "number"],
  [SyntaxKind.ObjectKeyword, "object"],
  [SyntaxKind.StringKeyword, "string"],
  [SyntaxKind.SymbolKeyword, "symbol"],
  [SyntaxKind.ThisKeyword, "this"],
  [SyntaxKind.TrueKeyword, "true"],
  [SyntaxKind.UndefinedKeyword, "undefined"],
  [SyntaxKind.UnknownKeyword, "unknown"],
  [SyntaxKind.VoidKeyword, "void"],
]);

export function convertTypeNode(
  typeNode: TypeNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): TypeStructuresOrNull {
  /* A note about JSDocType nodes.

  For completeness, sure, we should have type structures for them.  But for all practical
  purposes they are _unreachable_.  ts-morph provides access to `JSDocType` nodes
  only via `JSDocTypeTag::getTypeExpression().getTypeNode()`.  The `JSDocTypeTag` extends
  `JSDocTag`, which we do have a built-in structure for from ts-morph... lacking any type information.

  This function is about converting type nodes.  In this case, we just don't have one.
  */

  if (Node.isLiteralTypeNode(typeNode)) {
    typeNode = typeNode.getFirstChildOrThrow();
  }

  const typeSyntaxKind: SyntaxKind = typeNode.getKind();

  // Sometimes we get keywords such as BooleanKeyword or UnknownKeyword.  The nodes returning these
  // are not TypeNode objects, but we deal with them as such anyway.
  switch (typeSyntaxKind) {
    case SyntaxKind.AnyKeyword:
      return LiteralTypeStructureImpl.get("any");
    case SyntaxKind.ArrayType: {
      const childStructure = convertTypeNode(
        (typeNode as ArrayTypeNode).getElementTypeNode(),
        consoleTrap,
        subStructureResolver,
      );
      if (!childStructure) return null;
      return new ArrayTypeStructureImpl(childStructure);
    }

    case SyntaxKind.BigIntKeyword:
      return LiteralTypeStructureImpl.get("bigint");
    case SyntaxKind.BooleanKeyword:
      return LiteralTypeStructureImpl.get("boolean");
    case SyntaxKind.ConditionalType:
      return convertConditionalTypeNode(
        typeNode as ConditionalTypeNode,
        consoleTrap,
        subStructureResolver,
      );
    case SyntaxKind.ConstructorType:
      return convertFunctionTypeNode(
        typeNode as ConstructorTypeNode,
        consoleTrap,
        subStructureResolver,
      );

    case SyntaxKind.ExpressionWithTypeArguments: {
      // class extends expressionWithTypeArguments

      const expressionNode = typeNode as ExpressionWithTypeArguments;
      const objectType = LiteralTypeStructureImpl.get(
        expressionNode.getExpression().getText(),
      );

      const childTypeNodes: readonly TypeNode[] =
        expressionNode.getTypeArguments();
      if (childTypeNodes.length === 0) return objectType;

      const parentStructure = new TypeArgumentedTypeStructureImpl(objectType);
      return convertAndAppendChildTypes<TypeArgumentedTypeStructureImpl>(
        childTypeNodes,
        parentStructure,
        consoleTrap,
        subStructureResolver,
      );
    }

    case SyntaxKind.FalseKeyword:
      return LiteralTypeStructureImpl.get("false");
    case SyntaxKind.FunctionType:
      return convertFunctionTypeNode(
        typeNode as FunctionTypeNode,
        consoleTrap,
        subStructureResolver,
      );
    case SyntaxKind.ImportType:
      return convertImportTypeNode(
        typeNode as ImportTypeNode,
        consoleTrap,
        subStructureResolver,
      );

    case SyntaxKind.IndexedAccessType: {
      const indexedAccessNode = typeNode as IndexedAccessTypeNode;
      const objectType: TypeStructuresOrNull = convertTypeNode(
        indexedAccessNode.getObjectTypeNode(),
        consoleTrap,
        subStructureResolver,
      );
      if (!objectType) return null;

      const indexType = convertTypeNode(
        indexedAccessNode.getIndexTypeNode(),
        consoleTrap,
        subStructureResolver,
      );
      if (!indexType) return null;

      return new IndexedAccessTypeStructureImpl(objectType, indexType);
    }

    case SyntaxKind.InferType: {
      const declaration = (typeNode as InferTypeNode).getTypeParameter();
      const subStructure = convertTypeParameterNode(
        declaration,
        subStructureResolver,
      );
      if (!subStructure) return null;

      return new InferTypeStructureImpl(subStructure);
    }

    case SyntaxKind.IntersectionType: {
      const parentStructure = new IntersectionTypeStructureImpl();
      return convertAndAppendChildTypes<IntersectionTypeStructureImpl>(
        (typeNode as IntersectionTypeNode).getTypeNodes(),
        parentStructure,
        consoleTrap,
        subStructureResolver,
      );
    }

    /*
    case SyntaxKind.JSDocAllType:
      return LiteralTypeStructureImpl.get("*");
    case SyntaxKind.JSDocUnknownType:
      return LiteralTypeStructureImpl.get("?");
    */

    case SyntaxKind.MappedType:
      return convertMappedTypeNode(
        typeNode as MappedTypeNode,
        consoleTrap,
        subStructureResolver,
      );
    case SyntaxKind.NamedTupleMember:
      return convertNamedTupleMemberNode(
        typeNode as NamedTupleMember,
        consoleTrap,
        subStructureResolver,
      );
    case SyntaxKind.NeverKeyword:
      return LiteralTypeStructureImpl.get("never");
    case SyntaxKind.NumberKeyword:
      return LiteralTypeStructureImpl.get("number");
    case SyntaxKind.NumericLiteral:
      return NumberTypeStructureImpl.get(
        (typeNode as unknown as NumericLiteral).getLiteralValue(),
      );
    case SyntaxKind.NullKeyword:
      return LiteralTypeStructureImpl.get("null");
    case SyntaxKind.ObjectKeyword:
      return LiteralTypeStructureImpl.get("object");
    case SyntaxKind.OptionalType: {
      const childTypeNode = convertTypeNode(
        (typeNode as OptionalTypeNode).getTypeNode(),
        consoleTrap,
        subStructureResolver,
      );
      if (!childTypeNode) return null;
      return new OptionalTypeStructureImpl(childTypeNode);
    }
    case SyntaxKind.ParenthesizedType: {
      const childStructure = convertTypeNode(
        (typeNode as ParenthesizedTypeNode).getTypeNode(),
        consoleTrap,
        subStructureResolver,
      );
      if (!childStructure) return null;
      return new ParenthesesTypeStructureImpl(childStructure);
    }
    case SyntaxKind.StringKeyword:
      return LiteralTypeStructureImpl.get("string");
    case SyntaxKind.StringLiteral:
      return StringTypeStructureImpl.get(
        (typeNode as unknown as StringLiteral).getLiteralText(),
      );
    case SyntaxKind.SymbolKeyword:
      return LiteralTypeStructureImpl.get("symbol");
    case SyntaxKind.RestType: {
      const structure = convertTypeNode(
        typeNode.getLastChildOrThrow(),
        consoleTrap,
        subStructureResolver,
      );
      if (!structure) return null;
      return prependPrefixOperator("...", structure);
    }
    case SyntaxKind.TemplateLiteralType:
      return convertTemplateLiteralTypeNode(
        typeNode as TemplateLiteralTypeNode,
        consoleTrap,
        subStructureResolver,
      );
    case SyntaxKind.ThisType:
      return LiteralTypeStructureImpl.get("this");
    case SyntaxKind.TrueKeyword:
      return LiteralTypeStructureImpl.get("true");

    case SyntaxKind.TupleType: {
      const parentStructure = new TupleTypeStructureImpl();
      return convertAndAppendChildTypes(
        (typeNode as TupleTypeNode).getElements(),
        parentStructure,
        consoleTrap,
        subStructureResolver,
      );
    }

    case SyntaxKind.TypeLiteral:
      return convertTypeElementMemberedNode(
        typeNode as TypeLiteralNode,
        consoleTrap,
        subStructureResolver,
      );
    case SyntaxKind.TypeOperator:
      return convertTypeOperatorNode(
        typeNode as TypeOperatorTypeNode,
        consoleTrap,
        subStructureResolver,
      );

    case SyntaxKind.TypePredicate: {
      const predicateNode = typeNode as TypePredicateNode;
      const parameterNode: Identifier | ThisTypeNode =
        predicateNode.getParameterNameNode();
      let parameterName: LiteralTypeStructureImpl;
      if (Node.isThisTypeNode(parameterNode)) {
        parameterName = LiteralTypeStructureImpl.get("this");
      } else {
        parameterName = LiteralTypeStructureImpl.get(parameterNode.getText());
      }

      const isType_node = predicateNode.getTypeNode();
      let isType_TypeStructure: TypeStructures | null = null;
      if (isType_node) {
        isType_TypeStructure = convertTypeNode(
          isType_node,
          consoleTrap,
          subStructureResolver,
        );
      }

      return new TypePredicateTypeStructureImpl(
        predicateNode.hasAssertsModifier(),
        parameterName,
        isType_TypeStructure,
      );
    }

    case SyntaxKind.TypeQuery: {
      const structureMaybeString = composeQualifiedName(
        (typeNode as TypeQueryNode).getExprName(),
      );
      const structure =
        typeof structureMaybeString === "string"
          ? LiteralTypeStructureImpl.get(structureMaybeString)
          : structureMaybeString;
      return prependPrefixOperator("typeof", structure);
    }

    case SyntaxKind.TypeReference: {
      // identifiers, type-argumented type nodes
      const refNode = typeNode as TypeReferenceNode;

      const objectTypeMaybeString = composeQualifiedName(refNode.getTypeName());
      const objectType =
        typeof objectTypeMaybeString === "string"
          ? LiteralTypeStructureImpl.get(objectTypeMaybeString)
          : objectTypeMaybeString;

      const childTypeNodes = refNode.getTypeArguments();
      if (childTypeNodes.length === 0) {
        return objectType;
      }

      const parentStructure = new TypeArgumentedTypeStructureImpl(objectType);
      return convertAndAppendChildTypes<TypeArgumentedTypeStructureImpl>(
        childTypeNodes,
        parentStructure,
        consoleTrap,
        subStructureResolver,
      );
    }

    case SyntaxKind.UndefinedKeyword:
      return LiteralTypeStructureImpl.get("undefined");

    case SyntaxKind.UnionType: {
      const parentStructure = new UnionTypeStructureImpl();
      return convertAndAppendChildTypes<UnionTypeStructureImpl>(
        (typeNode as UnionTypeNode).getTypeNodes(),
        parentStructure,
        consoleTrap,
        subStructureResolver,
      );
    }

    case SyntaxKind.UnknownKeyword:
      return LiteralTypeStructureImpl.get("unknown");
    case SyntaxKind.VoidKeyword:
      return LiteralTypeStructureImpl.get("void");

    // unsupported types mentioned earlier
    case SyntaxKind.JSDocAllType:
    case SyntaxKind.JSDocFunctionType:
    case SyntaxKind.JSDocNamepathType:
    case SyntaxKind.JSDocNonNullableType:
    case SyntaxKind.JSDocNullableType:
    case SyntaxKind.JSDocOptionalType:
    case SyntaxKind.JSDocSignature:
    case SyntaxKind.JSDocTypeExpression:
    case SyntaxKind.JSDocTypeLiteral:
    case SyntaxKind.JSDocUnknownType:
    case SyntaxKind.JSDocVariadicType:
    // fall through

    default:
      reportConversionFailure(
        "unsupported type node",
        typeNode,
        typeNode,
        consoleTrap,
      );
      return null;
  }
}
convertTypeNode satisfies TypeNodeToTypeStructure;

function convertConditionalTypeNode(
  condition: ConditionalTypeNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): ConditionalTypeStructureImpl | null {
  const checkType: TypeStructuresOrNull = convertTypeNode(
    condition.getCheckType(),
    consoleTrap,
    subStructureResolver,
  );
  if (!checkType) return null;

  const extendsType: TypeStructuresOrNull = convertTypeNode(
    condition.getExtendsType(),
    consoleTrap,
    subStructureResolver,
  );
  if (!extendsType) return null;

  const trueType: TypeStructuresOrNull = convertTypeNode(
    condition.getTrueType(),
    consoleTrap,
    subStructureResolver,
  );
  if (!trueType) return null;

  const falseType: TypeStructuresOrNull = convertTypeNode(
    condition.getFalseType(),
    consoleTrap,
    subStructureResolver,
  );
  if (!falseType) return null;

  return new ConditionalTypeStructureImpl({
    checkType,
    extendsType,
    trueType,
    falseType,
  });
}

function convertFunctionTypeNode(
  typeNode: FunctionTypeNode | ConstructorTypeNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): FunctionTypeStructureImpl | null {
  let typeParameterNodes: readonly TypeParameterDeclaration[];
  try {
    // https://github.com/dsherret/ts-morph/issues/1434
    typeParameterNodes = (
      typeNode as Pick<FunctionTypeNode, "getTypeParameters">
    ).getTypeParameters();
  } catch {
    typeParameterNodes = typeNode.getChildrenOfKind(SyntaxKind.TypeParameter);
  }

  const typeParameterStructures: TypeParameterDeclarationImpl[] = [];
  for (const declaration of typeParameterNodes.values()) {
    const subStructure = convertTypeParameterNode(
      declaration,
      subStructureResolver,
    );
    if (!subStructure) return null;
    typeParameterStructures.push(subStructure);
  }

  let restParameter: ParameterTypeStructureImpl | undefined = undefined;

  const parameterNodes: ParameterDeclaration[] = typeNode
    .getParameters()
    .slice();
  if (parameterNodes.length) {
    const lastParameter = parameterNodes[parameterNodes.length - 1];
    if (lastParameter.isRestParameter()) {
      parameterNodes.pop();
      restParameter = convertParameterNodeTypeNode(
        lastParameter,
        consoleTrap,
        subStructureResolver,
      );
    }
  }

  const parameterStructures: ParameterTypeStructureImpl[] = parameterNodes.map(
    (parameterNode) =>
      convertParameterNodeTypeNode(
        parameterNode,
        consoleTrap,
        subStructureResolver,
      ),
  );

  const returnTypeNode = typeNode.getReturnTypeNode();
  let returnTypeStructure: TypeStructures | undefined = undefined;
  if (returnTypeNode) {
    returnTypeStructure =
      convertTypeNode(returnTypeNode, consoleTrap, subStructureResolver) ??
      undefined;
  }

  const functionContext: FunctionTypeContext = {
    name: undefined,
    isConstructor: typeNode.getKind() === SyntaxKind.ConstructorType,
    typeParameters: typeParameterStructures,
    parameters: parameterStructures,
    restParameter,
    returnType: returnTypeStructure,
    writerStyle: FunctionWriterStyle.Arrow,
  };

  return new FunctionTypeStructureImpl(functionContext);
}

function convertTypeParameterNode(
  declaration: TypeParameterDeclaration,
  subStructureResolver: SubstructureResolver,
): TypeParameterDeclarationImpl | null {
  const subStructure = subStructureResolver(declaration);
  if (subStructure.kind !== StructureKind.TypeParameter) return null;

  return subStructure;
}

function convertParameterNodeTypeNode(
  node: ParameterDeclaration,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): ParameterTypeStructureImpl {
  const paramTypeNode = node.getTypeNode();
  let paramTypeStructure: TypeStructuresOrNull = null;
  if (paramTypeNode) {
    paramTypeStructure = convertTypeNode(
      paramTypeNode,
      consoleTrap,
      subStructureResolver,
    );
  }
  return new ParameterTypeStructureImpl(
    node.getName(),
    paramTypeStructure ?? undefined,
  );
}

function composeQualifiedName(
  entity: EntityName,
): string | QualifiedNameTypeStructureImpl {
  if (Node.isQualifiedName(entity)) {
    const leftStructure = composeQualifiedName(entity.getLeft());
    const rightTypeAsString = entity.getRight().getText();

    if (leftStructure instanceof QualifiedNameTypeStructureImpl) {
      leftStructure.childTypes.push(rightTypeAsString);
      return leftStructure;
    }

    return new QualifiedNameTypeStructureImpl([
      leftStructure,
      rightTypeAsString,
    ]);
  }

  return entity.getText();
}

function convertMappedTypeNode(
  mappedTypeNode: MappedTypeNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): MappedTypeStructureImpl | null {
  let parameterStructure: TypeParameterDeclarationImpl;
  {
    const typeParameterNode = mappedTypeNode.getTypeParameter();
    const structure = convertTypeParameterNode(
      typeParameterNode,
      subStructureResolver,
    );
    if (!structure) {
      return reportConversionFailure(
        "unsupported type parameter node",
        typeParameterNode,
        mappedTypeNode,
        consoleTrap,
      );
    }
    parameterStructure = structure;
  }

  const mappedStructure = new MappedTypeStructureImpl(parameterStructure);

  {
    let nameStructure: TypeStructures | undefined = undefined;
    const nameTypeNode = mappedTypeNode.getNameTypeNode();
    if (nameTypeNode) {
      nameStructure =
        convertTypeNode(nameTypeNode, consoleTrap, subStructureResolver) ??
        undefined;
    }

    if (nameStructure) mappedStructure.asName = nameStructure;
  }

  {
    let typeStructure: TypeStructures | undefined = undefined;
    const typeNode = mappedTypeNode.getTypeNode();
    if (typeNode) {
      typeStructure =
        convertTypeNode(typeNode, consoleTrap, subStructureResolver) ??
        undefined;
    }
    if (typeStructure) mappedStructure.type = typeStructure;
  }

  switch (mappedTypeNode.getReadonlyToken()?.getKind()) {
    case SyntaxKind.ReadonlyKeyword:
      mappedStructure.readonlyToken = "readonly";
      break;
    case SyntaxKind.PlusToken:
      mappedStructure.readonlyToken = "+readonly";
      break;
    case SyntaxKind.MinusToken:
      mappedStructure.readonlyToken = "-readonly";
      break;
  }

  switch (mappedTypeNode.getQuestionToken()?.getKind()) {
    case SyntaxKind.QuestionToken:
      mappedStructure.questionToken = "?";
      break;
    case SyntaxKind.PlusToken:
      mappedStructure.questionToken = "+?";
      break;
    case SyntaxKind.MinusToken:
      mappedStructure.questionToken = "-?";
      break;
  }

  return mappedStructure;
}

function convertTemplateLiteralTypeNode(
  templateNode: TemplateLiteralTypeNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): TemplateLiteralTypeStructureImpl | null {
  const headText = templateNode.getHead().getLiteralText();
  const spans: [TypeStructures, string][] = [];

  for (const childTypeNode of templateNode.getTemplateSpans()) {
    if (
      childTypeNode.getKind() !== SyntaxKind.TemplateLiteralTypeSpan ||
      childTypeNode.getChildCount() !== 2
    ) {
      return reportConversionFailure(
        "unsupported template span",
        childTypeNode,
        childTypeNode,
        consoleTrap,
      );
    }

    const [grandchildTypeNode, middleOrTailNode] = childTypeNode.getChildren();
    if (!Node.isLiteralLike(middleOrTailNode)) {
      return reportConversionFailure(
        "unsupported template middle or tail literal node",
        middleOrTailNode,
        childTypeNode,
        consoleTrap,
      );
    }

    let grandchildStructure: TypeStructures | null;
    if (Node.isTypeNode(grandchildTypeNode)) {
      grandchildStructure = convertTypeNode(
        grandchildTypeNode,
        consoleTrap,
        subStructureResolver,
      );
    } else {
      const kind: SyntaxKind = grandchildTypeNode.getKind();

      const keyword = LiteralKeywords.get(kind);
      if (keyword) {
        grandchildStructure = LiteralTypeStructureImpl.get(keyword);
      } else {
        return reportConversionFailure(
          "unsupported template middle or tail type node",
          grandchildTypeNode,
          childTypeNode,
          consoleTrap,
        );
      }
    }

    if (!grandchildStructure) return null;

    const literalText = middleOrTailNode.getLiteralText();
    spans.push([grandchildStructure, literalText]);
  }

  return new TemplateLiteralTypeStructureImpl(headText, spans);
}

function convertTypeElementMemberedNode(
  memberedTypeNode: TypeLiteralNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): MemberedObjectTypeStructureImpl | null {
  const structure = new MemberedObjectTypeStructureImpl();
  const members = memberedTypeNode.getMembers();
  for (const member of members) {
    const childStructure = subStructureResolver(member);
    if (!childStructure.kind) {
      return reportConversionFailure(
        "unknown member kind",
        member,
        memberedTypeNode,
        consoleTrap,
      );
    }

    switch (childStructure.kind) {
      case StructureKind.CallSignature:
        structure.callSignatures.push(childStructure);
        break;
      case StructureKind.ConstructSignature:
        structure.constructSignatures.push(childStructure);
        break;
      case StructureKind.GetAccessor:
        structure.getAccessors.push(childStructure);
        break;
      case StructureKind.IndexSignature:
        structure.indexSignatures.push(childStructure);
        break;
      case StructureKind.MethodSignature:
        structure.methods.push(childStructure);
        break;
      case StructureKind.PropertySignature:
        structure.properties.push(childStructure);
        break;
      case StructureKind.SetAccessor:
        structure.setAccessors.push(childStructure);
        break;
      default:
        return reportConversionFailure(
          "unable to convert member of TypeElementMemberedTypeNode",
          member,
          memberedTypeNode,
          consoleTrap,
        );
    }
  }

  return structure;
}

function convertTypeOperatorNode(
  typeNode: TypeOperatorTypeNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): PrefixOperatorsTypeStructureImpl | null {
  const structure = convertTypeNode(
    typeNode.getTypeNode(),
    consoleTrap,
    subStructureResolver,
  );
  if (!structure) return null;

  switch (typeNode.getOperator()) {
    case SyntaxKind.ReadonlyKeyword:
      return prependPrefixOperator("readonly", structure);

    case SyntaxKind.KeyOfKeyword:
      return prependPrefixOperator("keyof", structure);

    case SyntaxKind.UniqueKeyword:
      return prependPrefixOperator("unique", structure);

    // no other possibilities
    default:
      return null;
  }
}

function convertImportTypeNode(
  importTypeNode: ImportTypeNode,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): ImportTypeStructureImpl | null {
  const argStructure: TypeStructuresOrNull = convertTypeNode(
    importTypeNode.getArgument(),
    consoleTrap,
    subStructureResolver,
  );
  if (!argStructure) {
    return reportConversionFailure(
      "no arguments structure",
      importTypeNode,
      importTypeNode.getArgument(),
      consoleTrap,
    );
  }
  if (argStructure.kind !== TypeStructureKind.String) {
    return reportConversionFailure(
      "expected string arg structure",
      importTypeNode,
      importTypeNode.getArgument(),
      consoleTrap,
    );
  }

  const attrNodes: ImportAttributes | undefined =
    importTypeNode.getAttributes();
  let attrs: ImportAttributeImpl[];
  if (attrNodes) {
    const elementNodes: ImportAttribute[] = attrNodes.getElements();
    attrs = elementNodes.map((node) =>
      subStructureResolver(node),
    ) as ImportAttributeImpl[];
  } else {
    attrs = [];
  }

  const qualifierNode = importTypeNode.getQualifier();
  let qualifier:
    | LiteralTypeStructureImpl
    | QualifiedNameTypeStructureImpl
    | null;
  if (qualifierNode) {
    const qStructure: string | QualifiedNameTypeStructureImpl =
      composeQualifiedName(qualifierNode);
    if (typeof qStructure === "string")
      qualifier = LiteralTypeStructureImpl.get(qStructure);
    else qualifier = qStructure;
  } else {
    qualifier = null;
  }

  const importTypeStructure = new ImportTypeStructureImpl(
    argStructure,
    attrs,
    qualifier,
    [],
  );
  return convertAndAppendChildTypes<ImportTypeStructureImpl>(
    importTypeNode.getTypeArguments(),
    importTypeStructure,
    consoleTrap,
    subStructureResolver,
  );
}

function prependPrefixOperator(
  operator: PrefixUnaryOperator,
  typeStructure: TypeStructures,
): PrefixOperatorsTypeStructureImpl {
  if (typeStructure instanceof PrefixOperatorsTypeStructureImpl) {
    typeStructure.operators.unshift(operator);
    return typeStructure;
  }

  return new PrefixOperatorsTypeStructureImpl([operator], typeStructure);
}

function convertNamedTupleMemberNode(
  typeNode: NamedTupleMember,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): NamedTupleMemberTypeStructureImpl | null {
  const name: string = typeNode.getName();

  const isType_node = typeNode.getTypeNode();
  const isType_TypeStructure: TypeStructures | null = convertTypeNode(
    isType_node,
    consoleTrap,
    subStructureResolver,
  );
  if (!isType_TypeStructure) return null;

  const node = new NamedTupleMemberTypeStructureImpl(
    name,
    isType_TypeStructure,
  );
  if (typeNode.getDotDotDotToken()) {
    node.hasDotDotDotToken = true;
  }
  if (typeNode.hasQuestionToken()) {
    node.hasQuestionToken = true;
  }

  for (const docNode of typeNode.getJsDocs()) {
    const jsDoc = subStructureResolver(docNode);
    if (jsDoc.kind === StructureKind.JSDoc) node.docs.push(jsDoc);
  }

  return node;
}

function convertAndAppendChildTypes<
  StructureWithChildren extends TypeStructures & {
    childTypes: TypeStructures[];
  },
>(
  childTypeNodes: readonly TypeNode[],
  structureWithChildren: StructureWithChildren,
  consoleTrap: NodeToStructureConsole,
  subStructureResolver: SubstructureResolver,
): StructureWithChildren | null {
  const success = childTypeNodes.every((typeNode) => {
    const childStructure = convertTypeNode(
      typeNode,
      consoleTrap,
      subStructureResolver,
    );
    if (childStructure) {
      structureWithChildren.childTypes.push(childStructure);
      return true;
    }

    return false;
  });
  return success ? structureWithChildren : null;
}

function reportConversionFailure(
  prefixMessage: string,
  failingNode: Node,
  failingTypeNode: TypeNode,
  consoleTrap: NodeToStructureConsole,
): null {
  const pos = failingNode.getPos();
  const { line, column } = failingNode
    .getSourceFile()
    .getLineAndColumnAtPos(pos);

  consoleTrap(
    `${prefixMessage}: "${failingNode.getKindName()}" at line ${line}, column ${column}`,
    failingTypeNode,
  );
  return null;
}
