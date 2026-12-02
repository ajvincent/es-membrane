/* Requirements:
- we need an ExpressionStructures union to capture expressions
- child statement groups (ordered CSV)
- which child group gets expressions? (include "(none)" option)
- statement group restrictions: name: (default: AugmentedStatementStructures[])
- allow skipBracesIfPossible?
- expression names (ordered CSV)
- expressions required?
- expression type restrictions: name: (default: ExpressionStructures)
- example of the statement for TSDoc
*/
import assert from "node:assert/strict";

import {
  printStructure,
  StructureKind,
  type SourceFile,
} from "ts-morph";

import {
  input,
  select,
  checkbox,
  confirm,
} from "@inquirer/prompts";

import {
  ClassDeclarationImpl,
  ClassMembersMap,
  ImportManager,
  SourceFileImpl,
  EnumDeclarationImpl,
  /*
  type QualifiedNameTypeStructureImpl,
  type TypeArgumentedTypeStructureImpl,
  TypeStructureKind,
  */
  VoidTypeNodeToTypeStructureConsole,
  getTypeAugmentedStructure,
  ImportDeclarationImpl,
} from "#stage_one/snapshot/source/exports.js";

/*
import BlockStatement from "#stage_two/generation/pseudoExpressions/statements/BlockStatement.js";

import CallExpressionStatementImpl, {
  CallExpressionStatementContext
} from "#stage_two/generation/pseudoExpressions/statements/CallExpression.js";
*/

import {
  pathToModule
} from "#utilities/source/AsyncSpecModules.js";

import getTS_SourceFile from "#utilities/source/getTS_SourceFile.js";

import {
  stageDir
} from "../pre-build/constants.js";

await main();

interface Configuration {
  readonly isDryRun: boolean;
  readonly kind: string;
  readonly className: `${string}StatementImpl`;
  readonly exampleDoc: string;
  readonly statementGroups: readonly string[];
  readonly optionalGroups: readonly string[];
  readonly skipBracesIfPossible: readonly string[];
  readonly groupWithExpressions: string;
  readonly expressionNames: readonly string[];
}

async function main(): Promise<void> {
  const availableTypes: readonly Record<"value", string>[] = getAvailableTypes();
  const classConfiguration = await askConfiguration(availableTypes);

  const builder = new TemplateBuilder(classConfiguration);
  builder.build();
  const classFile: SourceFileImpl = builder.sourceFile;

  console.log("Here is the proposed output: ");
  console.log(printStructure(classFile));

  const accepted = await confirm({
    message: "Is this okay?",
  });

  if (!accepted)
    await saveSourceAndExit(classConfiguration, classFile);
}

function getAvailableTypes(): readonly Record<"value", string>[] {
  const enumsFile: SourceFile = getTS_SourceFile(stageDir, "source/base/StatementStructureKind.ts");
  const kindEnum: EnumDeclarationImpl = getTypeAugmentedStructure(
    enumsFile.getEnumOrThrow("StatementStructureKind"),
    VoidTypeNodeToTypeStructureConsole,
    true,
    StructureKind.Enum
  ).rootStructure;

  return kindEnum.members.map(member => {
    return { value: member.value as string };
  });
}

