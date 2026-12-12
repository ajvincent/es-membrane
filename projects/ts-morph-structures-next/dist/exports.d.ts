import * as mixin_decorators from "mixin-decorators";
import {
  CallSignatureDeclarationStructure,
  ClassDeclarationStructure,
  ClassStaticBlockDeclarationStructure,
  CodeBlockWriter,
  ConstructorDeclarationOverloadStructure,
  ConstructorDeclarationStructure,
  ConstructSignatureDeclarationStructure,
  DecoratorStructure,
  EnumDeclarationStructure,
  EnumMemberStructure,
  ExportAssignmentStructure,
  ExportDeclarationStructure,
  ExportSpecifierStructure,
  FunctionDeclarationOverloadStructure,
  FunctionDeclarationStructure,
  GetAccessorDeclarationStructure,
  ImportAttributeStructure,
  ImportDeclarationStructure,
  ImportSpecifierStructure,
  IndexSignatureDeclarationStructure,
  InterfaceDeclarationStructure,
  JSDocStructure,
  JSDocTagStructure,
  JsxAttributeStructure,
  JsxElementStructure,
  JsxNamespacedNameStructure,
  JsxSelfClosingElementStructure,
  JsxSpreadAttributeStructure,
  KindedStructure,
  MethodDeclarationOverloadStructure,
  MethodDeclarationStructure,
  MethodSignatureStructure,
  ModuleDeclarationKind,
  ModuleDeclarationStructure,
  Node,
  OptionalKind,
  ParameterDeclarationStructure,
  PropertyAssignmentStructure,
  PropertyDeclarationStructure,
  PropertySignatureStructure,
  Scope,
  SetAccessorDeclarationStructure,
  ShorthandPropertyAssignmentStructure,
  SourceFileStructure,
  SpreadAssignmentStructure,
  StructureKind,
  Structures,
  TypeAliasDeclarationStructure,
  TypeParameterDeclarationStructure,
  TypeParameterVariance,
  VariableDeclarationKind,
  VariableDeclarationStructure,
  VariableStatementStructure,
  WriterFunction,
} from "ts-morph";
import { Simplify, Writable } from "type-fest";

/**
 * Bitwise flags to enable statement getter traps.
 */
declare enum ClassSupportsStatementsFlags {
  /** The initial value of a property. */
  PropertyInitializer = 1,
  /** Values for a class getter or class setter to mirror. */
  AccessorMirror = 2,
  /** Statements starting a statement purpose block. */
  HeadStatements = 4,
  /** Statements in a purpose block for a given property and class member. */
  BodyStatements = 8,
  /** Statements closing a statement purpose block. */
  TailStatements = 16,
  /** Statements starting a statement purpose block for the constructor. */
  ConstructorHeadStatements = 32,
  /** Statements in a purpose block for a given property on the constructor. */
  ConstructorBodyStatements = 64,
  /** Statements closing a statement purpose block for the constructor. */
  ConstructorTailStatements = 128,
}

declare enum ExpressionStructureKind {
  UnknownString = 1000999999,
  QualifiedName = 1001000000,
  Literal = 1001000001,
  Call = 1001000002,
  Parentheses = 1001000003,
  TypeArgumented = 1001000004,
  Array = 1001000005,
  Function = 1001000006,
  Primitive = 1001000007,
  Unary = 1001000008,
  Binary = 1001000009,
  Ternary = 1001000010,
  Object = 1001000011,
  Template = 1001000012,
}

declare enum FunctionWriterStyle {
  Arrow = "Arrow",
  Method = "Method",
  GetAccessor = "GetAccessor",
  SetAccessor = "SetAccessor",
}

declare enum KeywordStatementEnum {
  Break = "break",
  Continue = "continue",
  Debugger = "debugger",
  Empty = "",
}

declare enum StatementStructureKind {
  UnknownString = 1002000000,
  Comment = 1002000001,
  Keyword = 1002000002,
  Expression = 1002000003,
  Block = 1002000004,
  If = 1002000005,
  Switch = 1002000006,
  Case = 1002000007,
  While = 1002000008,
  Try = 1002000009,
  For = 1002000010,
  ForIn = 1002000011,
  ForOf = 1002000012,
  Label = 1002000013,
  ImportEquals = 1002000014,
  Module = 1002000015,
  With = 1002000016,
  NotEmitted = 1002000017,
  Labeled = 1002000018,
  /** @deprecated */
  UnknownWriter = 1002000019,
}

declare enum TypeStructureKind {
  Literal = 1000000000,
  String = 1000000001,
  Number = 1000000002,
  Writer = 1000000003,
  QualifiedName = 1000000004,
  Parentheses = 1000000005,
  PrefixOperators = 1000000006,
  Infer = 1000000007,
  Union = 1000000008,
  Intersection = 1000000009,
  Tuple = 1000000010,
  Array = 1000000011,
  Conditional = 1000000012,
  IndexedAccess = 1000000013,
  Mapped = 1000000014,
  TypeArgumented = 1000000015,
  Function = 1000000016,
  Parameter = 1000000017,
  TemplateLiteral = 1000000018,
  MemberedObject = 1000000019,
  Import = 1000000020,
  TypePredicate = 1000000021,
  NamedTupleMember = 1000000022,
  Optional = 1000000023,
}

type ArrayOrValue<T> = T | readonly T[];
type AugmentedStatementedStructures = TSMorphStatementedStructureImpls;
type AugmentedStatementStructures =
  | BlockStatementImpl
  | KeywordStatementImpl
  | UnknownStringStatementImpl
  | UnknownWriterStatementImpl
  | StatementStructureImpls;
type AugmentedStructures =
  | StructureImpls
  | TypeStructures
  | AugmentedStatementStructures
  | ExpressionStructures;
type ClassFieldStatement = string | WriterFunction | StatementStructureImpls;
type ClassMemberImpl =
  | ConstructorDeclarationImpl
  | GetAccessorDeclarationImpl
  | MethodDeclarationImpl
  | PropertyDeclarationImpl
  | SetAccessorDeclarationImpl;
type ClassMemberStructureImpls =
  | ClassStaticBlockDeclarationImpl
  | ConstructorDeclarationImpl
  | GetAccessorDeclarationImpl
  | MethodDeclarationImpl
  | PropertyDeclarationImpl
  | SetAccessorDeclarationImpl;
type ExpressionStructures =
  | LiteralExpressionImpl
  | QualifiedNameExpressionImpl
  | UnknownStringExpressionImpl;
type InterfaceMemberStructureImpls = TypeElementMemberStructureImpls;
type JsxStructureImpls =
  | JsxAttributeImpl
  | JsxElementImpl
  | JsxSelfClosingElementImpl
  | JsxSpreadAttributeImpl;
type NamedClassMemberImpl = Extract<
  ClassMemberImpl,
  {
    name: string;
  }
>;
type NamedTypeMemberImpl = Extract<
  TypeMemberImpl,
  {
    name: string;
  }
>;
/**
 * @param message - The failure message.
 * @param failingTypeNode - the type node we failed to resolve.
 */
type NodeToStructureConsole = (message: string, failingNode: Node) => void;
type NodeWithStructures = Node & {
  getStructure(): Structures;
};
type ObjectLiteralExpressionPropertyStructureImpls =
  | GetAccessorDeclarationImpl
  | MethodDeclarationImpl
  | PropertyAssignmentImpl
  | SetAccessorDeclarationImpl
  | ShorthandPropertyAssignmentImpl
  | SpreadAssignmentImpl;
type OmitWriter<T> = T extends (infer A)[]
  ? OmitWriter<A>[]
  : Exclude<T, WriterFunction>;
type OmitWriterFromFields<T extends object> = {
  [key in keyof T]: OmitWriter<T[key]>;
};
type PrefixUnaryOperator = "..." | "keyof" | "typeof" | "readonly" | "unique";
type ReadonlyTypeMembersMap = Simplify<
  ReadonlyMap<string, TypeMemberImpl> &
    Pick<TypeMembersMap, "arrayOfKind" | "clone" | "getAsKind">
>;
type StatementStructureImpls =
  | ClassDeclarationImpl
  | EnumDeclarationImpl
  | ExportAssignmentImpl
  | ExportDeclarationImpl
  | FunctionDeclarationImpl
  | ImportDeclarationImpl
  | InterfaceDeclarationImpl
  | ModuleDeclarationImpl
  | TypeAliasDeclarationImpl
  | VariableStatementImpl;
type stringOrWriterFunction = string | WriterFunction;
type stringWriterOrStatementImpl =
  | stringOrWriterFunction
  | StatementStructureImpls;
type StructureClassToJSON<T extends object> = Writable<
  Omit<
    OmitWriterFromFields<T>,
    "toJSON" | `${string}Structure` | `${string}Sequence`
  >
>;
type StructureImpls =
  | ClassMemberStructureImpls
  | ConstructorDeclarationOverloadImpl
  | DecoratorImpl
  | EnumMemberImpl
  | ExportSpecifierImpl
  | FunctionDeclarationOverloadImpl
  | ImportAttributeImpl
  | ImportSpecifierImpl
  | InterfaceMemberStructureImpls
  | JSDocImpl
  | JSDocTagImpl
  | JsxStructureImpls
  | MethodDeclarationOverloadImpl
  | ObjectLiteralExpressionPropertyStructureImpls
  | ParameterDeclarationImpl
  | SourceFileImpl
  | StatementStructureImpls
  | TypeParameterDeclarationImpl
  | VariableDeclarationImpl;
type TSMorphStatementedStructureImpls =
  | ClassStaticBlockDeclarationImpl
  | ConstructorDeclarationImpl
  | FunctionDeclarationImpl
  | GetAccessorDeclarationImpl
  | MethodDeclarationImpl
  | ModuleDeclarationImpl
  | SetAccessorDeclarationImpl
  | SourceFileImpl;
type TypeElementMemberStructureImpls =
  | CallSignatureDeclarationImpl
  | ConstructSignatureDeclarationImpl
  | IndexSignatureDeclarationImpl
  | MethodSignatureImpl
  | PropertySignatureImpl;
type TypeMemberImpl =
  | CallSignatureDeclarationImpl
  | ConstructSignatureDeclarationImpl
  | GetAccessorDeclarationImpl
  | IndexSignatureDeclarationImpl
  | MethodSignatureImpl
  | PropertySignatureImpl
  | SetAccessorDeclarationImpl;
type TypeStructures =
  | ArrayTypeStructureImpl
  | ConditionalTypeStructureImpl
  | FunctionTypeStructureImpl
  | ImportTypeStructureImpl
  | IndexedAccessTypeStructureImpl
  | InferTypeStructureImpl
  | IntersectionTypeStructureImpl
  | LiteralTypeStructureImpl
  | MappedTypeStructureImpl
  | MemberedObjectTypeStructureImpl
  | NamedTupleMemberTypeStructureImpl
  | NumberTypeStructureImpl
  | OptionalTypeStructureImpl
  | ParameterTypeStructureImpl
  | ParenthesesTypeStructureImpl
  | PrefixOperatorsTypeStructureImpl
  | QualifiedNameTypeStructureImpl
  | StringTypeStructureImpl
  | TemplateLiteralTypeStructureImpl
  | TupleTypeStructureImpl
  | TypeArgumentedTypeStructureImpl
  | TypePredicateTypeStructureImpl
  | UnionTypeStructureImpl
  | WriterTypeStructureImpl;
type TypeStructuresOrNull = TypeStructures | null;

interface AbstractableNodeStructureClassIfc {
  isAbstract: boolean;
}

/**
 * A value for getters and setters of a class to reflect.
 *
 * @remarks
 * To run these methods, `this.supportsStatementsFlags & ClassSupportsStatementsFlags.AccessorMirror` must be non-zero.
 */
interface AccessorMirrorGetter {
  /**
   * @param key - Describing the getter or setter to implement.  `statementGroupKey` will be `ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY`.
   * @returns true for a match against the key.
   */
  filterAccessorMirror(key: MemberedStatementsKey): boolean;
  /**
   * @param key - Describing the getter or setter to implement.  `statementGroupKey` will be `ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY`.
   * @returns the value to write for the getter and/or setter to mirror.
   */
  getAccessorMirror(
    key: MemberedStatementsKey,
  ): stringWriterOrStatementImpl | undefined;
}

/** A description of the exports to add. */
interface AddExportContext {
  /** This could be an absolute path, or a package import like "ts-morph-structures". */
  pathToExportedModule: string;
  /** The names to add to the import.  Pass an empty array for "*". */
  exportNames: readonly string[];
  /** True if the import is the default.  exportNames will then be the default export name. */
  isDefaultExport: boolean;
  /** True if the export names are types only. */
  isType: boolean;
}

/** A description of the imports to add. */
interface AddImportContext {
  /** This could be an absolute path, or a package import like "ts-morph-structures". */
  pathToImportedModule: string;
  /**
   * True if `this.pathToImportedModule` represents a package import.
   * False if the imported module path should be relative to the
   * manager's absolute path in generated code.
   */
  isPackageImport: boolean;
  /** The names to add to the import.  Pass an empty array for "*". */
  importNames: readonly string[];
  /** True if the import is the default.  importNames will then be the default import. */
  isDefaultImport: boolean;
  /** True if the import names are types only. */
  isTypeOnly: boolean;
}

interface AmbientableNodeStructureClassIfc {
  hasDeclareKeyword: boolean;
}

interface AsyncableNodeStructureClassIfc {
  isAsync: boolean;
}

interface CallSignatureDeclarationStructureClassIfc {
  readonly kind: StructureKind.CallSignature;
}

interface ClassAbstractMemberQuestion {
  isAbstract(
    kind: Exclude<ClassMemberImpl, ConstructorDeclarationImpl>["kind"],
    memberName: string,
  ): boolean;
}

interface ClassAsyncMethodQuestion {
  isAsync(isStatic: boolean, methodName: string): boolean;
}

/**
 * Statements in a statement purpose block for a particular property and function.
 *
 * @remarks
 * To run these methods, `this.supportsStatementsFlags & ClassSupportsStatementsFlags.BodyStatements` must be non-zero.
 */
interface ClassBodyStatementsGetter {
  /**
   * @param key - The membered statement key.
   * @returns true for a match against the key.
   */
  filterBodyStatements(key: MemberedStatementsKey): boolean;
  /**
   * @param key - The membered statement key.
   * @returns statements to insert for the given field key and statement group key.
   */
  getBodyStatements(
    key: MemberedStatementsKey,
  ): readonly stringWriterOrStatementImpl[];
}

interface ClassDeclarationStructureClassIfc {
  readonly kind: StructureKind.Class;
  readonly ctors: ConstructorDeclarationImpl[];
  extends?: stringOrWriterFunction;
  extendsStructure: TypeStructures | undefined;
  readonly getAccessors: GetAccessorDeclarationImpl[];
  readonly implements: stringOrWriterFunction[];
  readonly implementsSequence: TypeStructures[];
  readonly methods: MethodDeclarationImpl[];
  readonly properties: PropertyDeclarationImpl[];
  readonly setAccessors: SetAccessorDeclarationImpl[];
  readonly staticBlocks: ClassStaticBlockDeclarationImpl[];
}

interface ClassDeclarationWithImplementsTypeStructures {
  implementsSequence: TypeStructureSequence;
  implements: stringOrWriterFunction[];
}

interface ClassGeneratorMethodQuestion {
  isGenerator(isStatic: boolean, methodName: string): boolean;
}

/**
 * Statements at the start of a statement purpose block.
 *
 * @remarks
 * To run these methods, `this.supportsStatementsFlags & ClassSupportsStatementsFlags.HeadStatements` must be non-zero.
 */
interface ClassHeadStatementsGetter {
  /**
   * @param key - The membered statement key.  `fieldKey` will be `ClassFieldStatementsMap.FIELD_HEAD_SUPER_CALL`.
   * @returns true for a match against the key.
   */
  filterHeadStatements(key: MemberedStatementsKey): boolean;
  /**
   * @param key - The membered statement key.  `fieldKey` will be `ClassFieldStatementsMap.FIELD_HEAD_SUPER_CALL`.
   * @returns statements to insert before other statements in the purpose block.
   */
  getHeadStatements(
    key: MemberedStatementsKey,
  ): readonly stringWriterOrStatementImpl[];
}

