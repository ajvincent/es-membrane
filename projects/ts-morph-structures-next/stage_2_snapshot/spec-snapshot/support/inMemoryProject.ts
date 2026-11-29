import {
  ModuleKind,
  ModuleResolutionKind,
  Project,
  ProjectOptions,
  ScriptTarget,
} from "ts-morph";

const TSC_CONFIG: ProjectOptions = {
    "compilerOptions": {
      "lib": ["es2024"],
      "module": ModuleKind.ESNext,
      "target": ScriptTarget.ESNext,
      "moduleResolution": ModuleResolutionKind.NodeNext,
    },
    skipAddingFilesFromTsConfig: true,
    useInMemoryFileSystem: true,
  };

const InMemoryProject = new Project(TSC_CONFIG);
export { InMemoryProject };
