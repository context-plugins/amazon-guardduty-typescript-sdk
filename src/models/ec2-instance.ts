import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamInstanceProfileSchema, type IamInstanceProfile } from "./iam-instance-profile.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";

export type Ec2Instance = {
  /**
   * The availability zone of the Amazon EC2 instance. For more information, see Availability zones
   * in the Amazon EC2 User Guide.
   */
  availabilityZone?: string;
  /** The image description of the Amazon EC2 instance. */
  imageDescription?: string;
  /**
   * The state of the Amazon EC2 instance. For more information, see Amazon EC2 instance state
   * changes in the Amazon EC2 User Guide.
   */
  instanceState?: string;
  iamInstanceProfile?: IamInstanceProfile;
  /** Type of the Amazon EC2 instance. */
  instanceType?: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Outpost. This shows applicable Amazon
   * Web Services Outposts instances.
   */
  outpostArn?: string;
  /** The platform of the Amazon EC2 instance. */
  platform?: string;
  /** The product code of the Amazon EC2 instance. */
  productCodes?: ProductCode[];
  /** The ID of the network interface. */
  ec2NetworkInterfaceUids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceSchema: Schema<Ec2Instance> = s.object<Ec2Instance>(
  {
    availabilityZone: s.optional(s.string()),
    imageDescription: s.optional(s.string()),
    instanceState: s.optional(s.string()),
    iamInstanceProfile: s.optional(s.lazy(() => iamInstanceProfileSchema)),
    instanceType: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    platform: s.optional(s.string()),
    productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
    ec2NetworkInterfaceUids: s.optional(s.array(s.string())),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      imageDescription: "ImageDescription",
      instanceState: "InstanceState",
      iamInstanceProfile: "IamInstanceProfile",
      instanceType: "InstanceType",
      outpostArn: "OutpostArn",
      platform: "Platform",
      productCodes: "ProductCodes",
      ec2NetworkInterfaceUids: "Ec2NetworkInterfaceUids",
    },
  },
  { additionalProperties: s.json() },
);