interface ClassScopeMemberQuestion {
  getScope(
    isStatic: boolean,
    kind: ClassMemberImpl["kind"],
    memberName: string,
  ): Scope | undefined;
}

/**
 * Traps for getting statements, based on a `MemberedStatementsKey`.
 */
interface ClassStatementsGetter
  extends
    Partial<PropertyInitializerGetter>,
    Partial<AccessorMirrorGetter>,
    Partial<ClassHeadStatementsGetter>,
    Partial<ClassBodyStatementsGetter>,
    Partial<ClassTailStatementsGetter>,
    Partial<ConstructorHeadStatementsGetter>,
    Partial<ConstructorBodyStatementsGetter>,
    Partial<ConstructorTailStatementsGetter> {
  /** A human-readable string for debugging. */
  keyword: readonly string;
  /**
   * Bitwise flags to determine which statement getter traps are active.
   * @see ClassSupportsStatementsFlags
   */
  supportsStatementsFlags: readonly number;
}

interface ClassStaticBlockDeclarationStructureClassIfc {
  readonly kind: StructureKind.ClassStaticBlock;
}

/**
 * Statements at the end of a statement purpose block.
 *
 * @remarks
 * To run these methods, `this.supportsStatementsFlags & ClassSupportsStatementsFlags.TailStatements` must be non-zero.
 */
interface ClassTailStatementsGetter {
  /**
   * @param key - The membered statement key.  `fieldKey` will be `ClassFieldStatementsMap.FIELD_TAIL_FINAL_RETURN`.
   * @returns true for a match against the key.
   */
  filterTailStatements(key: MemberedStatementsKey): boolean;
  /**
   * @param key - The membered statement key.  `fieldKey` will be `ClassFieldStatementsMap.FIELD_TAIL_FINAL_RETURN`.
   * @returns statements to insert after other statements in the purpose block.
   */
  getTailStatements(
    key: MemberedStatementsKey,
  ): readonly stringWriterOrStatementImpl[];
}

interface ConditionalTypeStructureParts {
  checkType: TypeStructures;
  extendsType: TypeStructures;
  trueType: TypeStructures;
  falseType: TypeStructures;
}

/**
 * Statements in a statement purpose block for a particular property in the constructor.
 *
 * @remarks
 * To run these methods, `this.supportsStatementsFlags & ClassSupportsStatementsFlags.ConstructorBodyStatements` must be non-zero.
 */
interface ConstructorBodyStatementsGetter {
  /**
   * @param key - The membered statement key.  `statementGroupKey` will be "constructor".
   * @returns true for a match against the key.
   */
  filterCtorBodyStatements(key: MemberedStatementsKey): boolean;
  /**
   * @param key - The membered statement key.  `statementGroupKey` will be "constructor".
   * @returns statements to insert for the given field key and statement group key.
   */
  getCtorBodyStatements(
    key: MemberedStatementsKey,
  ): readonly stringWriterOrStatementImpl[];
}

interface ConstructorDeclarationOverloadStructureClassIfc {
  readonly kind: StructureKind.ConstructorOverload;
}

interface ConstructorDeclarationStructureClassIfc {
  readonly kind: StructureKind.Constructor;
  readonly overloads: ConstructorDeclarationOverloadImpl[];
}

/**
 * Statements at the start of a constructor's statement purpose block.
 *
 * @remarks
 * To run these methods, `this.supportsStatementsFlags & ClassSupportsStatementsFlags.ConstructorHeadStatements` must be non-zero.
 */
interface ConstructorHeadStatementsGetter {
  /**
   * @param key - The membered statement key.  `fieldKey` will be `ClassFieldStatementsMap.FIELD_HEAD_SUPER_CALL`.  `statementGroupKey` will be "constructor".
   * @returns true for a match against the key.
   */
  filterCtorHeadStatements(key: MemberedStatementsKey): boolean;
  /**
   * @param key - The membered statement key.  `fieldKey` will be `ClassFieldStatementsMap.FIELD_HEAD_SUPER_CALL`.  `statementGroupKey` will be "constructor".
   * @returns statements to insert before other statements in the purpose block.
   */
  getCtorHeadStatements(
    key: MemberedStatementsKey,
  ): readonly stringWriterOrStatementImpl[];
}

/**
 * Statements at the end of a constructor's statement purpose block.
 *
 * @remarks
 * To run these methods, `this.supportsStatementsFlags & ClassSupportsStatementsFlags.ConstructorTailStatements` must be non-zero.
 */
interface ConstructorTailStatementsGetter {
  /**
   * @param key - The membered statement key.  `fieldKey` will be `ClassFieldStatementsMap.FIELD_TAIL_FINAL_RETURN`.  `statementGroupKey` will be "constructor".
   * @returns true for a match against the key.
   */
  filterCtorTailStatements(key: MemberedStatementsKey): boolean;
  /**
   * @param key - The membered statement key.  `fieldKey` will be `ClassFieldStatementsMap.FIELD_TAIL_FINAL_RETURN`.  `statementGroupKey` will be "constructor".
   * @returns statements to insert before other statements in the purpose block.
   */
  getCtorTailStatements(
    key: MemberedStatementsKey,
  ): readonly stringWriterOrStatementImpl[];
}

interface ConstructSignatureDeclarationStructureClassIfc {
  readonly kind: StructureKind.ConstructSignature;
}

/** A string message and a type node. */
interface ConversionFailureMessage {
  message: string;
  failingNode: Node;
}

interface DecoratableNodeStructureClassIfc {
  readonly decorators: DecoratorImpl[];
}

interface DecoratorStructureClassIfc {
  readonly kind: StructureKind.Decorator;
  /**
   * Arguments for a decorator factory.
   * @remarks Provide an empty array to make the structure a decorator factory.
   */
  readonly arguments: stringOrWriterFunction[];
  readonly typeArguments: string[];
}

interface EnumDeclarationStructureClassIfc {
  readonly kind: StructureKind.Enum;
  isConst: boolean;
  readonly members: EnumMemberImpl[];
}

interface EnumMemberStructureClassIfc {
  readonly kind: StructureKind.EnumMember;
  /** Convenience property for setting the initializer. */
  value?: number | string;
}

interface ExclamationTokenableNodeStructureClassIfc {
  hasExclamationToken: boolean;
}

interface ExportableNodeStructureClassIfc {
  isDefaultExport: boolean;
  isExported: boolean;
}

interface ExportAssignmentStructureClassIfc {
  readonly kind: StructureKind.ExportAssignment;
  expression: stringOrWriterFunction;
  isExportEquals: boolean;
}

interface ExportDeclarationStructureClassIfc {
  readonly kind: StructureKind.ExportDeclaration;
  attributes?: ImportAttributeImpl[];
  isTypeOnly: boolean;
  moduleSpecifier?: string;
  readonly namedExports: (ExportSpecifierImpl | stringOrWriterFunction)[];
  namespaceExport?: string;
}

interface ExportSpecifierStructureClassIfc {
  readonly kind: StructureKind.ExportSpecifier;
  alias?: string;
  isTypeOnly: boolean;
}

interface FunctionDeclarationOverloadStructureClassIfc {
  readonly kind: StructureKind.FunctionOverload;
}

interface FunctionDeclarationStructureClassIfc {
  readonly kind: StructureKind.Function;
  readonly overloads: FunctionDeclarationOverloadImpl[];
}

interface FunctionTypeContext {
  name: string | undefined;
  isConstructor: boolean;
  typeParameters: TypeParameterDeclarationImpl[];
  parameters: ParameterTypeStructureImpl[];
  restParameter: ParameterTypeStructureImpl | undefined;
  returnType: TypeStructures | undefined;
  writerStyle: FunctionWriterStyle;
}

interface GeneratorableNodeStructureClassIfc {
  isGenerator: boolean;
}

interface GetAccessorDeclarationStructureClassIfc {
  readonly kind: StructureKind.GetAccessor;
  isStatic: boolean;
}

interface ImportAttributeStructureClassIfc {
  readonly kind: StructureKind.ImportAttribute;
  /** Expression value. Quote this when providing a string. */
  value: string;
}

interface ImportDeclarationStructureClassIfc {
  readonly kind: StructureKind.ImportDeclaration;
  attributes?: ImportAttributeImpl[];
  defaultImport?: string;
  isTypeOnly: boolean;
  moduleSpecifier: string;
  readonly namedImports: (ImportSpecifierImpl | stringOrWriterFunction)[];
  namespaceImport?: string;
}

interface ImportSpecifierStructureClassIfc {
  readonly kind: StructureKind.ImportSpecifier;
  alias?: string;
  isTypeOnly: boolean;
}

interface IndexSignatureDeclarationStructureClassIfc {
  readonly kind: StructureKind.IndexSignature;
  keyName?: string;
  keyType?: string;
  keyTypeStructure: TypeStructures | undefined;
}

interface IndexSignatureResolver {
  resolveIndexSignature(signature: IndexSignatureDeclarationImpl): string[];
}

interface InitializerExpressionableNodeStructureClassIfc {
  initializer?: stringOrWriterFunction;
}

interface InnerTypeElement<OuterType> {
  [GET_OUTER_TYPE](): OuterType;
}

interface InsertedMemberKey {
  readonly isFieldStatic: boolean;
  readonly fieldType:
    | PropertySignatureImpl
    | GetAccessorDeclarationImpl
    | SetAccessorDeclarationImpl;
  readonly isGroupStatic: boolean;
  readonly groupType:
    | GetAccessorDeclarationImpl
    | SetAccessorDeclarationImpl
    | MethodSignatureImpl
    | "constructor"
    | "(initializer or property reference)";
}

interface InterfaceDeclarationStructureClassIfc {
  readonly kind: StructureKind.Interface;
  readonly callSignatures: CallSignatureDeclarationImpl[];
  readonly constructSignatures: ConstructSignatureDeclarationImpl[];
  readonly extends: stringOrWriterFunction[];
  readonly extendsSequence: TypeStructures[];
  readonly getAccessors: GetAccessorDeclarationImpl[];
  readonly indexSignatures: IndexSignatureDeclarationImpl[];
  readonly methods: MethodSignatureImpl[];
  readonly properties: PropertySignatureImpl[];
  readonly setAccessors: SetAccessorDeclarationImpl[];
}

interface InterfaceDeclarationWithExtendsTypeStructures {
  extendsSequence: TypeStructureSequence;
  extends: stringOrWriterFunction[];
}

interface JSDocableNodeStructureClassIfc {
  readonly docs: (JSDocImpl | string)[];
}

interface JSDocStructureClassIfc {
  readonly kind: StructureKind.JSDoc;
  /**
   * The description of the JS doc.
   * @remarks To force this to be multi-line, add a newline to the front of the string.
   */
  description?: stringOrWriterFunction;
  /** JS doc tags (ex. `&#64;param value - Some description.`). */
  readonly tags: JSDocTagImpl[];
}

interface JSDocTagStructureClassIfc {
  readonly kind: StructureKind.JSDocTag;
  /** The name for the JS doc tag that comes after the "at" symbol. */
  tagName: string;
  /** The text that follows the tag name. */
  text?: stringOrWriterFunction;
}

interface JsxAttributeStructureClassIfc {
  readonly kind: StructureKind.JsxAttribute;
  initializer?: string;
  name: JsxNamespacedNameStructure | string;
}

interface JsxElementStructureClassIfc {
  readonly kind: StructureKind.JsxElement;
  readonly attributes: (JsxAttributeImpl | JsxSpreadAttributeImpl)[];
  bodyText?: string;
  readonly children: (JsxElementImpl | JsxSelfClosingElementImpl)[];
}

interface JsxSelfClosingElementStructureClassIfc {
  readonly kind: StructureKind.JsxSelfClosingElement;
  readonly attributes: (JsxAttributeImpl | JsxSpreadAttributeImpl)[];
}

interface JsxSpreadAttributeStructureClassIfc {
  readonly kind: StructureKind.JsxSpreadAttribute;
  expression: string;
}

interface KindedExpressionStructure<
  TKind extends ExpressionStructureKind,
> extends NodeWriter {
  readonly kind: TKind;
}

interface KindedStatementStructure<
  TKind extends StatementStructureKind,
> extends NodeWriter {
  readonly kind: TKind;
}

interface KindedTypeStructure<
  TKind extends TypeStructureKind,
> extends NodeWriter {
  readonly kind: TKind;
}

interface MemberedStatementsKey {
  readonly fieldKey: string;
  readonly statementGroupKey: string;
  readonly purpose: string;
  readonly isFieldStatic: boolean;
  readonly fieldType: TypeMemberImpl | undefined;
  readonly isGroupStatic: boolean;
  readonly groupType: TypeMemberImpl | undefined;
}

interface MethodDeclarationOverloadStructureClassIfc {
  readonly kind: StructureKind.MethodOverload;
  isStatic: boolean;
}

interface MethodDeclarationStructureClassIfc {
  readonly kind: StructureKind.Method;
  isStatic: boolean;
  readonly overloads: MethodDeclarationOverloadImpl[];
}

interface MethodSignatureStructureClassIfc {
  readonly kind: StructureKind.MethodSignature;
}

interface ModuleDeclarationStructureClassIfc {
  readonly kind: StructureKind.Module;
  /**
   * The module declaration kind.
   *
   * @remarks Defaults to "namespace".
   */
  declarationKind?: ModuleDeclarationKind;
}

interface NameableNodeStructureClassIfc {
  name?: string;
}

interface NamedNodeStructureClassIfc {
  name: string;
}

interface NodeWriter {
  writerFunction: WriterFunction;
}

interface OverrideableNodeStructureClassIfc {
  hasOverrideKeyword: boolean;
}

interface ParameterDeclarationStructureClassIfc {
  readonly kind: StructureKind.Parameter;
  isRestParameter: boolean;
}

interface ParameteredNodeStructureClassIfc {
  readonly parameters: ParameterDeclarationImpl[];
}

interface PropertyAssignmentStructureClassIfc {
  readonly kind: StructureKind.PropertyAssignment;
  initializer: stringOrWriterFunction;
}

interface PropertyDeclarationStructureClassIfc {
  readonly kind: StructureKind.Property;
  hasAccessorKeyword: boolean;
  isStatic: boolean;
}

/**
 * For the initial value of a property.
 *
 * @remarks
 * To run these methods, `this.supportsStatementsFlags & ClassSupportsStatementsFlags.PropertyInitializer` must be non-zero.
 */
interface PropertyInitializerGetter {
  /**
   * @param key - The property description key.  `statementGroupKey` will be `ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY`.
   * @returns true for a match against the key.
   */
  filterPropertyInitializer(key: MemberedStatementsKey): boolean;
  /**
   * @param key - The property description key.  `statementGroupKey` will be `ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY`.
   * @returns the value to write for the property initializer.
   */
  getPropertyInitializer(
    key: MemberedStatementsKey,
  ): stringWriterOrStatementImpl | undefined;
}

interface PropertySignatureStructureClassIfc {
  readonly kind: StructureKind.PropertySignature;
}

interface QuestionTokenableNodeStructureClassIfc {
  hasQuestionToken: boolean;
}

interface ReadonlyableNodeStructureClassIfc {
  isReadonly: boolean;
}

interface ReturnTypedNodeStructureClassIfc {
  returnType?: stringOrWriterFunction;
  returnTypeStructure: TypeStructures | undefined;
}

interface ReturnTypedNodeTypeStructure {
  returnTypeStructure: TypeStructures | undefined;
  returnType: stringOrWriterFunction | undefined;
}

interface RootStructureWithConvertFailures<
  TKind extends StructureKind = StructureKind,
> {
  rootStructure: Extract<StructureImpls, KindedStructure<TKind>>;
  failures: readonly ConversionFailureMessage[];
}

interface ScopedNodeStructureClassIfc {
  scope?: Scope;
}

interface SetAccessorDeclarationStructureClassIfc {
  readonly kind: StructureKind.SetAccessor;
  isStatic: boolean;
}

interface ShorthandPropertyAssignmentStructureClassIfc {
  readonly kind: StructureKind.ShorthandPropertyAssignment;
}

