import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectionRuleEc2RequirementsSchema,
  type DetectionRuleEc2Requirements,
} from "./detection-rule-ec2-requirements.js";
import {
  detectionRuleEcsFargateRequirementsSchema,
  type DetectionRuleEcsFargateRequirements,
} from "./detection-rule-ecs-fargate-requirements.js";
import {
  detectionRuleEksRequirementsSchema,
  type DetectionRuleEksRequirements,
} from "./detection-rule-eks-requirements.js";

export type DetectionRuleRuntimePlatforms = {
  eks?: DetectionRuleEksRequirements;
  ec2?: DetectionRuleEc2Requirements;
  ecsFargate?: DetectionRuleEcsFargateRequirements;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectionRuleRuntimePlatformsSchema: Schema<DetectionRuleRuntimePlatforms> =
  s.object<DetectionRuleRuntimePlatforms>(
    {
      eks: s.optional(s.lazy(() => detectionRuleEksRequirementsSchema)),
      ec2: s.optional(s.lazy(() => detectionRuleEc2RequirementsSchema)),
      ecsFargate: s.optional(s.lazy(() => detectionRuleEcsFargateRequirementsSchema)),
      _keysMap: {
        eks: "Eks",
        ec2: "Ec2",
        ecsFargate: "EcsFargate",
      },
    },
    { additionalProperties: s.json() },
  );