async function askConfiguration(availableTypes: readonly Record<"value", string>[]): Promise<Configuration> {
  const isDryRun = await confirm({
    message: "Is this a dry run?"
  });

  const kind = await select({
    message: "Which kind of statement class will I create today?",
    choices: availableTypes,
  });

  const className: `${string}StatementImpl` = await input({
    message: "What class name will I create?",
    default: kind + "StatementImpl",
    pattern: /StatementImpl$/,
    patternError: "The class name must end with 'StatementImpl'.",
    prefill: "editable",
  }) as `${string}StatementImpl`;

  const exampleDoc: string = await input({
    message: "Enter an example of this statement, without new lines.  I will add it to the TSDoc for this class."
  });

  const statementGroups: readonly string[] = (await input({
    message: "Enter a CSV of the statement groups you want.  I will strip out spaces."
  })).split(",").map(group => group.trim());

  const optionalGroups: readonly string[] = await checkbox({
    message: "Which statement groups are optional?",
    choices: SimpleChoice.buildArray(...statementGroups)
  });

  const skipBracesIfPossible: readonly string[] = await checkbox({
    message: "Which statement groups may skip block braces?",
    choices: SimpleChoice.buildArray(...statementGroups)
  });

  const groupWithExpressions: string = await select({
    message: "Which statement group gets expressions?",
    choices: SimpleChoice.buildArray(...statementGroups, "(none)")
  });

  const expressionNames: readonly string[] = (await input({
    message: "Enter a CSV of the expression names you want.  I will strip out spaces."
  })).split(",").map(name => name.trim());

  return {
    isDryRun,
    kind,
    className,
    exampleDoc,
    statementGroups,
    optionalGroups,
    skipBracesIfPossible,
    groupWithExpressions,
    expressionNames,
  };
}

class SimpleChoice {
  public static buildArray(
    this: void,
    ...values: string[]
  ): readonly SimpleChoice[]
  {
    return values.map(value => new SimpleChoice(value));
  }

  public readonly value: string;

  constructor(
    value: string
  )
  {
    this.value = value;
  }
}

class TemplateBuilder {
  readonly #configuration: Configuration;
  readonly sourceFile: SourceFileImpl;
  readonly #importManager: ImportManager;
  readonly #classDecl: ClassDeclarationImpl;
  readonly #classMembersMap: ClassMembersMap;

  constructor(classConfiguration: Configuration) {
    this.#configuration = classConfiguration;
    this.sourceFile = getTypeAugmentedStructure(
      getTS_SourceFile(stageDir, "source/utilities/stubs/statement/StatementWithChildren.subclass.ts"),
      VoidTypeNodeToTypeStructureConsole,
      true,
      StructureKind.SourceFile
    ).rootStructure;

    this.#importManager = ImportManager.fromSourceFile(
      pathToModule(stageDir, getRelativePathToModule(classConfiguration)),
      this.sourceFile
    );

    this.#classDecl = this.sourceFile.statements.findLast(
      statement => statement instanceof ClassDeclarationImpl
    )!;

    this.#classMembersMap = ClassMembersMap.fromClassDeclaration(this.#classDecl);
    void this.#classMembersMap;

    void assert;
  }

  public build(): void {
    this.#classDecl.name = this.#configuration.className;
    this.#fixExtends();
    this.#fixSatisfiesStatement();
    this.#fixStructureClassesMap();
    this.#replaceImports();
  }

  #fixExtends(): void {

  }

  #fixSatisfiesStatement(): void {

  }

  #fixStructureClassesMap(): void {

  }

  #replaceImports(): void {
    const lastImportIndex = this.sourceFile.statements.findLastIndex(s => s instanceof ImportDeclarationImpl) + 1;
    this.sourceFile.statements.splice(0, lastImportIndex, ...this.#importManager.getDeclarations());
  }
}

function getRelativePathToModule(
  classConfiguration: Configuration
): string
{
  return `source/structures/statement/${classConfiguration.className}.ts`;
}

async function saveSourceAndExit(
  classConfiguration: Configuration,
  classFile: SourceFileImpl
): Promise<void>
{
  const pathToClassModule: string = getRelativePathToModule(classConfiguration);

  if (!classConfiguration.isDryRun) {
    const sourceFile = getTS_SourceFile(stageDir, getRelativePathToModule(classConfiguration));
    sourceFile.set(classFile);
    await sourceFile.save();
  }

  console.log(`
Your stub class file should now be at "${pathToClassModule}".

You are still responsible for filling out:

- constructor

You also need to:
- [ ] Update source/bootstrap/convertStatementNode.ts for the new structure and its matching statement node.
- [ ] Do a build, so the new statement structure class arrives in the final snapshot
- [ ] Update ../stage_2_snapshot/spec-snapshot/source/structures/statement/* as you see fit.
- [ ] Update /docs/guides/StatementStructure.md to include the new type structure.

  `.trim());
}