interface SourceFileStructureClassIfc {
  readonly kind: StructureKind.SourceFile;
}

interface SpreadAssignmentStructureClassIfc {
  readonly kind: StructureKind.SpreadAssignment;
  expression: stringOrWriterFunction;
}

interface StatementedNodeStructureClassIfc {
  readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
  readonly statementsSequence: AugmentedStatementStructures[];
}

interface StructureClassIfc {
  /** Leading comments or whitespace. */
  readonly leadingTrivia: stringOrWriterFunction[];
  /** Trailing comments or whitespace. */
  readonly trailingTrivia: stringOrWriterFunction[];
}

interface TypeAliasDeclarationStructureClassIfc {
  readonly kind: StructureKind.TypeAlias;
  type: stringOrWriterFunction;
  typeStructure: TypeStructures | undefined;
}

interface TypedNodeStructureClassIfc {
  type?: stringOrWriterFunction;
  typeStructure: TypeStructures | undefined;
}

interface TypedNodeTypeStructure {
  typeStructure: TypeStructures | undefined;
  type: stringOrWriterFunction | undefined;
}

interface TypeParameterDeclarationStructureClassIfc {
  readonly kind: StructureKind.TypeParameter;
  constraint?: stringOrWriterFunction;
  constraintStructure: TypeStructures | undefined;
  default?: stringOrWriterFunction;
  defaultStructure: TypeStructures | undefined;
  isConst: boolean;
  variance?: TypeParameterVariance;
}

interface TypeParameteredNodeStructureClassIfc {
  readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
}

interface TypeParameterWithTypeStructures {
  constraintStructure: TypeStructures | undefined;
  constraint: stringOrWriterFunction | undefined;
  defaultStructure: TypeStructures | undefined;
  default: stringOrWriterFunction | undefined;
}

interface VariableDeclarationStructureClassIfc {
  readonly kind: StructureKind.VariableDeclaration;
}

interface VariableStatementStructureClassIfc {
  readonly kind: StructureKind.VariableStatement;
  declarationKind?: VariableDeclarationKind;
  readonly declarations: VariableDeclarationImpl[];
}

declare const BUILD_ARRAY_WRAPPER: unique symbol;
declare const CONVERT_OUTER_TO_INNER: unique symbol;
declare const COPY_FIELDS: unique symbol;
declare const DEREGISTER_WRITER: unique symbol;
declare const GET_OUTER_TYPE: unique symbol;
declare const REPLACE_WRITER_WITH_STRING: unique symbol;
declare const STRUCTURE_CHILDREN: unique symbol;
declare const WRITE_BETWEEN_TRIVIA: unique symbol;
declare const WRITE_STATEMENTS_SEQUENCE: unique symbol;
declare const WRITER_FUNCTION_KEY: unique symbol;
/**
 * Iterates over the children of a structure (or type structure), or the elements of an array of structures and type structures.
 * @param structureOrArray - Structure or array of structures to iterate over.
 * @param callback - Callback to do on each structure, until the callback returns a truthy result.
 * @returns the first truthy result from the callback.
 * @see {@link https://ts-morph.com/manipulation/structures#codeforeachstructurechildcode}
 */
declare function forEachAugmentedStructureChild<TStructure>(
  structureOrArray: ArrayOrValue<AugmentedStructures>,
  callback: (child: AugmentedStructures) => TStructure | void,
): TStructure | undefined;
/**
 * Get a structure for a node, with type structures installed throughout its descendants.
 * @param rootNode - The node to start from.
 * @param userConsole - a callback for conversion failures.
 * @param assertNoFailures - if true, assert there are no conversion failures.
 * @returns the root structure, the root node, and any failures during recursion.
 */
declare function getAugmentedStructure(
  rootNode: NodeWithStructures,
  userConsole: NodeToStructureConsole,
  assertNoFailures: boolean,
): RootStructureWithConvertFailures;
/**
 * Get a structure for a node, with type structures installed throughout its descendants.
 * @param rootNode - The node to start from.
 * @param userConsole - a callback for conversion failures.
 * @param assertNoFailures - if true, assert there are no conversion failures.
 * @param kind - the expected structure kind to retrieve.
 * @returns the root structure, the root node, and any failures during recursion.
 */
declare function getAugmentedStructure<TKind extends StructureKind>(
  rootNode: NodeWithStructures,
  userConsole: NodeToStructureConsole,
  assertNoFailures: boolean,
  kind: TKind,
): RootStructureWithConvertFailures<TKind>;
declare function isClassMemberStructure(
  structure: AugmentedStructures,
): structure is ClassMemberStructureImpls;
declare function isExpressionStructure(
  structure: AugmentedStructures,
): structure is ExpressionStructures;
declare function isJsxStructure(
  structure: AugmentedStructures,
): structure is JsxStructureImpls;
declare function isObjectLiteralExpressionPropertyStructure(
  structure: AugmentedStructures,
): structure is ObjectLiteralExpressionPropertyStructureImpls;
declare function isStatementedStructure(
  structure: AugmentedStructures,
): structure is AugmentedStatementedStructures;
declare function isStatementStructure(
  structure: AugmentedStructures,
): structure is AugmentedStatementStructures;
declare function isTSMorphStatementedStructure(
  structure: AugmentedStructures,
): structure is TSMorphStatementedStructureImpls;
declare function isTypeElementMemberStructure(
  structure: AugmentedStructures,
): structure is TypeElementMemberStructureImpls;
declare function parseLiteralType(type: string): TypeStructures;
declare function VoidNodeToStructureConsole(
  message: string,
  failingNode: Node,
): void;

/**
 * This is a map for specifying statements across several class members for a single class field.
 *
 * For example, a field may require statements for:
 * - defining a getter and/or a setter
 * - initializing in a constructor
 * - implementing a .toJSON() method
 *
 * The field name specifies which field the statements are about.
 * The statement group specifies where the statements go (what method, or an initializer).
 *
 * Special field keys:
 * ClassFieldStatementsMap.FIELD_HEAD_SUPER_CALL:
 *   These statements will appear at the head of the statement block.
 * ClassFieldStatementsMap.FIELD_TAIL_FINAL_RETURN:
 *   These statements will appear at the tail of the statement block.
 *
 * Special statement group keys:
 * ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY:
 *   This represents an initializer for a property, or a value reference for a getter or setter.
 *   Field keys will have `get ` or `set ` stripped from them for this group key.
 *   Statement arrays for this group key should contain exactly one statement, and should be just a string.
 *
 * @example
 * ```typescript
 * map.set("foo", ClassFieldStatementsMap.GROUP_INITIALIZER_OR_PROPERTY, ['this.#foo.value']);
 * map.set("foo", "toJSON", ["rv.foo = this.foo;"]);
 * // ...
 * map.set(ClassFieldsStatementsMap.FIELD_HEAD_SUPER_CALL, "toJSON", ["const rv = super.toJSON();"]);
 * map.set(ClassFieldsStatementsMap.FIELD_TAIL_FINAL_RETURN, "toJSON", ["return rv;"]);
 *
 * Array.from(map.groupStatementsMap("toJSON")!.values())
 * // [["const rv = super.toJSON();"], ["rv.foo = this.foo;"], ["return rv;"]];
 * ```
 */
declare class ClassFieldStatementsMap {
  #private;
  /** A special field name for the start of a function. */
  static readonly FIELD_HEAD_SUPER_CALL = "(super call)";
  /** A special field name for the end of a function. */
  static readonly FIELD_TAIL_FINAL_RETURN = "(final return)";
  static readonly GROUP_INITIALIZER_OR_PROPERTY =
    "(initializer or property reference)";
  purposeKey?: string;
  regionName?: string;
  isBlockStatement: boolean;
  [Symbol.toStringTag]: string;
  constructor(iterable?: [string, string, ClassFieldStatement[]][]);
  /**
   * The number of elements in this collection.
   * @returns The element count.
   */
  get size(): number;
  static normalizeKeys(
    fieldName: string,
    statementGroup: string,
  ): [string, string];
  /** A convenience sorting function for fields. */
  static fieldComparator(a: string, b: string): number;
  /**
   * Clear the collection.
   */
  clear(): void;
  /**
   * Delete an element from the collection by the given key sequence.
   *
   * @param fieldName - The class field name for the statements.
   * @param statementGroup - The statement group owning the statements.
   * @returns True if we found the statements and deleted it.
   */
  delete(fieldName: string, statementGroup: string): boolean;
  /**
   * Yield the key-statements tuples of the collection.
   */
  entries(): IterableIterator<[string, string, ClassFieldStatement[]]>;
  /**
   * Iterate over the keys and statementss.
   * @param __callback__ - A function to invoke for each iteration.
   * @param __thisArg__ -  statements to use as this when executing callback.
   */
  forEach(
    __callback__: (
      statements: ClassFieldStatement[],
      fieldName: string,
      statementGroup: string,
      __collection__: ClassFieldStatementsMap,
    ) => void,
    __thisArg__?: unknown,
  ): void;
  /**
   * Get a statements for a key set.
   *
   * @param fieldName - The class field name for the statements.
   * @param statementGroup - The statement group owning the statements.
   * @returns The statements.  Undefined if it isn't in the collection.
   */
  get(
    fieldName: string,
    statementGroup: string,
  ): ClassFieldStatement[] | undefined;
  /**
   * Report if the collection has a statements for a key set.
   *
   * @param fieldName - The class field name for the statements.
   * @param statementGroup - The statement group owning the statements.
   * @returns True if the key set refers to a statements in the collection.
   */
  has(fieldName: string, statementGroup: string): boolean;
  /**
   * Yield the key sets of the collection.
   */
  keys(): IterableIterator<[string, string]>;
  /**
   * Set a statements for a key set.
   *
   * @param fieldName - The class field name for the statements.
   * @param statementGroup - The statement group owning the statements.
   * @param statements - The statements.
   * @returns This collection.
   */
  set(
    fieldName: string,
    statementGroup: string,
    statements: ClassFieldStatement[],
  ): this;
  /**
   * Yield the statementss of the collection.
   */
  values(): IterableIterator<ClassFieldStatement[]>;
  [Symbol.iterator](): IterableIterator<
    [string, string, ClassFieldStatement[]]
  >;
  groupKeys(): string[];
  /**
   * Get the current set of statements for each statement group, sorted by field name.
   * @param statementGroup - The statement group owning the statements.
   */
  groupStatementsMap(
    statementGroup: string,
  ): ReadonlyMap<string, ClassFieldStatement[]> | undefined;
}

/**
 * A map for class methods, properties, accessors and a constructor.  This doesn't
 * replace `ClassDeclarationImpl`, rather, it _feeds_ `ClassDeclarationImpl`.
 *
 * @example
 *
 * const map = new ClassMembersMap;
 * const foo = new PropertyDeclarationImpl(false, "foo");
 * map.addMembers([foo]);
 * // ...
 * const classDecl = new ClassDeclarationImpl;
 * classDecl.name = "FooClass";
 * map.moveMembersToClass(classDecl);
 * // classDecl.properties === [foo];
 */
declare class ClassMembersMap extends OrderedMap<string, ClassMemberImpl> {
  #private;
  /**
   * Get a map key from a potential class member.
   * @param member - the class member
   */
  static keyFromMember(member: ClassMemberImpl): string;
  /**
   * @param kind - the structure kind.
   * @param isStatic - true if the class member should be static.
   * @param name - the name of the class member.
   * @returns the map key to use.
   */
  static keyFromName(
    kind: ClassMemberImpl["kind"],
    isStatic: boolean,
    name: string,
  ): string;
  /**
   * Create a `ClassMembersMap` from a class declaration.
   * @param classDecl - the class declaration.
   * @returns the class members map.
   */
  static fromClassDeclaration(classDecl: ClassDeclarationImpl): ClassMembersMap;
  /**
   * Creata an array of class members from an array of type members,
   * @param isStatic - true if the class members should be static, false if they should not be.
   * @param typeMembers - the type members to convert.
   * @param map - for defining which type member a class member comes from.
   */
  static convertTypeMembers(
    isStatic: boolean,
    typeMembers: NamedTypeMemberImpl[],
    map?: WeakMap<ClassMemberImpl, TypeMemberImpl>,
  ): NamedClassMemberImpl[];
  /**
   * Add class members as values of this map, using standard keys.
   *
   * @param members - the class members to add.
   */
  addMembers(members: readonly ClassMemberImpl[]): void;
  /**
   * Get class members of a particular kind.
   *
   * @param kind - the structure kind to get.
   * @returns all current members of that kind.
   */
  arrayOfKind<Kind extends ClassMemberImpl["kind"]>(
    kind: Kind,
  ): Extract<ClassMemberImpl, KindedStructure<Kind>>[];
  /** Get a clone of this map. */
  clone(): ClassMembersMap;
  /**
   * Convert get and/or set accessors to a property.  This may be lossy, but we try to be faithful.
   * @param isStatic - true if the property is static (and the accessors should be)
   * @param name - the property name
   */
  convertAccessorsToProperty(isStatic: boolean, name: string): void;
  /**
   * Convert a property to get and/or set accessors.  This may be lossy, but we try to be faithful.
   * @param isStatic - true if the property is static (and the accessors should be)
   * @param name - the property name
   * @param toGetter - true if the caller wants a getter
   * @param toSetter - true if the caller wants a setter
   */
  convertPropertyToAccessors(
    isStatic: boolean,
    name: string,
    toGetter: boolean,
    toSetter: boolean,
  ): void;
  /**
   * A typed call to `this.get()` for a given kind.
   * @param kind - the structure kind.
   * @param isStatic - true if the member is static.
   * @param name - the name of the member.
   * @returns - the class member, as the right type, or undefined if the wrong type.
   * @see `ClassMembersMap::keyFromName`
   */
  getAsKind<Kind extends ClassMemberImpl["kind"]>(
    kind: Kind,
    isStatic: boolean,
    name: string,
  ): Extract<ClassMemberImpl, KindedStructure<Kind>> | undefined;
  /**
   * Move class members from this map to a class declaration, and clear this map.
   * @param classSettings - a dictionary of optional `ClassDeclarationStructure` properties which this cannot otherwise cover.
   * @returns the new class declaration.
   */
  moveMembersToClass(classDecl: ClassDeclarationImpl): ClassDeclarationImpl;
  /**
   * Move statements from a sequence of statement maps to the class members.
   * @param statementsMaps - the statements to apply to each member, ordered by purpose.
   */
  moveStatementsToMembers(statementsMaps: ClassFieldStatementsMap[]): void;
  toJSON(): readonly ClassMemberImpl[];
}

/**
 * This manages export declarations and specifiers, for including in a source file.
 *
 * @example
 * ```typescript
 * publicExports.addExports({
 *   pathToExportedModule: path.join(distDir, "source/toolbox/ExportManager.ts"),
 *   exportNames: ["ExportManager"],
 *   isDefaultExport: true,
 *   isType: false,
 * });
 * // ...
 * sourceFile.statements.push(...publicExports.getDeclarations());
 * ```
 */
declare class ExportManager {
  #private;
  /** Where the file will live on the file system. */
  readonly absolutePathToExportFile: string;
  /** @param absolutePathToExportFile - Where the file will live on the file system. */
  constructor(absolutePathToExportFile: string);
  /** @param context - a description of the exports to add. */
  addExports(context: AddExportContext): void;
  /** Get the export declarations, sorted by path to file, then internally by specified export values. */
  getDeclarations(): ExportDeclarationImpl[];
}

declare abstract class ExpressionStructureBase<
  Kind extends ExpressionStructureKind,
