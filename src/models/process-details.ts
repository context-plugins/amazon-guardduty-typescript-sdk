import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineageObjectSchema, type LineageObject } from "./lineage-object.js";

export type ProcessDetails = {
  /** The name of the process. */
  name?: string;
  /** The absolute path of the process executable file. */
  executablePath?: string;
  /** The SHA256 hash of the process executable. */
  executableSha256?: string;
  /** The ID of the child process. */
  namespacePid?: number;
  /** The present working directory of the process. */
  pwd?: string;
  /** The ID of the process. */
  pid?: number;
  /** The time when the process started. This is in UTC format. */
  startTime?: Date;
  /** The unique ID assigned to the process by GuardDuty. */
  uuid?: string;
  /**
   * The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.
   */
  parentUuid?: string;
  /** The user that executed the process. */
  user?: string;
  /** The unique ID of the user that executed the process. */
  userId?: number;
  /** The effective user ID of the user that executed the process. */
  euid?: number;
  /** Information about the process's lineage. */
  lineage?: LineageObject[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processDetailsSchema: Schema<ProcessDetails> = s.object<ProcessDetails>(
  {
    name: s.optional(s.string()),
    executablePath: s.optional(s.string()),
    executableSha256: s.optional(s.string()),
    namespacePid: s.optional(s.int()),
    pwd: s.optional(s.string()),
    pid: s.optional(s.int()),
    startTime: s.optional(s.dateTime()),
    uuid: s.optional(s.string()),
    parentUuid: s.optional(s.string()),
    user: s.optional(s.string()),
    userId: s.optional(s.int()),
    euid: s.optional(s.int()),
    lineage: s.optional(s.array(s.lazy(() => lineageObjectSchema))),
    _keysMap: {
      name: "Name",
      executablePath: "ExecutablePath",
      executableSha256: "ExecutableSha256",
      namespacePid: "NamespacePid",
      pwd: "Pwd",
      pid: "Pid",
      startTime: "StartTime",
      uuid: "Uuid",
      parentUuid: "ParentUuid",
      user: "User",
      userId: "UserId",
      euid: "Euid",
      lineage: "Lineage",
    },
  },
  { additionalProperties: s.json() },
);
