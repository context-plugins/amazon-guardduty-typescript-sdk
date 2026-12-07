import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type RdsLimitlessDbDetails = {
  /** The name associated with the Limitless DB shard group. */
  dbShardGroupIdentifier?: string;
  /** The resource identifier of the DB shard group within the Limitless Database. */
  dbShardGroupResourceId?: string;
  /** The Amazon Resource Name (ARN) that identifies the DB shard group. */
  dbShardGroupArn?: string;
  /** The database engine of the database instance involved in the finding. */
  engine?: string;
  /** The version of the database engine. */
  engineVersion?: string;
  /** The name of the database cluster that is a part of the Limitless Database. */
  dbClusterIdentifier?: string;
  /** Information about the tag key-value pair. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsLimitlessDbDetailsSchema: Schema<RdsLimitlessDbDetails> = s.object<RdsLimitlessDbDetails>(
  {
    dbShardGroupIdentifier: s.optional(s.string()),
    dbShardGroupResourceId: s.optional(s.string()),
    dbShardGroupArn: s.optional(s.string()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    dbClusterIdentifier: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      dbShardGroupIdentifier: "DbShardGroupIdentifier",
      dbShardGroupResourceId: "DbShardGroupResourceId",
      dbShardGroupArn: "DbShardGroupArn",
      engine: "Engine",
      engineVersion: "EngineVersion",
      dbClusterIdentifier: "DbClusterIdentifier",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
