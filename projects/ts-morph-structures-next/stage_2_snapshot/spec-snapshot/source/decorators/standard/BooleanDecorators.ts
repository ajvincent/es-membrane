import MultiMixinBuilder from "mixin-decorators";
import type {
  Structures
} from "ts-morph";

import {
  AsyncableNodeStructureMixin,
  type AsyncableNodeStructureFields,
  COPY_FIELDS,
  ExportableNodeStructureMixin,
  type ExportableNodeStructureFields,
  StandardStructureBase,
} from "#stage_two/snapshot/source/internal-exports.js";

it("We can mix and match boolean decorators", () => {
  const FooBase = MultiMixinBuilder<[
    AsyncableNodeStructureFields,
    ExportableNodeStructureFields,
  ], typeof StandardStructureBase>(
    [
      AsyncableNodeStructureMixin,
      ExportableNodeStructureMixin,
    ],
    StandardStructureBase
  );

  class Foo extends FooBase {
    static copy(source: Foo): Foo {
      const target = new Foo;

      Foo[COPY_FIELDS](source as Foo & Structures, target as Foo & Structures);
      return target;
    }

    static [COPY_FIELDS](source: Foo & Structures, target: Foo & Structures): void {
      super[COPY_FIELDS](source, target);
    }
  }

  const AsyncNode = new Foo;
  AsyncNode.isAsync = true;
  AsyncNode.isDefaultExport = true;

  const TestClone = Foo.copy(AsyncNode);
  expect(TestClone.isAsync).toBeTrue();
  expect(TestClone.isDefaultExport).toBeTrue();
  expect(TestClone.isExported).toBeFalse();
});
