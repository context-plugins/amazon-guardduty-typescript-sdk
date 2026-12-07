import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsApiCallActionSchema, type AwsApiCallAction } from "./aws-api-call-action.js";
import { dnsRequestActionSchema, type DnsRequestAction } from "./dns-request-action.js";
import { kubernetesApiCallActionSchema, type KubernetesApiCallAction } from "./kubernetes-api-call-action.js";
import {
  kubernetesPermissionCheckedDetailsSchema,
  type KubernetesPermissionCheckedDetails,
} from "./kubernetes-permission-checked-details.js";
import {
  kubernetesRoleBindingDetailsSchema,
  type KubernetesRoleBindingDetails,
} from "./kubernetes-role-binding-details.js";
import { kubernetesRoleDetailsSchema, type KubernetesRoleDetails } from "./kubernetes-role-details.js";
import { networkConnectionActionSchema, type NetworkConnectionAction } from "./network-connection-action.js";
import { portProbeActionSchema, type PortProbeAction } from "./port-probe-action.js";
import { rdsLoginAttemptActionSchema, type RdsLoginAttemptAction } from "./rds-login-attempt-action.js";

export type Action = {
  /** The GuardDuty finding activity type. */
  actionType?: string;
  awsApiCallAction?: AwsApiCallAction;
  dnsRequestAction?: DnsRequestAction;
  networkConnectionAction?: NetworkConnectionAction;
  portProbeAction?: PortProbeAction;
  kubernetesApiCallAction?: KubernetesApiCallAction;
  kubernetesPermissionCheckedDetails?: KubernetesPermissionCheckedDetails;
  kubernetesRoleBindingDetails?: KubernetesRoleBindingDetails;
  kubernetesRoleDetails?: KubernetesRoleDetails;
  rdsLoginAttemptAction?: RdsLoginAttemptAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSchema: Schema<Action> = s.object<Action>(
  {
    actionType: s.optional(s.string()),
    awsApiCallAction: s.optional(s.lazy(() => awsApiCallActionSchema)),
    dnsRequestAction: s.optional(s.lazy(() => dnsRequestActionSchema)),
    networkConnectionAction: s.optional(s.lazy(() => networkConnectionActionSchema)),
    portProbeAction: s.optional(s.lazy(() => portProbeActionSchema)),
    kubernetesApiCallAction: s.optional(s.lazy(() => kubernetesApiCallActionSchema)),
    kubernetesPermissionCheckedDetails: s.optional(s.lazy(() => kubernetesPermissionCheckedDetailsSchema)),
    kubernetesRoleBindingDetails: s.optional(s.lazy(() => kubernetesRoleBindingDetailsSchema)),
    kubernetesRoleDetails: s.optional(s.lazy(() => kubernetesRoleDetailsSchema)),
    rdsLoginAttemptAction: s.optional(s.lazy(() => rdsLoginAttemptActionSchema)),
    _keysMap: {
      actionType: "ActionType",
      awsApiCallAction: "AwsApiCallAction",
      dnsRequestAction: "DnsRequestAction",
      networkConnectionAction: "NetworkConnectionAction",
      portProbeAction: "PortProbeAction",
      kubernetesApiCallAction: "KubernetesApiCallAction",
      kubernetesPermissionCheckedDetails: "KubernetesPermissionCheckedDetails",
      kubernetesRoleBindingDetails: "KubernetesRoleBindingDetails",
      kubernetesRoleDetails: "KubernetesRoleDetails",
      rdsLoginAttemptAction: "RdsLoginAttemptAction",
    },
  },
  { additionalProperties: s.json() },
);
