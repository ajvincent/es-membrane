import {
  Scope,
  VariableDeclarationKind,
  type WriterFunction,
} from "ts-morph";

import {
  ClassDeclarationImpl,
  IndexedAccessTypeStructureImpl,
  IntersectionTypeStructureImpl,
  JSDocImpl,
  JSDocTagImpl,
  LiteralTypeStructureImpl,
  MethodDeclarationImpl,
  MethodSignatureImpl,
  ParameterDeclarationImpl,
  PrefixOperatorsTypeStructureImpl,
  StringTypeStructureImpl,
  SourceFileImpl,
  TupleTypeStructureImpl,
  TypeArgumentedTypeStructureImpl,
  TypeMembersMap,
  VariableDeclarationImpl,
  VariableStatementImpl,
} from "#stage_two/snapshot/source/exports.js";

import {
  getClassInterfaceName,
  getStructureClassBaseName,
  getStructureImplName,
  getStructureMixinName,
} from "#utilities/source/StructureNameTransforms.js";

import CallExpressionStatementImpl from "../pseudoExpressions/statements/CallExpression.js";
import SatisfiesStatementImpl from "../pseudoExpressions/statements/SatisfiesStatement.js";

import { UnionMap } from "../vanilla/UnionMap.js";

import BaseClassModule from "./BaseClassModule.js";
import InterfaceModule from "./InterfaceModule.js";
import sortClassMembers from "./sortClassMembers.js";

import type {
  StructureModuleModifierTraps
} from "../types/StructureModuleModifierTraps.js";

import {
  StructureModifiersMap
} from "../build/structures/specialCases/map.js";

export class StructureModule extends BaseClassModule
{
  static readonly map = new Map<string, StructureModule>;