>
  extends WriterStructuresBase
  implements KindedExpressionStructure<Kind>
{
  abstract readonly kind: Kind;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/**
 * This manages import declarations and specifiers, for including in a source file.
 *
 * @example
 * ```typescript
 * importsManager.addImports({
 *   pathToImportedModule: "ts-morph",
 *   isPackageImport: true,
 *   importNames: ["Structure", "StructureKind"],
 *   isDefaultImport: false,
 *   isTypeOnly: true
 * });
 * // ...
 * sourceFile.statements.unshift(...importsManager.getDeclarations());
 * ```
 */
declare class ImportManager {
  #private;
  /** Where the file will live on the file system. */
  readonly absolutePathToModule: string;
  /** @param absolutePathToModule - Where the file will live on the file system. */
  constructor(absolutePathToModule: string);
  /** Build an ImportManager from a source file. */
  static fromSourceFile(
    absolutePathToModule: string,
    sourceFile: SourceFileImpl,
  ): ImportManager;
  /** Add imports from an existing import declaration. */
  addFromDeclaration(declStructure: ImportDeclarationStructure): void;
  /** @param context - a description of the imports to add. */
  addImports(context: AddImportContext): void;
  /**
   * Get a map of all imported names.  Each key will have its own metadata,
   * which excludes information about other names.
   */
  getAllNamesMap(): ReadonlyMap<string, AddImportContext>;
  /** Get the import declarations, sorted by path to file, then internally by specified import values. */
  getDeclarations(
    separateTypeOnlyDeclarations?: boolean,
  ): ImportDeclarationImpl[];
  /** Get contextual information about an existing name. */
  getNameContext(name: string): AddImportContext | undefined;
  /**
   * Remove a key from its import declaration.
   *
   * @returns `true` if this deleted a key, `false` otherwise.
   */
  removeImportName(name: string): boolean;
}

/** Convert type members to a class members map, including statements. */
declare class MemberedTypeToClass {
  #private;
  /** The class constructor's current parameters list. */
  get constructorParameters(): ParameterDeclarationImpl[];
  /**
   * An interface to get names which match an index signature's key name.
   */
  get indexSignatureResolver(): IndexSignatureResolver | undefined;
  set indexSignatureResolver(value: IndexSignatureResolver | undefined);
  get isAbstractCallback(): ClassAbstractMemberQuestion | undefined;
  set isAbstractCallback(value: ClassAbstractMemberQuestion | undefined);
  get isAsyncCallback(): ClassAsyncMethodQuestion | undefined;
  set isAsyncCallback(value: ClassAsyncMethodQuestion | undefined);
  get isGeneratorCallback(): ClassGeneratorMethodQuestion | undefined;
  set isGeneratorCallback(value: ClassGeneratorMethodQuestion | undefined);
  get scopeCallback(): ClassScopeMemberQuestion | undefined;
  set scopeCallback(value: ClassScopeMemberQuestion | undefined);
  /**
   * Get the current type members in our cache.
   *
   * @internal This is for debugging and testing purposes only.
   */
  getCurrentTypeMembers(isStatic: boolean): readonly TypeMemberImpl[];
  /**
   * Define a class member for a given type member (constructor, property, method, getter, setter).
   * @param isStatic - true if the class member is static.
   * @param member - the type member to convert to a class member.
   */
  addTypeMember(isStatic: boolean, member: TypeMemberImpl): void;
  /**
   * Define class members for a map of given type members (constructor, property, method, getter, setter).
   * @param isStatic - true if the class members are static.
   * @param membersMap - the type members map for conversion to class members.
   */
  importFromTypeMembersMap(isStatic: boolean, membersMap: TypeMembersMap): void;
  /**
   * Define class members for a membered object type or interface.
   * @param isStatic - true if the class members are static.
   * @param membered - the interface or membered object type.
   */
  importFromMemberedType(
    isStatic: boolean,
    membered: InterfaceDeclarationImpl | MemberedObjectTypeStructureImpl,
  ): void;
  /**
   * Convert cached type members to a ClassMembersMap, complete with statements.
   */
  buildClassMembersMap(): ClassMembersMap;
  /**
   * Define a statement purpose group for the target class.
   *
   * @param purposeKey - The purpose of the statmeent group (validation, preconditions, body, postconditions, etc.)
   * @param isBlockStatement - true if the statement block should be enclosed in curly braces.
   * @param regionName - an optional #region / #endregion comment name.
   *
   * Call this in the order of statement purpose groups you intend.
   */
  defineStatementsByPurpose(
    purposeKey: string,
    isBlockStatement: boolean,
    regionName?: string,
  ): void;
  /**
   * Add statement getters to this.
   *
   * @param priority - a number indicating the priority of the getters (lower numbers beat higher numbers).
   * @param statementGetters - the statement getters to insert.
   */
  addStatementGetters(
    priority: number,
    statementGetters: readonly ClassStatementsGetter[],
  ): void;
  /**
   * Add member keys for a field and a group.
   * @param isFieldStatic - true if the field is static.
   * @param fieldType - the field signature.
   * @param isGroupStatic - true if the group is static (false for constructors)
   * @param groupType - the group signature, or "constructor" for the constructor I generate.
   */
  insertMemberKey(
    isFieldStatic: boolean,
    fieldType:
      | PropertySignatureImpl
      | GetAccessorDeclarationImpl
      | SetAccessorDeclarationImpl,
    isGroupStatic: boolean,
    groupType: InsertedMemberKey["groupType"],
  ): void;
}

declare class OrderedMap<K, V> extends Map<K, V> {
  sortEntries(comparator: (a: [K, V], b: [K, V]) => number): void;
}

/** This does not extend from WriterStructuresBase because we don't need writer functions on subclasses. */
declare class StandardStructureBase {
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<Structures>,
    target: Structures,
  ): void;
  /** @internal */
  static [REPLACE_WRITER_WITH_STRING](value: string | WriterFunction): string;
  toJSON(): object;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

declare abstract class StatementStructuresBase<
  Kind extends StatementStructureKind,
>
  extends WriterStructuresBase
  implements
    KindedStatementStructure<Kind>,
    InnerTypeElement<stringOrWriterFunction>
{
  abstract readonly kind: Kind;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
  [GET_OUTER_TYPE](): stringOrWriterFunction;
}

declare abstract class StatementWithTrivia<
  Kind extends StatementStructureKind,
> extends StatementStructuresBase<Kind> {
  #private;
  /** Leading comments or whitespace. */
  readonly leadingTrivia: stringOrWriterFunction[];
  /** Trailing comments or whitespace. */
  readonly trailingTrivia: stringOrWriterFunction[];
  /** @internal */
  protected static [COPY_FIELDS](
    source: StatementWithTrivia<StatementStructureKind>,
    target: StatementWithTrivia<StatementStructureKind>,
  ): void;
  protected static [WRITE_STATEMENTS_SEQUENCE](
    keyword: string,
    writeExpressions: [never[], string] | null,
    useBlock: boolean,
    statements: readonly AugmentedStatementStructures[],
    trailingSemi: boolean,
    writer: CodeBlockWriter,
  ): void;
  protected static writeStatementsSequence(
    statements: readonly AugmentedStatementStructures[],
    writer: CodeBlockWriter,
  ): void;
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  protected abstract [WRITE_BETWEEN_TRIVIA](writer: CodeBlockWriter): void;
}

/**
 * A map for members of `InterfaceDeclarationImpl` and `MemberedObjectTypeStructureImpl`.  This
 * doesn't replace the structures, rather it _feeds_ them.
 *
 * @example
 *
 * const map = new TypeMembersMap;
 * const foo = new PropertySignatureImpl(false, "foo");
 * map.addMembers([foo]);
 * // ...
 * const interfaceDecl = new InterfaceDeclarationImpl("FooInterface");
 * map.moveMembersToType(interfaceDecl);
 * // interfaceDecl.properties === [foo];
 */
declare class TypeMembersMap extends OrderedMap<string, TypeMemberImpl> {
  #private;
  /**
   * Get a map key from a potential type member.
   * @param member - the type member
   */
  static keyFromMember(member: TypeMemberImpl): string;
  /**
   * @param kind - the structure kind.
   * @param name - the name of the type member.
   * @returns the map key to use.
   */
  static keyFromName(kind: NamedTypeMemberImpl["kind"], name: string): string;
  /**
   * Create a `TypeMembersMap` from an interface or membered object.
   * @param membered - the membered object.
   * @returns the type members map.
   */
  static fromMemberedObject(
    membered: InterfaceDeclarationImpl | MemberedObjectTypeStructureImpl,
  ): TypeMembersMap;
  /**
   * Add type members as values of this map, using standard keys.
   *
   * @param members - the type members to add.
   */
  addMembers(members: readonly TypeMemberImpl[]): void;
  /**
   * Get type members of a particular kind.
   *
   * @param kind - the structure kind to get.
   * @returns all current members of that kind.
   */
  arrayOfKind<Kind extends TypeMemberImpl["kind"]>(
    kind: Kind,
  ): readonly Extract<TypeMemberImpl, KindedStructure<Kind>>[];
  /** Get a clone of this map. */
  clone(): TypeMembersMap;
  /**
   * Convert get and/or set accessors to a property.  This may be lossy, but we try to be faithful.
   * @param name - the property name
   */
  convertAccessorsToProperty(name: string): void;
  /**
   * Convert a property signature to get and/or set accessors.  This may be lossy, but we try to be faithful.
   * @param name - the property name
   * @param toGetter - true if the caller wants a getter
   * @param toSetter - true if the caller wants a setter
   */
  convertPropertyToAccessors(
    name: string,
    toGetter: boolean,
    toSetter: boolean,
  ): void;
  /**
   * A typed call to `this.get()` for a given kind.
   * @param kind - the structure kind.
   * @param name - the key to get.
   * @returns - the type member, as the right type, or undefined if the wrong type.
   * @see `TypeMembersMap::keyFromName`
   */
  getAsKind<Kind extends NamedTypeMemberImpl["kind"]>(
    kind: Kind,
    name: string,
  ): Extract<TypeMemberImpl, KindedStructure<Kind>> | undefined;
  /**
   * Move type members from this map to an interface or type literal, and clear this map.
   *
   * @param owner - the target interface or type literal declaration.
   */
  moveMembersToType(
    owner: InterfaceDeclarationImpl | MemberedObjectTypeStructureImpl,
  ): void;
  /**
   * Replace an index signature with other methods/properties matching the signature's return type.
   *
   * It is up to you to ensure the names match the key type of the index signature.
   *
   * @param signature - the signature (which must be a member of this) to resolve.
   * @param names - the names to replace the signature's key with.
   */
  resolveIndexSignature(
    signature: IndexSignatureDeclarationImpl,
    names: string[],
  ): MethodSignatureImpl[] | PropertySignatureImpl[];
  toJSON(): readonly TypeMemberImpl[];
}

declare class TypePrinterSettings {
  indentChildren: boolean;
  newLinesAroundChildren: boolean;
  oneLinePerChild: boolean;
}

declare abstract class TypeStructuresBase<Kind extends TypeStructureKind>
  extends WriterStructuresBase
  implements KindedTypeStructure<Kind>, InnerTypeElement<stringOrWriterFunction>
{
  abstract readonly kind: Kind;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
  [GET_OUTER_TYPE](): stringOrWriterFunction;
}

declare class TypeStructureSequence extends ShadowArrayImpl<
  stringOrWriterFunction,
  TypeStructures
> {
  static createProxy(innerElements: TypeStructures[]): stringOrWriterFunction[];
  protected [BUILD_ARRAY_WRAPPER](
    ...innerElements: TypeStructures[]
  ): stringOrWriterFunction[];
  protected [CONVERT_OUTER_TO_INNER](
    outerType: stringOrWriterFunction,
  ): TypeStructures;
}

declare abstract class TypeStructuresWithChildren<
  Kind extends TypeStructureKind,
  Children extends readonly TypeStructures[],
> extends TypeStructuresBase<Kind> {
  #private;
  abstract readonly kind: Kind;
  /** This lives outside the start and end tokens.  Think of this as a parent type for the children, ie. `Partial`. */
  protected abstract objectType: TypeStructuresOrNull;
  /** The child types we join together, and wrap in the start and end tokens. */
  abstract readonly childTypes: Children;
  /** A very short string, one or two characters, before all child types. */
  protected abstract readonly startToken: string;
  /** A very short string, between all child types. */
  protected abstract readonly joinChildrenToken: string;
  /** A very short string, one or two characters, after all child types. */
  protected abstract readonly endToken: string;
  /** The maximum number of children to support. */
  protected abstract readonly maxChildCount: number;
  /** For customizing printing of the child types. */
  readonly printerSettings: TypePrinterSettings;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

declare abstract class TypeStructuresWithTypeParameters<
  Kind extends TypeStructureKind,
> extends TypeStructuresBase<Kind> {
  #private;
  protected static writeTypeParameter(
    typeParam: TypeParameterDeclarationImpl,
    writer: CodeBlockWriter,
    constraintMode: "extends" | "in",
  ): void;
}

declare abstract class WriterStructuresBase {
  #private;
  readonly writerFunction: (writer: CodeBlockWriter) => void;
  constructor();
  static getWriterStructureForCallback(
    writer: WriterFunction,
  ): WriterStructuresBase | undefined;
  /**
   * Write a start token, invoke a block, and write the end token, in that order.
   * @param writer - the code block writer.
   * @param startToken - the start token.
   * @param endToken - the end token.
   * @param newLine - true if we should call `.newLine()` after the start and before the end.
   * @param indent - true if we should indent the block statements.
   * @param block - the callback to execute for the block statements.
   * @see {@link https://github.com/dsherret/code-block-writer/issues/44}
   */
  protected static pairedWrite(
    writer: CodeBlockWriter,
    startToken: string,
    endToken: string,
    newLine: boolean,
    indent: boolean,
    block: () => void,
  ): void;
  protected static [REPLACE_WRITER_WITH_STRING](
    value: stringOrWriterFunction,
  ): string;
  /** @internal */
  [DEREGISTER_WRITER](): void;
  /** @internal */
  protected abstract [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
}

//#region structure classes
declare const CallSignatureDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class CallSignatureDeclarationImpl
  extends CallSignatureDeclarationStructureBase
  implements CallSignatureDeclarationStructureClassIfc
{
  readonly kind: StructureKind.CallSignature;
  /**
   * Create a `CallSignatureDeclarationImpl` from a `CallSignatureDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<CallSignatureDeclarationStructure>,
  ): CallSignatureDeclarationImpl;
  toJSON(): StructureClassToJSON<CallSignatureDeclarationImpl>;
}

declare const ClassDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly decorators: DecoratorImpl[];
    readonly docs: (JSDocImpl | string)[];
    hasDeclareKeyword: boolean;
    isAbstract: boolean;
    isDefaultExport: boolean;
    isExported: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name?: string | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class ClassDeclarationImpl
  extends ClassDeclarationStructureBase
  implements
    ClassDeclarationStructureClassIfc,
    InnerTypeElement<ClassDeclarationImpl>
{
  #private;
  readonly kind: StructureKind.Class;
  readonly ctors: ConstructorDeclarationImpl[];
  extends?: stringOrWriterFunction | undefined;
  readonly getAccessors: GetAccessorDeclarationImpl[];
  readonly implements: stringOrWriterFunction[];
  readonly implementsSequence: TypeStructures[];
  readonly methods: MethodDeclarationImpl[];
  readonly properties: PropertyDeclarationImpl[];
  readonly setAccessors: SetAccessorDeclarationImpl[];
  readonly staticBlocks: ClassStaticBlockDeclarationImpl[];
  constructor();
  get extendsStructure(): TypeStructures | undefined;
  set extendsStructure(value: TypeStructures | undefined);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ClassDeclarationStructure>,
    target: ClassDeclarationImpl,
  ): void;
  /**
   * Create a `ClassDeclarationImpl` from a `ClassDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ClassDeclarationStructure>,
  ): ClassDeclarationImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
  toJSON(): StructureClassToJSON<ClassDeclarationImpl>;
}

declare const ClassStaticBlockDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
    readonly statementsSequence: AugmentedStatementStructures[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class ClassStaticBlockDeclarationImpl
  extends ClassStaticBlockDeclarationStructureBase
  implements ClassStaticBlockDeclarationStructureClassIfc
{
  readonly kind: StructureKind.ClassStaticBlock;
  /**
   * Create a `ClassStaticBlockDeclarationImpl` from a `ClassStaticBlockDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ClassStaticBlockDeclarationStructure>,
  ): ClassStaticBlockDeclarationImpl;
  toJSON(): StructureClassToJSON<ClassStaticBlockDeclarationImpl>;
}

declare const ConstructorDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    scope?: Scope | undefined;
    readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
    readonly statementsSequence: AugmentedStatementStructures[];
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class ConstructorDeclarationImpl
  extends ConstructorDeclarationStructureBase
  implements ConstructorDeclarationStructureClassIfc
{
  readonly kind: StructureKind.Constructor;
  readonly overloads: ConstructorDeclarationOverloadImpl[];
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ConstructorDeclarationStructure>,
    target: ConstructorDeclarationImpl,
  ): void;
  /**
   * Create a `ConstructorDeclarationImpl` from a `ConstructorDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ConstructorDeclarationStructure>,
  ): ConstructorDeclarationImpl;
  static fromSignature(
    signature: ConstructSignatureDeclarationImpl,
  ): ConstructorDeclarationImpl;
  toJSON(): StructureClassToJSON<ConstructorDeclarationImpl>;
}

declare const ConstructorDeclarationOverloadStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    scope?: Scope | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class ConstructorDeclarationOverloadImpl
  extends ConstructorDeclarationOverloadStructureBase
  implements ConstructorDeclarationOverloadStructureClassIfc
{
  readonly kind: StructureKind.ConstructorOverload;
  /**
   * Create a `ConstructorDeclarationOverloadImpl` from a `ConstructorDeclarationOverloadStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ConstructorDeclarationOverloadStructure>,
  ): ConstructorDeclarationOverloadImpl;
  toJSON(): StructureClassToJSON<ConstructorDeclarationOverloadImpl>;
}

declare const ConstructSignatureDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class ConstructSignatureDeclarationImpl
  extends ConstructSignatureDeclarationStructureBase
  implements ConstructSignatureDeclarationStructureClassIfc
{
  readonly kind: StructureKind.ConstructSignature;
  /**
   * Create a `ConstructSignatureDeclarationImpl` from a `ConstructSignatureDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ConstructSignatureDeclarationStructure>,
  ): ConstructSignatureDeclarationImpl;
  toJSON(): StructureClassToJSON<ConstructSignatureDeclarationImpl>;
}

declare const DecoratorStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class DecoratorImpl
  extends DecoratorStructureBase
  implements DecoratorStructureClassIfc
{
  readonly kind: StructureKind.Decorator;
  /**
   * Arguments for a decorator factory.
   * @remarks Provide an empty array to make the structure a decorator factory.
   */
  readonly arguments: stringOrWriterFunction[];
  readonly typeArguments: string[];
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<DecoratorStructure>,
    target: DecoratorImpl,
  ): void;
  /**
   * Create a `DecoratorImpl` from a `DecoratorStructure`.
   * @param source - The structure to clone.
   */
  static clone(source: OptionalKind<DecoratorStructure>): DecoratorImpl;
  toJSON(): StructureClassToJSON<DecoratorImpl>;
}

declare const EnumDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasDeclareKeyword: boolean;
    isDefaultExport: boolean;
    isExported: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class EnumDeclarationImpl
  extends EnumDeclarationStructureBase
  implements
    EnumDeclarationStructureClassIfc,
    InnerTypeElement<EnumDeclarationImpl>
{
  readonly kind: StructureKind.Enum;
  isConst: boolean;
  readonly members: EnumMemberImpl[];
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<EnumDeclarationStructure>,
    target: EnumDeclarationImpl,
  ): void;
  /**
   * Create a `EnumDeclarationImpl` from a `EnumDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<EnumDeclarationStructure>,
  ): EnumDeclarationImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  toJSON(): StructureClassToJSON<EnumDeclarationImpl>;
}

declare const EnumMemberStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    initializer?: stringOrWriterFunction | undefined;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class EnumMemberImpl
  extends EnumMemberStructureBase
  implements EnumMemberStructureClassIfc
{
  readonly kind: StructureKind.EnumMember;
  /** Convenience property for setting the initializer. */
  value?: number | string;
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<EnumMemberStructure>,
    target: EnumMemberImpl,
  ): void;
  /**
   * Create a `EnumMemberImpl` from a `EnumMemberStructure`.
   * @param source - The structure to clone.
   */
  static clone(source: OptionalKind<EnumMemberStructure>): EnumMemberImpl;
  toJSON(): StructureClassToJSON<EnumMemberImpl>;
}

