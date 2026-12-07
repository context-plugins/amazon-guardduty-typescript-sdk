import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Represents the status of the EKS cluster coverage. */
export const CoverageStatus = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type CoverageStatus = (typeof CoverageStatus)[keyof typeof CoverageStatus] | (string & {});

export const coverageStatusSchema: EnumSchema<CoverageStatus> = s.enumOf<CoverageStatus>(CoverageStatus);
