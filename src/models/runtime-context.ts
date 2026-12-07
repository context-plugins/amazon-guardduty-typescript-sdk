import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processDetailsSchema, type ProcessDetails } from "./process-details.js";

export type RuntimeContext = {
  modifyingProcess?: ProcessDetails;
  /**
   * The timestamp at which the process modified the current process. The timestamp is in UTC date
   * string format.
   */
  modifiedAt?: Date;
  /** The path to the script that was executed. */
  scriptPath?: string;
  /** The path to the new library that was loaded. */
  libraryPath?: string;
  /** The value of the LD_PRELOAD environment variable. */
  ldPreloadValue?: string;
  /** The path to the docket socket that was accessed. */
  socketPath?: string;
  /** The path to the leveraged runc implementation. */
  runcBinaryPath?: string;
  /** The path in the container that modified the release agent file. */
  releaseAgentPath?: string;
  /** The path on the host that is mounted by the container. */
  mountSource?: string;
  /** The path in the container that is mapped to the host directory. */
  mountTarget?: string;
  /** Represents the type of mounted fileSystem. */
  fileSystemType?: string;
  /**
   * Represents options that control the behavior of a runtime operation or action. For example, a
   * filesystem mount operation may contain a read-only flag.
   */
  flags?: string[];
  /** The name of the module loaded into the kernel. */
  moduleName?: string;
  /** The path to the module loaded into the kernel. */
  moduleFilePath?: string;
  /** The SHA256 hash of the module. */
  moduleSha256?: string;
  /** The path to the modified shell history file. */
  shellHistoryFilePath?: string;
  targetProcess?: ProcessDetails;
  /**
   * Represents the communication protocol associated with the address. For example, the address
   * family AF_INET is used for IP version of 4 protocol.
   */
  addressFamily?: string;
  /**
   * Specifies a particular protocol within the address family. Usually there is a single protocol
   * in address families. For example, the address family AF_INET only has the IP protocol.
   */
  ianaProtocolNumber?: number;
  /** Specifies the Region of a process's address space such as stack and heap. */
  memoryRegions?: string[];
  /** Name of the potentially suspicious tool. */
  toolName?: string;
  /**
   * Category that the tool belongs to. Some of the examples are Backdoor Tool, Pentest Tool,
   * Network Scanner, and Network Sniffer.
   */
  toolCategory?: string;
  /** Name of the security service that has been potentially disabled. */
  serviceName?: string;
  /** Example of the command line involved in the suspicious activity. */
  commandLineExample?: string;
  /** The suspicious file path for which the threat intelligence details were found. */
  threatFilePath?: string;
  /**
   * Represents the type of file operation that triggered the finding, such as Write, Delete,
   * Rename, Link, or Symlink.
   */
  fileOperation?: string;
  /**
   * The path of the sensitive file that was modified. Modification includes write, delete, rename,
   * link, or symlink operations. This field is indexed for filtering.
   */
  filePath?: string;
  /**
   * All file paths modified by the same process that triggered the finding, up to a maximum of 25
   * paths.
   */
  relatedFilePaths?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeContextSchema: Schema<RuntimeContext> = s.object<RuntimeContext>(
  {
    modifyingProcess: s.optional(s.lazy(() => processDetailsSchema)),
    modifiedAt: s.optional(s.dateTime()),
    scriptPath: s.optional(s.string()),
    libraryPath: s.optional(s.string()),
    ldPreloadValue: s.optional(s.string()),
    socketPath: s.optional(s.string()),
    runcBinaryPath: s.optional(s.string()),
    releaseAgentPath: s.optional(s.string()),
    mountSource: s.optional(s.string()),
    mountTarget: s.optional(s.string()),
    fileSystemType: s.optional(s.string()),
    flags: s.optional(s.array(s.string())),
    moduleName: s.optional(s.string()),
    moduleFilePath: s.optional(s.string()),
    moduleSha256: s.optional(s.string()),
    shellHistoryFilePath: s.optional(s.string()),
    targetProcess: s.optional(s.lazy(() => processDetailsSchema)),
    addressFamily: s.optional(s.string()),
    ianaProtocolNumber: s.optional(s.int()),
    memoryRegions: s.optional(s.array(s.string())),
    toolName: s.optional(s.string()),
    toolCategory: s.optional(s.string()),
    serviceName: s.optional(s.string()),
    commandLineExample: s.optional(s.string()),
    threatFilePath: s.optional(s.string()),
    fileOperation: s.optional(s.string()),
    filePath: s.optional(s.string()),
    relatedFilePaths: s.optional(s.array(s.string())),
    _keysMap: {
      modifyingProcess: "ModifyingProcess",
      modifiedAt: "ModifiedAt",
      scriptPath: "ScriptPath",
      libraryPath: "LibraryPath",
      ldPreloadValue: "LdPreloadValue",
      socketPath: "SocketPath",
      runcBinaryPath: "RuncBinaryPath",
      releaseAgentPath: "ReleaseAgentPath",
      mountSource: "MountSource",
      mountTarget: "MountTarget",
      fileSystemType: "FileSystemType",
      flags: "Flags",
      moduleName: "ModuleName",
      moduleFilePath: "ModuleFilePath",
      moduleSha256: "ModuleSha256",
      shellHistoryFilePath: "ShellHistoryFilePath",
      targetProcess: "TargetProcess",
      addressFamily: "AddressFamily",
      ianaProtocolNumber: "IanaProtocolNumber",
      memoryRegions: "MemoryRegions",
      toolName: "ToolName",
      toolCategory: "ToolCategory",
      serviceName: "ServiceName",
      commandLineExample: "CommandLineExample",
      threatFilePath: "ThreatFilePath",
      fileOperation: "FileOperation",
      filePath: "FilePath",
      relatedFilePaths: "RelatedFilePaths",
    },
  },
  { additionalProperties: s.json() },
);
