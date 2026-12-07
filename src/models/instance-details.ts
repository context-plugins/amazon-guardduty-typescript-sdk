import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamInstanceProfileSchema, type IamInstanceProfile } from "./iam-instance-profile.js";
import { networkInterfaceSchema, type NetworkInterface } from "./network-interface.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";
import { tagSchema, type Tag } from "./tag.js";

export type InstanceDetails = {
  /** The Availability Zone of the EC2 instance. */
  availabilityZone?: string;
  iamInstanceProfile?: IamInstanceProfile;
  /** The image description of the EC2 instance. */
  imageDescription?: string;
  /** The image ID of the EC2 instance. */
  imageId?: string;
  /** The ID of the EC2 instance. */
  instanceId?: string;
  /** The state of the EC2 instance. */
  instanceState?: string;
  /** The type of the EC2 instance. */
  instanceType?: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Outpost. Only applicable to Amazon
   * Web Services Outposts instances.
   */
  outpostArn?: string;
  /** The launch time of the EC2 instance. */
  launchTime?: string;
  /** The elastic network interface information of the EC2 instance. */
  networkInterfaces?: NetworkInterface[];
  /** The platform of the EC2 instance. */
  platform?: string;
  /** The product code of the EC2 instance. */
  productCodes?: ProductCode[];
  /** The tags of the EC2 instance. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceDetailsSchema: Schema<InstanceDetails> = s.object<InstanceDetails>(
  {
    availabilityZone: s.optional(s.string()),
    iamInstanceProfile: s.optional(s.lazy(() => iamInstanceProfileSchema)),
    imageDescription: s.optional(s.string()),
    imageId: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    instanceState: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    launchTime: s.optional(s.string()),
    networkInterfaces: s.optional(s.array(s.lazy(() => networkInterfaceSchema))),
    platform: s.optional(s.string()),
    productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      iamInstanceProfile: "IamInstanceProfile",
      imageDescription: "ImageDescription",
      imageId: "ImageId",
      instanceId: "InstanceId",
      instanceState: "InstanceState",
      instanceType: "InstanceType",
      outpostArn: "OutpostArn",
      launchTime: "LaunchTime",
      networkInterfaces: "NetworkInterfaces",
      platform: "Platform",
      productCodes: "ProductCodes",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