declare const ExportAssignmentStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class ExportAssignmentImpl
  extends ExportAssignmentStructureBase
  implements
    ExportAssignmentStructureClassIfc,
    InnerTypeElement<ExportAssignmentImpl>
{
  readonly kind: StructureKind.ExportAssignment;
  expression: stringOrWriterFunction;
  isExportEquals: boolean;
  constructor(expression: stringOrWriterFunction);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ExportAssignmentStructure>,
    target: ExportAssignmentImpl,
  ): void;
  /**
   * Create a `ExportAssignmentImpl` from a `ExportAssignmentStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ExportAssignmentStructure>,
  ): ExportAssignmentImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  toJSON(): StructureClassToJSON<ExportAssignmentImpl>;
}

declare const ExportDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class ExportDeclarationImpl
  extends ExportDeclarationStructureBase
  implements
    ExportDeclarationStructureClassIfc,
    InnerTypeElement<ExportDeclarationImpl>
{
  readonly kind: StructureKind.ExportDeclaration;
  attributes?: ImportAttributeImpl[];
  isTypeOnly: boolean;
  moduleSpecifier?: string;
  readonly namedExports: (ExportSpecifierImpl | stringOrWriterFunction)[];
  namespaceExport?: string;
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ExportDeclarationStructure>,
    target: ExportDeclarationImpl,
  ): void;
  /**
   * Create a `ExportDeclarationImpl` from a `ExportDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ExportDeclarationStructure>,
  ): ExportDeclarationImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  toJSON(): StructureClassToJSON<ExportDeclarationImpl>;
}

declare const ExportSpecifierStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class ExportSpecifierImpl
  extends ExportSpecifierStructureBase
  implements ExportSpecifierStructureClassIfc
{
  readonly kind: StructureKind.ExportSpecifier;
  alias?: string;
  isTypeOnly: boolean;
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ExportSpecifierStructure>,
    target: ExportSpecifierImpl,
  ): void;
  /**
   * Create a `ExportSpecifierImpl` from a `ExportSpecifierStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ExportSpecifierStructure>,
  ): ExportSpecifierImpl;
  toJSON(): StructureClassToJSON<ExportSpecifierImpl>;
}

declare const FunctionDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasDeclareKeyword: boolean;
    isAsync: boolean;
    isDefaultExport: boolean;
    isExported: boolean;
    isGenerator: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name?: string | undefined;
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
    readonly statementsSequence: AugmentedStatementStructures[];
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class FunctionDeclarationImpl
  extends FunctionDeclarationStructureBase
  implements
    FunctionDeclarationStructureClassIfc,
    InnerTypeElement<FunctionDeclarationImpl>
{
  readonly kind: StructureKind.Function;
  readonly overloads: FunctionDeclarationOverloadImpl[];
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<FunctionDeclarationStructure>,
    target: FunctionDeclarationImpl,
  ): void;
  /**
   * Create a `FunctionDeclarationImpl` from a `FunctionDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<FunctionDeclarationStructure>,
  ): FunctionDeclarationImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  toJSON(): StructureClassToJSON<FunctionDeclarationImpl>;
}

declare const FunctionDeclarationOverloadStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasDeclareKeyword: boolean;
    isAsync: boolean;
    isDefaultExport: boolean;
    isExported: boolean;
    isGenerator: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class FunctionDeclarationOverloadImpl
  extends FunctionDeclarationOverloadStructureBase
  implements FunctionDeclarationOverloadStructureClassIfc
{
  readonly kind: StructureKind.FunctionOverload;
  /**
   * Create a `FunctionDeclarationOverloadImpl` from a `FunctionDeclarationOverloadStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<FunctionDeclarationOverloadStructure>,
  ): FunctionDeclarationOverloadImpl;
  toJSON(): StructureClassToJSON<FunctionDeclarationOverloadImpl>;
}

declare const GetAccessorDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly decorators: DecoratorImpl[];
    readonly docs: (JSDocImpl | string)[];
    isAbstract: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    scope?: Scope | undefined;
    readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
    readonly statementsSequence: AugmentedStatementStructures[];
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class GetAccessorDeclarationImpl
  extends GetAccessorDeclarationStructureBase
  implements GetAccessorDeclarationStructureClassIfc
{
  readonly kind: StructureKind.GetAccessor;
  isStatic: boolean;
  constructor(isStatic: boolean, name: string, returnType?: TypeStructures);
  /**
   * Create a `GetAccessorDeclarationImpl` from a `GetAccessorDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<GetAccessorDeclarationStructure>,
  ): GetAccessorDeclarationImpl;
  toJSON(): StructureClassToJSON<GetAccessorDeclarationImpl>;
}

declare const ImportAttributeStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class ImportAttributeImpl
  extends ImportAttributeStructureBase
  implements ImportAttributeStructureClassIfc
{
  readonly kind: StructureKind.ImportAttribute;
  /** Expression value. Quote this when providing a string. */
  value: string;
  constructor(name: string, value: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ImportAttributeStructure>,
    target: ImportAttributeImpl,
  ): void;
  /**
   * Create a `ImportAttributeImpl` from a `ImportAttributeStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ImportAttributeStructure>,
  ): ImportAttributeImpl;
  toJSON(): StructureClassToJSON<ImportAttributeImpl>;
}

declare const ImportDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class ImportDeclarationImpl
  extends ImportDeclarationStructureBase
  implements
    ImportDeclarationStructureClassIfc,
    InnerTypeElement<ImportDeclarationImpl>
{
  #private;
  readonly kind: StructureKind.ImportDeclaration;
  attributes?: ImportAttributeImpl[];
  defaultImport?: string;
  isTypeOnly: boolean;
  moduleSpecifier: string;
  readonly namedImports: (ImportSpecifierImpl | stringOrWriterFunction)[];
  namespaceImport?: string;
  constructor(moduleSpecifier: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ImportDeclarationStructure>,
    target: ImportDeclarationImpl,
  ): void;
  /**
   * Create a `ImportDeclarationImpl` from a `ImportDeclarationStructure`.
   * @param source - The structure to clone.
   * @param withTypesArg - When "typesOnly", the clone has only type imports.  When "excludeTypes", the clone has no type imports.
   */
  static clone(
    source: OptionalKind<ImportDeclarationStructure>,
    withTypesArg?: "typesOnly" | "excludeTypes",
  ): ImportDeclarationImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  toJSON(): StructureClassToJSON<ImportDeclarationImpl>;
}

declare const ImportSpecifierStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class ImportSpecifierImpl
  extends ImportSpecifierStructureBase
  implements ImportSpecifierStructureClassIfc
{
  readonly kind: StructureKind.ImportSpecifier;
  alias?: string;
  isTypeOnly: boolean;
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ImportSpecifierStructure>,
    target: ImportSpecifierImpl,
  ): void;
  /**
   * Create a `ImportSpecifierImpl` from a `ImportSpecifierStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ImportSpecifierStructure>,
  ): ImportSpecifierImpl;
  toJSON(): StructureClassToJSON<ImportSpecifierImpl>;
}

declare const IndexSignatureDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    isReadonly: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class IndexSignatureDeclarationImpl
  extends IndexSignatureDeclarationStructureBase
  implements IndexSignatureDeclarationStructureClassIfc
{
  #private;
  readonly kind: StructureKind.IndexSignature;
  keyName?: string;
  keyType?: string | undefined;
  constructor();
  get keyTypeStructure(): TypeStructures | undefined;
  set keyTypeStructure(value: TypeStructures | undefined);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<IndexSignatureDeclarationStructure>,
    target: IndexSignatureDeclarationImpl,
  ): void;
  /**
   * Create a `IndexSignatureDeclarationImpl` from a `IndexSignatureDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<IndexSignatureDeclarationStructure>,
  ): IndexSignatureDeclarationImpl;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
  toJSON(): StructureClassToJSON<IndexSignatureDeclarationImpl>;
}

declare const InterfaceDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasDeclareKeyword: boolean;
    isDefaultExport: boolean;
    isExported: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class InterfaceDeclarationImpl
  extends InterfaceDeclarationStructureBase
  implements
    InterfaceDeclarationStructureClassIfc,
    InnerTypeElement<InterfaceDeclarationImpl>
{
  readonly kind: StructureKind.Interface;
  readonly callSignatures: CallSignatureDeclarationImpl[];
  readonly constructSignatures: ConstructSignatureDeclarationImpl[];
  readonly extends: stringOrWriterFunction[];
  readonly extendsSequence: TypeStructures[];
  readonly getAccessors: GetAccessorDeclarationImpl[];
  readonly indexSignatures: IndexSignatureDeclarationImpl[];
  readonly methods: MethodSignatureImpl[];
  readonly properties: PropertySignatureImpl[];
  readonly setAccessors: SetAccessorDeclarationImpl[];
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<InterfaceDeclarationStructure>,
    target: InterfaceDeclarationImpl,
  ): void;
  /**
   * Create a `InterfaceDeclarationImpl` from a `InterfaceDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<InterfaceDeclarationStructure>,
  ): InterfaceDeclarationImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
  toJSON(): StructureClassToJSON<InterfaceDeclarationImpl>;
}

declare const JSDocStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class JSDocImpl
  extends JSDocStructureBase
  implements JSDocStructureClassIfc
{
  readonly kind: StructureKind.JSDoc;
  /**
   * The description of the JS doc.
   * @remarks To force this to be multi-line, add a newline to the front of the string.
   */
  description?: stringOrWriterFunction;
  /** JS doc tags (ex. `&#64;param value - Some description.`). */
  readonly tags: JSDocTagImpl[];
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<JSDocStructure>,
    target: JSDocImpl,
  ): void;
  /**
   * Create a `JSDocImpl` from a `JSDocStructure`.
   * @param source - The structure to clone.
   */
  static clone(source: OptionalKind<JSDocStructure>): JSDocImpl;
  toJSON(): StructureClassToJSON<JSDocImpl>;
}

declare const JSDocTagStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class JSDocTagImpl
  extends JSDocTagStructureBase
  implements JSDocTagStructureClassIfc
{
  #private;
  readonly kind: StructureKind.JSDocTag;
  /** The name for the JS doc tag that comes after the "at" symbol. */
  tagName: string;
  constructor(tagName: string);
  /** The text that follows the tag name. */
  get text(): stringOrWriterFunction | undefined;
  set text(value: stringOrWriterFunction | undefined);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<JSDocTagStructure>,
    target: JSDocTagImpl,
  ): void;
  /**
   * Create a `JSDocTagImpl` from a `JSDocTagStructure`.
   * @param source - The structure to clone.
   */
  static clone(source: OptionalKind<JSDocTagStructure>): JSDocTagImpl;
  /** Get the type structure and description of the tag. */
  getTypeAndDescription(): [TypeStructuresOrNull, string] | undefined;
  /**
   * Set the type structure and description of the tag.
   * @param type - The type structure to use.
   * @param description - The text to write after the type structure.
   */
  setTypeAndDescription(type: TypeStructuresOrNull, description: string): void;
  toJSON(): StructureClassToJSON<JSDocTagImpl>;
}

declare const JsxAttributeStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class JsxAttributeImpl
  extends JsxAttributeStructureBase
  implements JsxAttributeStructureClassIfc
{
  readonly kind: StructureKind.JsxAttribute;
  initializer?: string;
  name: JsxNamespacedNameStructure | string;
  constructor(name: JsxNamespacedNameStructure | string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<JsxAttributeStructure>,
    target: JsxAttributeImpl,
  ): void;
  /**
   * Create a `JsxAttributeImpl` from a `JsxAttributeStructure`.
   * @param source - The structure to clone.
   */
  static clone(source: OptionalKind<JsxAttributeStructure>): JsxAttributeImpl;
  toJSON(): StructureClassToJSON<JsxAttributeImpl>;
}

