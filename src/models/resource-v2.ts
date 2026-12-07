import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDataSchema, type ResourceData } from "./resource-data.js";
import { resourceTypeResourceV2Schema, type ResourceTypeResourceV2 } from "./resource-type-resource-v2.js";
import { tagSchema, type Tag } from "./tag.js";

export type ResourceV2 = {
  /** The unique identifier of the resource. */
  uid: string;
  /** The name of the resource. */
  name?: string;
  /** The Amazon Web Services account ID to which the resource belongs. */
  accountId?: string;
  /** The type of the Amazon Web Services resource. */
  resourceType: ResourceTypeResourceV2;
  /** The Amazon Web Services Region where the resource belongs. */
  region?: string;
  /** The Amazon Web Services service of the resource. */
  service?: string;
  /** The cloud partition within the Amazon Web Services Region to which the resource belongs. */
  cloudPartition?: string;
  /** Contains information about the tags associated with the resource. */
  tags?: Tag[];
  data?: ResourceData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceV2Schema: Schema<ResourceV2> = s.object<ResourceV2>(
  {
    uid: s.string(),
    name: s.optional(s.string()),
    accountId: s.optional(s.string()),
    resourceType: resourceTypeResourceV2Schema,
    region: s.optional(s.string()),
    service: s.optional(s.string()),
    cloudPartition: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    data: s.optional(s.lazy(() => resourceDataSchema)),
    _keysMap: {
      uid: "Uid",
      name: "Name",
      accountId: "AccountId",
      resourceType: "ResourceType",
      region: "Region",
      service: "Service",
      cloudPartition: "CloudPartition",
      tags: "Tags",
      data: "Data",
    },
  },
  { additionalProperties: s.json() },
);
