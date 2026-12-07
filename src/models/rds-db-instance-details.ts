import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type RdsDbInstanceDetails = {
  /** The identifier associated to the database instance that was involved in the finding. */
  dbInstanceIdentifier?: string;
  /** The database engine of the database instance involved in the finding. */
  engine?: string;
  /** The version of the database engine that was involved in the finding. */
  engineVersion?: string;
  /**
   * The identifier of the database cluster that contains the database instance ID involved in the
   * finding.
   */
  dbClusterIdentifier?: string;
  /**
   * The Amazon Resource Name (ARN) that identifies the database instance involved in the finding.
   */
  dbInstanceArn?: string;
  /**
   * The unique ID of the database resource involved in the activity that prompted GuardDuty to
   * generate the finding.
   */
  dbiResourceId?: string;
  /** Information about the tag key-value pairs. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDbInstanceDetailsSchema: Schema<RdsDbInstanceDetails> = s.object<RdsDbInstanceDetails>(
  {
    dbInstanceIdentifier: s.optional(s.string()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    dbClusterIdentifier: s.optional(s.string()),
    dbInstanceArn: s.optional(s.string()),
    dbiResourceId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      dbInstanceIdentifier: "DbInstanceIdentifier",
      engine: "Engine",
      engineVersion: "EngineVersion",
      dbClusterIdentifier: "DbClusterIdentifier",
      dbInstanceArn: "DbInstanceArn",
      dbiResourceId: "DbiResourceId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