declare const JsxElementStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class JsxElementImpl
  extends JsxElementStructureBase
  implements JsxElementStructureClassIfc
{
  readonly kind: StructureKind.JsxElement;
  readonly attributes: (JsxAttributeImpl | JsxSpreadAttributeImpl)[];
  bodyText?: string;
  readonly children: (JsxElementImpl | JsxSelfClosingElementImpl)[];
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<JsxElementStructure>,
    target: JsxElementImpl,
  ): void;
  /**
   * Create a `JsxElementImpl` from a `JsxElementStructure`.
   * @param source - The structure to clone.
   */
  static clone(source: OptionalKind<JsxElementStructure>): JsxElementImpl;
  toJSON(): StructureClassToJSON<JsxElementImpl>;
}

declare const JsxSelfClosingElementStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class JsxSelfClosingElementImpl
  extends JsxSelfClosingElementStructureBase
  implements JsxSelfClosingElementStructureClassIfc
{
  readonly kind: StructureKind.JsxSelfClosingElement;
  readonly attributes: (JsxAttributeImpl | JsxSpreadAttributeImpl)[];
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<JsxSelfClosingElementStructure>,
    target: JsxSelfClosingElementImpl,
  ): void;
  /**
   * Create a `JsxSelfClosingElementImpl` from a `JsxSelfClosingElementStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<JsxSelfClosingElementStructure>,
  ): JsxSelfClosingElementImpl;
  toJSON(): StructureClassToJSON<JsxSelfClosingElementImpl>;
}

declare const JsxSpreadAttributeStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class JsxSpreadAttributeImpl
  extends JsxSpreadAttributeStructureBase
  implements JsxSpreadAttributeStructureClassIfc
{
  readonly kind: StructureKind.JsxSpreadAttribute;
  expression: string;
  constructor(expression: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<JsxSpreadAttributeStructure>,
    target: JsxSpreadAttributeImpl,
  ): void;
  /**
   * Create a `JsxSpreadAttributeImpl` from a `JsxSpreadAttributeStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<JsxSpreadAttributeStructure>,
  ): JsxSpreadAttributeImpl;
  toJSON(): StructureClassToJSON<JsxSpreadAttributeImpl>;
}

declare const MethodDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly decorators: DecoratorImpl[];
    readonly docs: (JSDocImpl | string)[];
    hasOverrideKeyword: boolean;
    hasQuestionToken: boolean;
    isAbstract: boolean;
    isAsync: boolean;
    isGenerator: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    scope?: Scope | undefined;
    readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
    readonly statementsSequence: AugmentedStatementStructures[];
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class MethodDeclarationImpl
  extends MethodDeclarationStructureBase
  implements MethodDeclarationStructureClassIfc
{
  readonly kind: StructureKind.Method;
  isStatic: boolean;
  readonly overloads: MethodDeclarationOverloadImpl[];
  constructor(isStatic: boolean, name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<MethodDeclarationStructure>,
    target: MethodDeclarationImpl,
  ): void;
  /**
   * Create a `MethodDeclarationImpl` from a `MethodDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<MethodDeclarationStructure>,
  ): MethodDeclarationImpl;
  static fromSignature(
    isStatic: boolean,
    signature: MethodSignatureImpl,
  ): MethodDeclarationImpl;
  toJSON(): StructureClassToJSON<MethodDeclarationImpl>;
}

declare const MethodDeclarationOverloadStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasOverrideKeyword: boolean;
    hasQuestionToken: boolean;
    isAbstract: boolean;
    isAsync: boolean;
    isGenerator: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    scope?: Scope | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class MethodDeclarationOverloadImpl
  extends MethodDeclarationOverloadStructureBase
  implements MethodDeclarationOverloadStructureClassIfc
{
  readonly kind: StructureKind.MethodOverload;
  isStatic: boolean;
  constructor(isStatic: boolean);
  /**
   * Create a `MethodDeclarationOverloadImpl` from a `MethodDeclarationOverloadStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<MethodDeclarationOverloadStructure>,
  ): MethodDeclarationOverloadImpl;
  toJSON(): StructureClassToJSON<MethodDeclarationOverloadImpl>;
}

declare const MethodSignatureStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasQuestionToken: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class MethodSignatureImpl
  extends MethodSignatureStructureBase
  implements MethodSignatureStructureClassIfc
{
  readonly kind: StructureKind.MethodSignature;
  constructor(name: string);
  /**
   * Create a `MethodSignatureImpl` from a `MethodSignatureStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<MethodSignatureStructure>,
  ): MethodSignatureImpl;
  toJSON(): StructureClassToJSON<MethodSignatureImpl>;
}

declare const ModuleDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasDeclareKeyword: boolean;
    isDefaultExport: boolean;
    isExported: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
    readonly statementsSequence: AugmentedStatementStructures[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class ModuleDeclarationImpl
  extends ModuleDeclarationStructureBase
  implements
    ModuleDeclarationStructureClassIfc,
    InnerTypeElement<ModuleDeclarationImpl>
{
  readonly kind: StructureKind.Module;
  /**
   * The module declaration kind.
   *
   * @remarks Defaults to "namespace".
   */
  declarationKind?: ModuleDeclarationKind;
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ModuleDeclarationStructure>,
    target: ModuleDeclarationImpl,
  ): void;
  /**
   * Create a `ModuleDeclarationImpl` from a `ModuleDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ModuleDeclarationStructure>,
  ): ModuleDeclarationImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  toJSON(): StructureClassToJSON<ModuleDeclarationImpl>;
}

declare const ParameterDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly decorators: DecoratorImpl[];
    hasOverrideKeyword: boolean;
    hasQuestionToken: boolean;
    initializer?: stringOrWriterFunction | undefined;
    isReadonly: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    scope?: Scope | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
    type?: stringOrWriterFunction | undefined;
    typeStructure: TypeStructures | undefined;
  },
  typeof StandardStructureBase
>;

declare class ParameterDeclarationImpl
  extends ParameterDeclarationStructureBase
  implements ParameterDeclarationStructureClassIfc
{
  readonly kind: StructureKind.Parameter;
  isRestParameter: boolean;
  constructor(name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<ParameterDeclarationStructure>,
    target: ParameterDeclarationImpl,
  ): void;
  /**
   * Create a `ParameterDeclarationImpl` from a `ParameterDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ParameterDeclarationStructure>,
  ): ParameterDeclarationImpl;
  toJSON(): StructureClassToJSON<ParameterDeclarationImpl>;
}

declare const PropertyAssignmentStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class PropertyAssignmentImpl
  extends PropertyAssignmentStructureBase
  implements PropertyAssignmentStructureClassIfc
{
  readonly kind: StructureKind.PropertyAssignment;
  initializer: stringOrWriterFunction;
  constructor(name: string, initializer: stringOrWriterFunction);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<PropertyAssignmentStructure>,
    target: PropertyAssignmentImpl,
  ): void;
  /**
   * Create a `PropertyAssignmentImpl` from a `PropertyAssignmentStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<PropertyAssignmentStructure>,
  ): PropertyAssignmentImpl;
  toJSON(): StructureClassToJSON<PropertyAssignmentImpl>;
}

declare const PropertyDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly decorators: DecoratorImpl[];
    readonly docs: (JSDocImpl | string)[];
    hasDeclareKeyword: boolean;
    hasExclamationToken: boolean;
    hasOverrideKeyword: boolean;
    hasQuestionToken: boolean;
    initializer?: stringOrWriterFunction | undefined;
    isAbstract: boolean;
    isReadonly: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    scope?: Scope | undefined;
    readonly trailingTrivia: stringOrWriterFunction[];
    type?: stringOrWriterFunction | undefined;
    typeStructure: TypeStructures | undefined;
  },
  typeof StandardStructureBase
>;

declare class PropertyDeclarationImpl
  extends PropertyDeclarationStructureBase
  implements PropertyDeclarationStructureClassIfc
{
  readonly kind: StructureKind.Property;
  hasAccessorKeyword: boolean;
  isStatic: boolean;
  constructor(isStatic: boolean, name: string);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<PropertyDeclarationStructure>,
    target: PropertyDeclarationImpl,
  ): void;
  /**
   * Create a `PropertyDeclarationImpl` from a `PropertyDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<PropertyDeclarationStructure>,
  ): PropertyDeclarationImpl;
  static fromSignature(
    isStatic: boolean,
    signature: PropertySignatureImpl,
  ): PropertyDeclarationImpl;
  toJSON(): StructureClassToJSON<PropertyDeclarationImpl>;
}

declare const PropertySignatureStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasQuestionToken: boolean;
    initializer?: stringOrWriterFunction | undefined;
    isReadonly: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
    type?: stringOrWriterFunction | undefined;
    typeStructure: TypeStructures | undefined;
  },
  typeof StandardStructureBase
>;

declare class PropertySignatureImpl
  extends PropertySignatureStructureBase
  implements PropertySignatureStructureClassIfc
{
  readonly kind: StructureKind.PropertySignature;
  constructor(name: string);
  /**
   * Create a `PropertySignatureImpl` from a `PropertySignatureStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<PropertySignatureStructure>,
  ): PropertySignatureImpl;
  toJSON(): StructureClassToJSON<PropertySignatureImpl>;
}

declare const SetAccessorDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly decorators: DecoratorImpl[];
    readonly docs: (JSDocImpl | string)[];
    isAbstract: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly parameters: ParameterDeclarationImpl[];
    returnType?: stringOrWriterFunction | undefined;
    returnTypeStructure: TypeStructures | undefined;
    scope?: Scope | undefined;
    readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
    readonly statementsSequence: AugmentedStatementStructures[];
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class SetAccessorDeclarationImpl
  extends SetAccessorDeclarationStructureBase
  implements SetAccessorDeclarationStructureClassIfc
{
  readonly kind: StructureKind.SetAccessor;
  isStatic: boolean;
  constructor(
    isStatic: boolean,
    name: string,
    setterParameter: ParameterDeclarationImpl,
  );
  /**
   * Create a `SetAccessorDeclarationImpl` from a `SetAccessorDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<SetAccessorDeclarationStructure>,
  ): SetAccessorDeclarationImpl;
  toJSON(): StructureClassToJSON<SetAccessorDeclarationImpl>;
}

/**
 * This is a helper for implementing methods of an array, so the proxy can report the correct results.
 *
 * Subclass methods you must implement:
 *
 * - static createProxy (returns new ShadowArrayImpl(innerElements).proxy)
 * - [BUILD_ARRAY_WRAPPER]
 * - [CONVERT_OUTER_TO_INNER]
 *
 * Your constructor should be protected, not public.
 */
declare abstract class ShadowArrayImpl<
  OuterType,
  InnerType extends InnerTypeElement<OuterType>,
> implements Omit<OuterType[], number | "length"> {
  #private;
  /** Our proxy to implement the array. */
  readonly proxy: OuterType[];
  protected constructor(innerElements: InnerType[]);
  get [Symbol.unscopables](): {
    [K in keyof unknown[]]?: boolean;
  };
  /**
   * @param innerElements {InnerTypeElement<OuterType>[]} the elements implementing the native type
   * @returns {OuterType[]} the proxy defining the wrapped type array.
   * @remarks `return new ShadowArrayImplSubclass(innerElements).proxy;`
   */
  static createProxy(innerElements: InnerTypeElement<unknown>[]): unknown[];
  /**
   * abstract to preserve subclass types
   *
   * `return new ShadowArrayImplSubclass(innerElements).proxy`
   */
  protected abstract [BUILD_ARRAY_WRAPPER](
    ...innerElements: InnerType[]
  ): OuterType[];
  protected abstract [CONVERT_OUTER_TO_INNER](outerType: OuterType): InnerType;
  /** proxy access to get length() */
  getLength(): number;
  /** proxy access to set length() */
  setLength(newLength: number): void;
  /** proxy prototype helper to set [index] */
  replaceAt(index: number, value: OuterType): void;
  at(index: number): OuterType | undefined;
  [Symbol.iterator](): ArrayIterator<OuterType>;
  pop(): OuterType | undefined;
  push(...outerItems: OuterType[]): number;
  concat(...items: readonly ConcatArray<OuterType>[]): OuterType[];
  join(separator?: string): string;
  reverse(): OuterType[];
  shift(): OuterType | undefined;
  slice(start?: number, end?: number): OuterType[];
  sort(compareFn?: (a: OuterType, b: OuterType) => number): OuterType[];
  splice(
    start: number,
    deleteCount?: number,
    ...outerItems: OuterType[]
  ): OuterType[];
  unshift(...outerItems: OuterType[]): number;
  indexOf(searchElement: OuterType, fromIndex?: number): number;
  lastIndexOf(searchElement: OuterType, fromIndex?: number): number;
  every<S extends OuterType>(
    predicate: (
      value: OuterType,
      index: number,
      array: OuterType[],
    ) => value is S,
    thisArg?: unknown,
  ): this is S[];
  some<S extends OuterType>(
    predicate: (
      value: OuterType,
      index: number,
      array: OuterType[],
    ) => value is S,
    thisArg?: unknown,
  ): boolean;
  forEach(
    callbackfn: (value: OuterType, index: number, array: OuterType[]) => void,
    thisArg?: unknown,
  ): void;
  map<U>(
    callbackfn: (value: OuterType, index: number, array: OuterType[]) => U,
    thisArg?: unknown,
  ): U[];
  filter<S extends OuterType>(
    predicate: (
      value: OuterType,
      index: number,
      array: OuterType[],
    ) => value is S,
    thisArg?: unknown,
  ): S[];
  reduce(
    callbackfn: (
      previousValue: OuterType,
      currentValue: OuterType,
      currentIndex: number,
      array: OuterType[],
    ) => OuterType,
  ): OuterType;
  reduceRight(
    callbackfn: (
      previousValue: OuterType,
      currentValue: OuterType,
      currentIndex: number,
      array: OuterType[],
    ) => OuterType,
  ): OuterType;
  find<S extends OuterType>(
    predicate: (
      value: OuterType,
      index: number,
      obj: OuterType[],
    ) => value is S,
    thisArg?: unknown,
  ): S | undefined;
  findIndex(
    predicate: (value: OuterType, index: number, obj: OuterType[]) => unknown,
    thisArg?: unknown,
  ): number;
  fill(outerValue: OuterType, start?: number, end?: number): OuterType[];
  copyWithin(target: number, start: number, end?: number): OuterType[];
  entries(): ArrayIterator<[number, OuterType]>;
  keys(): ArrayIterator<number>;
  values(): ArrayIterator<OuterType>;
  includes(searchElement: OuterType, fromIndex?: number): boolean;
  flatMap<U, This = undefined>(
    callback: (
      this: This,
      value: OuterType,
      index: number,
      array: OuterType[],
    ) => U | readonly U[],
    thisArg?: This,
  ): U[];
  flat<A, D extends number = 1>(this: A, depth?: D): FlatArray<A, D>[];
  findLast<S extends OuterType>(
    predicate: (
      value: OuterType,
      index: number,
      obj: OuterType[],
    ) => value is S,
    thisArg?: unknown,
  ): OuterType | S | undefined;
  findLastIndex(
    predicate: (value: OuterType, index: number, array: OuterType[]) => unknown,
    thisArg?: unknown,
  ): number;
  toReversed(): OuterType[];
  toSorted(compareFn?: (a: OuterType, b: OuterType) => number): OuterType[];
  toSpliced(
    start: number,
    deleteCount: number,
    ...outerItems: OuterType[]
  ): OuterType[];
  with(index: number, outerValue: OuterType): OuterType[];
}

declare const ShorthandPropertyAssignmentStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class ShorthandPropertyAssignmentImpl
  extends ShorthandPropertyAssignmentStructureBase
  implements ShorthandPropertyAssignmentStructureClassIfc
{
  readonly kind: StructureKind.ShorthandPropertyAssignment;
  constructor(name: string);
  /**
   * Create a `ShorthandPropertyAssignmentImpl` from a `ShorthandPropertyAssignmentStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<ShorthandPropertyAssignmentStructure>,
  ): ShorthandPropertyAssignmentImpl;
  toJSON(): StructureClassToJSON<ShorthandPropertyAssignmentImpl>;
}

declare const SourceFileStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly statements: (StatementStructureImpls | stringOrWriterFunction)[];
    readonly statementsSequence: AugmentedStatementStructures[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class SourceFileImpl
  extends SourceFileStructureBase
  implements SourceFileStructureClassIfc
{
  readonly kind: StructureKind.SourceFile;
  /**
   * Create a `SourceFileImpl` from a `SourceFileStructure`.
   * @param source - The structure to clone.
   */
  static clone(source: OptionalKind<SourceFileStructure>): SourceFileImpl;
  toJSON(): StructureClassToJSON<SourceFileImpl>;
}

