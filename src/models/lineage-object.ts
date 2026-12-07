import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LineageObject = {
  /** The time when the process started. This is in UTC format. */
  startTime?: Date;
  /** The process ID of the child process. */
  namespacePid?: number;
  /** The user ID of the user that executed the process. */
  userId?: number;
  /** The name of the process. */
  name?: string;
  /** The ID of the process. */
  pid?: number;
  /** The unique ID assigned to the process by GuardDuty. */
  uuid?: string;
  /** The absolute path of the process executable file. */
  executablePath?: string;
  /** The effective user ID that was used to execute the process. */
  euid?: number;
  /**
   * The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.
   */
  parentUuid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineageObjectSchema: Schema<LineageObject> = s.object<LineageObject>(
  {
    startTime: s.optional(s.dateTime()),
    namespacePid: s.optional(s.int()),
    userId: s.optional(s.int()),
    name: s.optional(s.string()),
    pid: s.optional(s.int()),
    uuid: s.optional(s.string()),
    executablePath: s.optional(s.string()),
    euid: s.optional(s.int()),
    parentUuid: s.optional(s.string()),
    _keysMap: {
      startTime: "StartTime",
      namespacePid: "NamespacePid",
      userId: "UserId",
      name: "Name",
      pid: "Pid",
      uuid: "Uuid",
      executablePath: "ExecutablePath",
      euid: "Euid",
      parentUuid: "ParentUuid",
    },
  },
  { additionalProperties: s.json() },
);