  static #getFieldsName(this: void, name: string): string {
    return name + "Fields";
  }

  readonly baseName: string;
  readonly exportName: string;
  readonly #interfaceModule: InterfaceModule;
  #flatTypeMembers?: TypeMembersMap;

  readonly modifiers: StructureModuleModifierTraps | undefined;

  constructor(
    baseName: string,
    interfaceModule: InterfaceModule,
  )
  {
    const structureName = getStructureImplName(baseName);
    super("source/structures/standard", structureName, false);
    StructureModule.map.set(structureName, this);

    this.baseName = baseName;
    this.exportName = structureName;
    this.#interfaceModule = interfaceModule;

    this.modifiers = StructureModifiersMap.get(this.exportName);
  }

  createStaticCloneMethod(): MethodSignatureImpl
  {
    this.addImports("ts-morph", [], ["OptionalKind"]);
    const method = new MethodSignatureImpl("clone");

    const jsDoc = new JSDocImpl();
    jsDoc.description = `Create a \`${getStructureImplName(this.baseName)}\` from a \`${this.baseName}\`.`;
    const sourceParamTag = new JSDocTagImpl("param");
    sourceParamTag.text = "source - The structure to clone.";
    jsDoc.tags.push(sourceParamTag);
    method.docs.push(jsDoc);

    const sourceParam = new ParameterDeclarationImpl("source");
    sourceParam.typeStructure = new TypeArgumentedTypeStructureImpl(
      LiteralTypeStructureImpl.get("OptionalKind"),
      [LiteralTypeStructureImpl.get(this.baseName)]
    );

    method.parameters.push(sourceParam);

    method.returnTypeStructure = LiteralTypeStructureImpl.get(this.exportName);
    return method;
  }

  public getFlatTypeMembers(): TypeMembersMap
  {
    if (this.#flatTypeMembers)
      return this.#flatTypeMembers;

    const map = new TypeMembersMap;
    map.addMembers(Array.from(this.#interfaceModule.typeMembers.values()));
    this.#interfaceModule.extendsSet.forEach(extendsName => {
      const childInterface = InterfaceModule.decoratorsMap.get(getClassInterfaceName(extendsName))!;
      map.addMembers(Array.from(childInterface.typeMembers.values()));
    });

    this.#flatTypeMembers = map;
    return map;
  }

  public isStatemented(): boolean {
    return this.#interfaceModule.extendsSet.has("StatementedNodeStructure");
  }

  protected getSourceFileImpl(): SourceFileImpl {
    const sourceFile = new SourceFileImpl;

    const mixinBase = this.#buildMixinBase();
    const mixinClass = this.#buildClass();
    const satisfiesWriter = this.#getSatisfiesStatement().writerFunction;
    const classesMapWriter = this.#addToStructureClassesMapStatement();

    sourceFile.statements.push(
      "//#region preamble",
      ...this.importManager.getDeclarations(),
      "//#endregion preamble",

      mixinBase,
      mixinClass,
      satisfiesWriter,
      classesMapWriter
    );

    return sourceFile;
  }

  #buildMixinBase(): VariableStatementImpl
  {
    const extendsKeys = Array.from(this.#interfaceModule.extendsSet.keys());

    const extendsFields = extendsKeys.map(StructureModule.#getFieldsName);
    const extendsMixins = extendsKeys.map(getStructureMixinName);

    this.addImports(
      "source/structures/standard/StandardStructureBase.js",
      [
        "StandardStructureBase",
      ],
      []
    );

    for (const key of extendsKeys) {
      const mixin = getStructureMixinName(key);
      const field = StructureModule.#getFieldsName(key);
      this.addImports(
        `source/decorators/standard/${mixin}.js`,
        [mixin],
        [field]
      );
    }

    this.importManager.addImports({
      pathToImportedModule: "mixin-decorators",
      isDefaultImport: true,
      isPackageImport: true,
      isTypeOnly: false,
      importNames: ["MultiMixinBuilder"]
    });

    const structureBase = new VariableDeclarationImpl(
      getStructureClassBaseName(this.baseName)
    );

    structureBase.initializer = new CallExpressionStatementImpl({
      name: "MultiMixinBuilder",
      typeParameters: [
        new TupleTypeStructureImpl(
          extendsFields.map((fieldName => LiteralTypeStructureImpl.get(fieldName)))
        ),
        new PrefixOperatorsTypeStructureImpl(
          ["typeof"],
          LiteralTypeStructureImpl.get("StandardStructureBase")
        )
      ],
      parameters: [
        `[${extendsMixins.join(",\n")}]`,
        `StandardStructureBase`
      ]
    }).writerFunction;

    const statement = new VariableStatementImpl;
    statement.declarationKind = VariableDeclarationKind.Const;
    statement.declarations.push(structureBase);
    return statement;
  }

  #buildClass(): ClassDeclarationImpl {
    const classDecl = new ClassDeclarationImpl;

    const interfaceName = getClassInterfaceName(this.baseName);
    this.addImports("public", [], [interfaceName]);
    classDecl.name = this.exportName;
    classDecl.isExported = true;
    classDecl.extendsStructure = LiteralTypeStructureImpl.get(getStructureClassBaseName(this.baseName));
    classDecl.implementsSequence.push(LiteralTypeStructureImpl.get(interfaceName));
    this.classMembersMap!.moveMembersToClass(classDecl);

    // built-in statement structures: add GET_OUTER_TYPE for statementsSequence support
    const statementStructures: readonly string[] = UnionMap.get("StatementStructures")!;
    if (statementStructures.includes(this.baseName)) {
      this.addImports("internal", ["GET_OUTER_TYPE"], ["InnerTypeElement"]);

      classDecl.implementsSequence.push(
        new TypeArgumentedTypeStructureImpl(LiteralTypeStructureImpl.get("InnerTypeElement"), [
          LiteralTypeStructureImpl.get(this.exportName)
        ])
      );

      const getOuterType = new MethodDeclarationImpl(false, "[GET_OUTER_TYPE]");
      getOuterType.scope = Scope.Public;
      const jsDoc = new JSDocImpl();
      const tag = new JSDocTagImpl("internal");
      jsDoc.tags.push(tag);
      getOuterType.docs.push(jsDoc);
      getOuterType.returnTypeStructure = LiteralTypeStructureImpl.get("this");
      getOuterType.statements.push("return this;");
      classDecl.methods.push(getOuterType);
    }

    sortClassMembers(classDecl);

    return classDecl;
  }

  #getSatisfiesStatement(): SatisfiesStatementImpl
  {
    this.addImports(
      "internal",
      [],
      [
        "CloneableStructure",
        "ExtractStructure"
      ]
    );

    this.addImports("ts-morph", [], [this.baseName]);

    this.addImports(
      "type-fest",
      [],
      [
        "Class"
      ]
    );

    return new SatisfiesStatementImpl(
      this.exportName,
      new IntersectionTypeStructureImpl([
        new TypeArgumentedTypeStructureImpl(
          LiteralTypeStructureImpl.get("CloneableStructure"),
          [
            LiteralTypeStructureImpl.get(this.baseName),
            LiteralTypeStructureImpl.get(this.exportName)
          ]
        ),

        new TypeArgumentedTypeStructureImpl(
          LiteralTypeStructureImpl.get("Class"),
          [
            new TypeArgumentedTypeStructureImpl(
              LiteralTypeStructureImpl.get("ExtractStructure"),
              [
                new IndexedAccessTypeStructureImpl(
                  LiteralTypeStructureImpl.get(this.baseName),
                  StringTypeStructureImpl.get("kind")
                )
              ]
            )
          ]
        )
      ])
    );
  }

  #addToStructureClassesMapStatement(): WriterFunction
  {
    this.addImports("ts-morph", ["StructureKind"], []);
    this.addImports("source/base/StructureClassesMap.js", ["StructureClassesMap"], []);
    return new CallExpressionStatementImpl({
      name: "StructureClassesMap.set",
      parameters: [
        `StructureKind.${this.#interfaceModule.structureKindName!}`,
        this.exportName
      ]
    }).writerFunction;
  }
}