declare const SpreadAssignmentStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class SpreadAssignmentImpl
  extends SpreadAssignmentStructureBase
  implements SpreadAssignmentStructureClassIfc
{
  readonly kind: StructureKind.SpreadAssignment;
  expression: stringOrWriterFunction;
  constructor(expression: stringOrWriterFunction);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<SpreadAssignmentStructure>,
    target: SpreadAssignmentImpl,
  ): void;
  /**
   * Create a `SpreadAssignmentImpl` from a `SpreadAssignmentStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<SpreadAssignmentStructure>,
  ): SpreadAssignmentImpl;
  toJSON(): StructureClassToJSON<SpreadAssignmentImpl>;
}

declare const TypeAliasDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasDeclareKeyword: boolean;
    isDefaultExport: boolean;
    isExported: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
    readonly typeParameters: (TypeParameterDeclarationImpl | string)[];
  },
  typeof StandardStructureBase
>;

declare class TypeAliasDeclarationImpl
  extends TypeAliasDeclarationStructureBase
  implements
    TypeAliasDeclarationStructureClassIfc,
    InnerTypeElement<TypeAliasDeclarationImpl>
{
  #private;
  readonly kind: StructureKind.TypeAlias;
  type: stringOrWriterFunction;
  constructor(name: string, type: stringOrWriterFunction | TypeStructures);
  get typeStructure(): TypeStructures;
  set typeStructure(value: TypeStructures);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<TypeAliasDeclarationStructure>,
    target: TypeAliasDeclarationImpl,
  ): void;
  /**
   * Create a `TypeAliasDeclarationImpl` from a `TypeAliasDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<TypeAliasDeclarationStructure>,
  ): TypeAliasDeclarationImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
  toJSON(): StructureClassToJSON<TypeAliasDeclarationImpl>;
}

declare const TypeParameterDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class TypeParameterDeclarationImpl
  extends TypeParameterDeclarationStructureBase
  implements TypeParameterDeclarationStructureClassIfc
{
  #private;
  readonly kind: StructureKind.TypeParameter;
  constraint?: stringOrWriterFunction | undefined;
  default?: stringOrWriterFunction | undefined;
  isConst: boolean;
  variance?: TypeParameterVariance;
  constructor(name: string);
  get constraintStructure(): TypeStructures | undefined;
  set constraintStructure(value: TypeStructures | undefined);
  get defaultStructure(): TypeStructures | undefined;
  set defaultStructure(value: TypeStructures | undefined);
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<TypeParameterDeclarationStructure>,
    target: TypeParameterDeclarationImpl,
  ): void;
  /**
   * Create a `TypeParameterDeclarationImpl` from a `TypeParameterDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<TypeParameterDeclarationStructure>,
  ): TypeParameterDeclarationImpl;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
  toJSON(): StructureClassToJSON<TypeParameterDeclarationImpl>;
}

declare const VariableDeclarationStructureBase: mixin_decorators.MixinClass<
  object,
  {
    hasExclamationToken: boolean;
    initializer?: stringOrWriterFunction | undefined;
    readonly leadingTrivia: stringOrWriterFunction[];
    name: string;
    readonly trailingTrivia: stringOrWriterFunction[];
    type?: stringOrWriterFunction | undefined;
    typeStructure: TypeStructures | undefined;
  },
  typeof StandardStructureBase
>;

declare class VariableDeclarationImpl
  extends VariableDeclarationStructureBase
  implements VariableDeclarationStructureClassIfc
{
  readonly kind: StructureKind.VariableDeclaration;
  constructor(
    name: string,
    typeStructure?: TypeStructures,
    initializer?: stringOrWriterFunction,
  );
  /**
   * Create a `VariableDeclarationImpl` from a `VariableDeclarationStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<VariableDeclarationStructure>,
  ): VariableDeclarationImpl;
  toJSON(): StructureClassToJSON<VariableDeclarationImpl>;
}

declare const VariableStatementStructureBase: mixin_decorators.MixinClass<
  object,
  {
    readonly docs: (JSDocImpl | string)[];
    hasDeclareKeyword: boolean;
    isDefaultExport: boolean;
    isExported: boolean;
    readonly leadingTrivia: stringOrWriterFunction[];
    readonly trailingTrivia: stringOrWriterFunction[];
  },
  typeof StandardStructureBase
>;

declare class VariableStatementImpl
  extends VariableStatementStructureBase
  implements
    VariableStatementStructureClassIfc,
    InnerTypeElement<VariableStatementImpl>
{
  readonly kind: StructureKind.VariableStatement;
  declarationKind?: VariableDeclarationKind;
  readonly declarations: VariableDeclarationImpl[];
  /** @internal */
  static [COPY_FIELDS](
    source: OptionalKind<VariableStatementStructure>,
    target: VariableStatementImpl,
  ): void;
  /**
   * Create a `VariableStatementImpl` from a `VariableStatementStructure`.
   * @param source - The structure to clone.
   */
  static clone(
    source: OptionalKind<VariableStatementStructure>,
  ): VariableStatementImpl;
  /** @internal */
  [GET_OUTER_TYPE](): this;
  toJSON(): StructureClassToJSON<VariableStatementImpl>;
}

//#endregion structure classes
//#region type structure classes

/**
 * `boolean[]`
 *
 * @see `IndexedAccessTypeStructureImpl` for `Foo["index"]`
 * @see `TupleTypeStructureImpl` for `[number, boolean]`
 */
declare class ArrayTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.Array> {
  readonly kind = TypeStructureKind.Array;
  objectType: TypeStructures;
  constructor(objectType: TypeStructures);
  static clone(other: ArrayTypeStructureImpl): ArrayTypeStructureImpl;
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/** `checkType` extends `extendsType` ? `trueType` : `falseType` */
declare class ConditionalTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.Conditional> {
  readonly kind = TypeStructureKind.Conditional;
  checkType: TypeStructures;
  extendsType: TypeStructures;
  trueType: TypeStructures;
  falseType: TypeStructures;
  constructor(conditionalParts: Partial<ConditionalTypeStructureParts>);
  static clone(
    other: ConditionalTypeStructureImpl,
  ): ConditionalTypeStructureImpl;
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/** ("new" | "get" | "set" | "") name<typeParameters>(parameters, ...restParameter) ("=\>" | ":" ) returnType */
declare class FunctionTypeStructureImpl extends TypeStructuresWithTypeParameters<TypeStructureKind.Function> {
  readonly kind: TypeStructureKind.Function;
  name: string;
  isConstructor: boolean;
  typeParameters: TypeParameterDeclarationImpl[];
  parameters: ParameterTypeStructureImpl[];
  restParameter: ParameterTypeStructureImpl | undefined;
  returnType: TypeStructures | undefined;
  writerStyle: FunctionWriterStyle;
  constructor(context: Partial<FunctionTypeContext>);
  static clone(other: FunctionTypeStructureImpl): FunctionTypeStructureImpl;
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/** @example `import("ts-morph", { with: { "resolution-mode": "import" } }).StatementStructures` */
declare class ImportTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.Import> {
  #private;
  argument: StringTypeStructureImpl;
  readonly kind: TypeStructureKind.Import;
  readonly attributes: ImportAttributeImpl[];
  readonly childTypes: TypeStructures[];
  constructor(
    argument: StringTypeStructureImpl,
    attributes: ImportAttributeImpl[],
    qualifier: LiteralTypeStructureImpl | QualifiedNameTypeStructureImpl | null,
    typeArguments: TypeStructures[],
  );
  get qualifier():
    | LiteralTypeStructureImpl
    | QualifiedNameTypeStructureImpl
    | null;
  set qualifier(
    value: LiteralTypeStructureImpl | QualifiedNameTypeStructureImpl | null,
  );
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
  static clone(other: ImportTypeStructureImpl): ImportTypeStructureImpl;
}

/**
 * @example
 * `Foo["index"]`
 * @see `ArrayTypeStructureImpl` for `boolean[]`
 * @see `MappedTypeStructureImpl` for `{ [key in keyof Foo]: boolean}`
 * @see `MemberedObjectTypeStructureImpl` for `{ [key: string]: boolean }`
 */
declare class IndexedAccessTypeStructureImpl extends TypeStructuresWithChildren<
  TypeStructureKind.IndexedAccess,
  [TypeStructures]
> {
  readonly kind = TypeStructureKind.IndexedAccess;
  objectType: TypeStructures;
  readonly childTypes: [TypeStructures];
  protected readonly startToken = "[";
  protected readonly joinChildrenToken = "";
  protected readonly endToken = "]";
  protected readonly maxChildCount = 1;
  constructor(objectType: TypeStructures, indexType: TypeStructures);
  static clone(
    other: IndexedAccessTypeStructureImpl,
  ): IndexedAccessTypeStructureImpl;
}

/** @example infer \<type\> (extends \<type\>)? */
declare class InferTypeStructureImpl extends TypeStructuresWithTypeParameters<TypeStructureKind.Infer> {
  readonly kind: TypeStructureKind.Infer;
  typeParameter: TypeParameterDeclarationImpl;
  constructor(typeParameter: TypeParameterDeclarationImpl);
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  static clone(other: InferTypeStructureImpl): InferTypeStructureImpl;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/** @example `Foo & Bar & ...` */
declare class IntersectionTypeStructureImpl extends TypeStructuresWithChildren<
  TypeStructureKind.Intersection,
  TypeStructures[]
> {
  readonly kind = TypeStructureKind.Intersection;
  protected readonly objectType: null;
  childTypes: TypeStructures[];
  protected readonly startToken = "";
  protected readonly joinChildrenToken = " & ";
  protected readonly endToken = "";
  protected readonly maxChildCount: number;
  constructor(childTypes?: TypeStructures[]);
  static clone(
    other: IntersectionTypeStructureImpl,
  ): IntersectionTypeStructureImpl;
}

/**
 * Literals (boolean, number, string, void, etc.), without quotes, brackets, or
 * anything else around them.  Leaf nodes.
 */
declare class LiteralTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.Literal> {
  #private;
  readonly kind = TypeStructureKind.Literal;
  readonly stringValue: string;
  constructor(literal: string);
  /**
   * Gets a singleton `LiteralTypeStructureImpl` for the given name.
   */
  static get(name: string): LiteralTypeStructureImpl;
  static clone(other: LiteralTypeStructureImpl): LiteralTypeStructureImpl;
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  [GET_OUTER_TYPE](): string;
}

/**
 * @example `{ readonly [key in keyof Foo]: boolean }`
 * @see `IndexedAccessTypedStructureImpl` for `Foo["index"]`
 * @see `ObjectLiteralTypedStructureImpl` for `{ [key: string]: boolean }`
 */
declare class MappedTypeStructureImpl extends TypeStructuresWithTypeParameters<TypeStructureKind.Mapped> {
  readonly kind: TypeStructureKind.Mapped;
  readonlyToken: "+readonly" | "-readonly" | "readonly" | undefined;
  parameter: TypeParameterDeclarationImpl;
  asName: TypeStructures | undefined;
  questionToken: "+?" | "-?" | "?" | undefined;
  type: TypeStructures | undefined;
  constructor(parameter: TypeParameterDeclarationImpl);
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  static clone(other: MappedTypeStructureImpl): MappedTypeStructureImpl;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/**
 * Properties, methods, getters, setters, and index signatures.  Very much like interfaces.  Usually in type aliases.
 * @example
 * ```typescript
 * {
 *    (callSignatureArgument) => string;
 *    new (constructSignatureArgument) => ClassName;
 *    get getterName(): symbol;
 *    [indexSignatureKey: string]: boolean;
 *    property: number;
 *    method(): void;
 *    set setterName(value: symbol);
 * }
 * ```
 * @see `MappedTypeStructureImpl` for `{ readonly [key in keyof Foo]: boolean }`
 */
declare class MemberedObjectTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.MemberedObject> {
  readonly kind = TypeStructureKind.MemberedObject;
  readonly callSignatures: CallSignatureDeclarationImpl[];
  readonly constructSignatures: ConstructSignatureDeclarationImpl[];
  readonly getAccessors: GetAccessorDeclarationImpl[];
  readonly indexSignatures: IndexSignatureDeclarationImpl[];
  readonly methods: MethodSignatureImpl[];
  readonly properties: PropertySignatureImpl[];
  readonly setAccessors: SetAccessorDeclarationImpl[];
  static clone(
    other: MemberedObjectTypeStructureImpl,
  ): MemberedObjectTypeStructureImpl;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/** @example `[a: number]` */
declare class NamedTupleMemberTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.NamedTupleMember> {
  readonly kind: TypeStructureKind.NamedTupleMember;
  readonly docs: JSDocImpl[];
  hasDotDotDotToken: boolean;
  name: string;
  hasQuestionToken: boolean;
  objectType: TypeStructures;
  constructor(name: string, objectType: TypeStructures);
  static clone(
    other: NamedTupleMemberTypeStructureImpl,
  ): NamedTupleMemberTypeStructureImpl;
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/**
 * Numbers (boolean, number, string, void, etc.), without quotes, brackets, or
 * anything else around them.  Leaf nodes.
 */
declare class NumberTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.Number> {
  #private;
  readonly kind = TypeStructureKind.Number;
  readonly numberValue: number;
  constructor(value: number);
  /**
   * Gets a singleton `NumberTypeStructureImpl` for the given name.
   */
  static get(name: number): NumberTypeStructureImpl;
  static clone(other: NumberTypeStructureImpl): NumberTypeStructureImpl;
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
}

/** @example `[boolean?]` */
declare class OptionalTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.Optional> {
  readonly kind: TypeStructureKind.Optional;
  objectType: TypeStructures;
  constructor(objectType: TypeStructures);
  static clone(other: OptionalTypeStructureImpl): OptionalTypeStructureImpl;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/** Just a parameter name and type for a `FunctionTypeStructureImpl`. */
declare class ParameterTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.Parameter> {
  readonly kind = TypeStructureKind.Parameter;
  name: string;
  typeStructure: TypeStructures | undefined;
  constructor(name: string, typeStructure: TypeStructures | undefined);
  static clone(other: ParameterTypeStructureImpl): ParameterTypeStructureImpl;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/** Wrap the child type in parentheses. */
declare class ParenthesesTypeStructureImpl extends TypeStructuresWithChildren<
  TypeStructureKind.Parentheses,
  [TypeStructures]
> {
  readonly kind = TypeStructureKind.Parentheses;
  protected readonly objectType: null;
  readonly childTypes: [TypeStructures];
  protected readonly startToken = "(";
  protected readonly joinChildrenToken = "";
  protected readonly endToken = ")";
  protected readonly maxChildCount = 1;
  constructor(childType: TypeStructures);
  static clone(
    other: ParenthesesTypeStructureImpl,
  ): ParenthesesTypeStructureImpl;
}

/** `("..." | "keyof" | "typeof" | "readonly" | "unique")[]` (object type) */
declare class PrefixOperatorsTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.PrefixOperators> {
  readonly kind = TypeStructureKind.PrefixOperators;
  operators: PrefixUnaryOperator[];
  objectType: TypeStructures;
  constructor(
    operators: readonly PrefixUnaryOperator[],
    objectType: TypeStructures,
  );
  static clone(
    other: PrefixOperatorsTypeStructureImpl,
  ): PrefixOperatorsTypeStructureImpl;
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/** @example `Foo.bar.baz...` */
declare class QualifiedNameTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.QualifiedName> {
  readonly kind = TypeStructureKind.QualifiedName;
  childTypes: string[];
  constructor(childTypes?: string[]);
  static clone(
    other: QualifiedNameTypeStructureImpl,
  ): QualifiedNameTypeStructureImpl;
  /** @internal */
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
}

/** Strings, encased in double quotes.  Leaf nodes. */
declare class StringTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.String> {
  #private;
  readonly kind = TypeStructureKind.String;
  readonly stringValue: string;
  constructor(literal: string);
  /**
   * Gets a singleton `StringTypeStructureImpl` for the given name.
   */
  static get(name: string): StringTypeStructureImpl;
  static clone(other: StringTypeStructureImpl): StringTypeStructureImpl;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
}

/** @example `one${"A" | "B"}two${"C" | "D"}three` */
declare class TemplateLiteralTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.TemplateLiteral> {
  readonly kind = TypeStructureKind.TemplateLiteral;
  head: string;
  spans: [TypeStructures, string][];
  constructor(head: string, spans: [TypeStructures, string][]);
  static clone(
    other: TemplateLiteralTypeStructureImpl,
  ): TemplateLiteralTypeStructureImpl;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/**
 * @example
 * `[number, boolean]`
 * @see `ArrayTypeStructureImpl` for `boolean[]`
 * @see `IndexedAccessTypeStructureImpl` for `Foo["index"]`
 * @see `NamedTupleMemberTypeStructureImpl` for `[foo: boolean]`
 */
declare class TupleTypeStructureImpl extends TypeStructuresWithChildren<
  TypeStructureKind.Tuple,
  TypeStructures[]
> {
  readonly kind = TypeStructureKind.Tuple;
  protected readonly objectType: null;
  childTypes: TypeStructures[];
  protected readonly startToken = "[";
  protected readonly joinChildrenToken = ", ";
  protected readonly endToken = "]";
  protected readonly maxChildCount: number;
  constructor(childTypes?: TypeStructures[]);
  static clone(other: TupleTypeStructureImpl): TupleTypeStructureImpl;
}

/**
 * This resolves type parameters, as opposed to defining them.
 *
 * @example
 * `Pick<NumberStringType, "repeatForward">`
 * @see `TypeParameterDeclarationImpl` for `Type<Foo extends object>`
 */
declare class TypeArgumentedTypeStructureImpl extends TypeStructuresWithChildren<
  TypeStructureKind.TypeArgumented,
  TypeStructures[]
> {
  readonly kind = TypeStructureKind.TypeArgumented;
  objectType: TypeStructures;
  childTypes: TypeStructures[];
  protected readonly startToken = "<";
  protected readonly joinChildrenToken = ", ";
  protected readonly endToken = ">";
  protected readonly maxChildCount: number;
  constructor(objectType: TypeStructures, childTypes?: TypeStructures[]);
  static clone(
    other: TypeArgumentedTypeStructureImpl,
  ): TypeArgumentedTypeStructureImpl;
}

/** @example assert condition is true */
declare class TypePredicateTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.TypePredicate> {
  readonly kind: TypeStructureKind.TypePredicate;
  hasAssertsKeyword: boolean;
  parameterName: LiteralTypeStructureImpl;
  isType: TypeStructures | null;
  constructor(
    hasAssertsKeyword: boolean,
    parameterName: LiteralTypeStructureImpl,
    isType?: TypeStructures | null,
  );
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  static clone(
    other: TypePredicateTypeStructureImpl,
  ): TypePredicateTypeStructureImpl;
  /** @internal */
  [STRUCTURE_CHILDREN](): IterableIterator<AugmentedStructures>;
}

/** @example `Foo | Bar | ...` */
declare class UnionTypeStructureImpl extends TypeStructuresWithChildren<
  TypeStructureKind.Union,
  TypeStructures[]
> {
  readonly kind = TypeStructureKind.Union;
  protected readonly objectType: null;
  childTypes: TypeStructures[];
  protected readonly startToken = "";
  protected readonly joinChildrenToken = " | ";
  protected readonly endToken = "";
  protected readonly maxChildCount: number;
  constructor(childTypes?: TypeStructures[]);
  static clone(other: UnionTypeStructureImpl): UnionTypeStructureImpl;
}

/** Wrappers for writer functions from external sources.  Leaf nodes. */
declare class WriterTypeStructureImpl extends TypeStructuresBase<TypeStructureKind.Writer> {
  readonly kind = TypeStructureKind.Writer;
  /** @internal */
  protected [WRITER_FUNCTION_KEY]: (writer: CodeBlockWriter) => void;
  constructor(writer: WriterFunction);
  static clone(other: WriterTypeStructureImpl): WriterTypeStructureImpl;
}

//#endregion type structure classes
//#region statement structure classes

/** @example `{\n  // other statements\n}` */
declare class BlockStatementImpl extends StatementWithTrivia<StatementStructureKind.Block> {
  readonly kind = StatementStructureKind.Block;
  readonly statementsSequence: AugmentedStatementStructures[];
  static clone(source: BlockStatementImpl): BlockStatementImpl;
  protected static [COPY_FIELDS](
    source: BlockStatementImpl,
    target: BlockStatementImpl,
  ): void;
  protected [WRITE_BETWEEN_TRIVIA](writer: CodeBlockWriter): void;
}

/** @example `break;` */
declare class KeywordStatementImpl extends StatementWithTrivia<StatementStructureKind.Keyword> {
  readonly kind = StatementStructureKind.Keyword;
  readonly keyword: KeywordStatementEnum;
  label?: string;
  constructor(keyword: KeywordStatementEnum, label?: string);
  static clone(source: KeywordStatementImpl): KeywordStatementImpl;
  protected [WRITE_BETWEEN_TRIVIA](writer: CodeBlockWriter): void;
}

/** For unparsed strings the user provides.  You should never need to construct these manually. */
declare class UnknownStringStatementImpl
  extends StatementStructuresBase<StatementStructureKind.UnknownString>
  implements InnerTypeElement<string>
{
  statement: string;
  readonly kind = StatementStructureKind.UnknownString;
  constructor(statement: string);
  static clone(other: UnknownStringStatementImpl): UnknownStringStatementImpl;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
  [GET_OUTER_TYPE](): string;
}

/**
 * For `WriterFunction` objects the user provides.  You should never need to construct these manually.
 * @deprecated
 */
declare class UnknownWriterStatementImpl
  extends StatementStructuresBase<StatementStructureKind.UnknownWriter>
  implements InnerTypeElement<WriterFunction>
{
  readonly kind = StatementStructureKind.UnknownWriter;
  /** @internal */
  protected [WRITER_FUNCTION_KEY]: (writer: CodeBlockWriter) => void;
  constructor(writer: WriterFunction);
  static clone(other: UnknownWriterStatementImpl): UnknownWriterStatementImpl;
  [GET_OUTER_TYPE](): WriterFunction;
}

//#endregion statement structure classes
//#region expression structure classes

/** For unparsed strings the user provides.  You should never need to construct these manually. */
declare class LiteralExpressionImpl extends ExpressionStructureBase<ExpressionStructureKind.Literal> {
  readonly kind = ExpressionStructureKind.Literal;
  value: bigint | boolean | number | string;
  constructor(value: bigint | boolean | number | string);
  static clone(other: LiteralExpressionImpl): LiteralExpressionImpl;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
}

declare class QualifiedNameExpressionImpl extends ExpressionStructureBase<ExpressionStructureKind.QualifiedName> {
  readonly kind = ExpressionStructureKind.QualifiedName;
  readonly names: string[];
  constructor(names: readonly string[]);
  static clone(other: QualifiedNameExpressionImpl): QualifiedNameExpressionImpl;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
}

/** For unparsed strings the user provides.  You should never need to construct these manually. */
declare class UnknownStringExpressionImpl extends ExpressionStructureBase<ExpressionStructureKind.UnknownString> {
  readonly kind = ExpressionStructureKind.UnknownString;
  readonly value: string;
  constructor(value: string);
  static clone(other: UnknownStringExpressionImpl): UnknownStringExpressionImpl;
  protected [WRITER_FUNCTION_KEY](writer: CodeBlockWriter): void;
}

//#endregion expression structure classes
export {
  ArrayTypeStructureImpl,
  BlockStatementImpl,
  CallSignatureDeclarationImpl,
  ClassDeclarationImpl,
  ClassFieldStatementsMap,
  ClassMembersMap,
  ClassStaticBlockDeclarationImpl,
  ClassSupportsStatementsFlags,
  ConditionalTypeStructureImpl,
  ConstructSignatureDeclarationImpl,
  ConstructorDeclarationImpl,
  ConstructorDeclarationOverloadImpl,
  DecoratorImpl,
  EnumDeclarationImpl,
  EnumMemberImpl,
  ExportAssignmentImpl,
  ExportDeclarationImpl,
  ExportManager,
  ExportSpecifierImpl,
  ExpressionStructureKind,
  FunctionDeclarationImpl,
  FunctionDeclarationOverloadImpl,
  FunctionTypeStructureImpl,
  FunctionWriterStyle,
  GetAccessorDeclarationImpl,
  ImportAttributeImpl,
  ImportDeclarationImpl,
  ImportManager,
  ImportSpecifierImpl,
  ImportTypeStructureImpl,
  IndexSignatureDeclarationImpl,
  IndexedAccessTypeStructureImpl,
  InferTypeStructureImpl,
  InterfaceDeclarationImpl,
  IntersectionTypeStructureImpl,
  JSDocImpl,
  JSDocTagImpl,
  JsxAttributeImpl,
  JsxElementImpl,
  JsxSelfClosingElementImpl,
  JsxSpreadAttributeImpl,
  KeywordStatementEnum,
  KeywordStatementImpl,
  LiteralExpressionImpl,
  LiteralTypeStructureImpl,
  MappedTypeStructureImpl,
  MemberedObjectTypeStructureImpl,
  MemberedTypeToClass,
  MethodDeclarationImpl,
  MethodDeclarationOverloadImpl,
  MethodSignatureImpl,
  ModuleDeclarationImpl,
  NamedTupleMemberTypeStructureImpl,
  NumberTypeStructureImpl,
  OptionalTypeStructureImpl,
  ParameterDeclarationImpl,
  ParameterTypeStructureImpl,
  ParenthesesTypeStructureImpl,
  PrefixOperatorsTypeStructureImpl,
  PropertyAssignmentImpl,
  PropertyDeclarationImpl,
  PropertySignatureImpl,
  QualifiedNameExpressionImpl,
  QualifiedNameTypeStructureImpl,
  SetAccessorDeclarationImpl,
  ShorthandPropertyAssignmentImpl,
  SourceFileImpl,
  SpreadAssignmentImpl,
  StatementStructureKind,
  StringTypeStructureImpl,
  TemplateLiteralTypeStructureImpl,
  TupleTypeStructureImpl,
  TypeAliasDeclarationImpl,
  TypeArgumentedTypeStructureImpl,
  TypeMembersMap,
  TypeParameterDeclarationImpl,
  TypePredicateTypeStructureImpl,
  TypeStructureKind,
  UnionTypeStructureImpl,
  UnknownStringExpressionImpl,
  UnknownStringStatementImpl,
  UnknownWriterStatementImpl,
  VariableDeclarationImpl,
  VariableStatementImpl,
  VoidNodeToStructureConsole,
  WriterTypeStructureImpl,
  forEachAugmentedStructureChild,
  getAugmentedStructure,
  isClassMemberStructure,
  isExpressionStructure,
  isJsxStructure,
  isObjectLiteralExpressionPropertyStructure,
  isStatementStructure,
  isStatementedStructure,
  isTSMorphStatementedStructure,
  isTypeElementMemberStructure,
  parseLiteralType,
};
export type {
  AbstractableNodeStructureClassIfc,
  AccessorMirrorGetter,
  AddExportContext,
  AddImportContext,
  AmbientableNodeStructureClassIfc,
  AsyncableNodeStructureClassIfc,
  AugmentedStatementStructures,
  AugmentedStatementedStructures,
  AugmentedStructures,
  CallSignatureDeclarationStructureClassIfc,
  ClassAbstractMemberQuestion,
  ClassAsyncMethodQuestion,
  ClassBodyStatementsGetter,
  ClassDeclarationStructureClassIfc,
  ClassDeclarationWithImplementsTypeStructures,
  ClassFieldStatement,
  ClassGeneratorMethodQuestion,
  ClassHeadStatementsGetter,
  ClassMemberImpl,
  ClassMemberStructureImpls,
  ClassScopeMemberQuestion,
  ClassStatementsGetter,
  ClassStaticBlockDeclarationStructureClassIfc,
  ClassTailStatementsGetter,
  ConditionalTypeStructureParts,
  ConstructSignatureDeclarationStructureClassIfc,
  ConstructorBodyStatementsGetter,
  ConstructorDeclarationOverloadStructureClassIfc,
  ConstructorDeclarationStructureClassIfc,
  ConstructorHeadStatementsGetter,
  ConstructorTailStatementsGetter,
  DecoratableNodeStructureClassIfc,
  DecoratorStructureClassIfc,
  EnumDeclarationStructureClassIfc,
  EnumMemberStructureClassIfc,
  ExclamationTokenableNodeStructureClassIfc,
  ExportAssignmentStructureClassIfc,
  ExportDeclarationStructureClassIfc,
  ExportSpecifierStructureClassIfc,
  ExportableNodeStructureClassIfc,
  ExpressionStructures,
  FunctionDeclarationOverloadStructureClassIfc,
  FunctionDeclarationStructureClassIfc,
  FunctionTypeContext,
  GeneratorableNodeStructureClassIfc,
  GetAccessorDeclarationStructureClassIfc,
  ImportAttributeStructureClassIfc,
  ImportDeclarationStructureClassIfc,
  ImportSpecifierStructureClassIfc,
  IndexSignatureDeclarationStructureClassIfc,
  IndexSignatureResolver,
  InitializerExpressionableNodeStructureClassIfc,
  InterfaceDeclarationStructureClassIfc,
  InterfaceDeclarationWithExtendsTypeStructures,
  InterfaceMemberStructureImpls,
  JSDocStructureClassIfc,
  JSDocTagStructureClassIfc,
  JSDocableNodeStructureClassIfc,
  JsxAttributeStructureClassIfc,
  JsxElementStructureClassIfc,
  JsxSelfClosingElementStructureClassIfc,
  JsxSpreadAttributeStructureClassIfc,
  JsxStructureImpls,
  KindedExpressionStructure,
  KindedStatementStructure,
  KindedTypeStructure,
  MemberedStatementsKey,
  MethodDeclarationOverloadStructureClassIfc,
  MethodDeclarationStructureClassIfc,
  MethodSignatureStructureClassIfc,
  ModuleDeclarationStructureClassIfc,
  NameableNodeStructureClassIfc,
  NamedClassMemberImpl,
  NamedNodeStructureClassIfc,
  NamedTypeMemberImpl,
  NodeToStructureConsole,
  ObjectLiteralExpressionPropertyStructureImpls,
  OverrideableNodeStructureClassIfc,
  ParameterDeclarationStructureClassIfc,
  ParameteredNodeStructureClassIfc,
  PrefixUnaryOperator,
  PropertyAssignmentStructureClassIfc,
  PropertyDeclarationStructureClassIfc,
  PropertyInitializerGetter,
  PropertySignatureStructureClassIfc,
  QuestionTokenableNodeStructureClassIfc,
  ReadonlyTypeMembersMap,
  ReadonlyableNodeStructureClassIfc,
  ReturnTypedNodeStructureClassIfc,
  ReturnTypedNodeTypeStructure,
  ScopedNodeStructureClassIfc,
  SetAccessorDeclarationStructureClassIfc,
  ShorthandPropertyAssignmentStructureClassIfc,
  SourceFileStructureClassIfc,
  SpreadAssignmentStructureClassIfc,
  StatementStructureImpls,
  StatementedNodeStructureClassIfc,
  StructureClassIfc,
  StructureImpls,
  TSMorphStatementedStructureImpls,
  TypeAliasDeclarationStructureClassIfc,
  TypeElementMemberStructureImpls,
  TypeMemberImpl,
  TypeParameterDeclarationStructureClassIfc,
  TypeParameterWithTypeStructures,
  TypeParameteredNodeStructureClassIfc,
  TypeStructures,
  TypeStructuresOrNull,
  TypedNodeStructureClassIfc,
  TypedNodeTypeStructure,
  VariableDeclarationStructureClassIfc,
  VariableStatementStructureClassIfc,
  stringOrWriterFunction,
  stringWriterOrStatementImpl,
};
