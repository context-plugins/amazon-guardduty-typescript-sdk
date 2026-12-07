import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remoteIpDetailsSchema, type RemoteIpDetails } from "./remote-ip-details.js";

export type KubernetesApiCallAction = {
  /** The Kubernetes API request URI. */
  requestUri?: string;
  /** The Kubernetes API request HTTP verb. */
  verb?: string;
  /** The resource component in the Kubernetes API call action. */
  resource?: string;
  /** The name of the sub-resource in the Kubernetes API call action. */
  subresource?: string;
  /** The name of the namespace where the Kubernetes API call action takes place. */
  namespace?: string;
  /** The name of the resource in the Kubernetes API call action. */
  resourceName?: string;
  /**
   * The IP of the Kubernetes API caller and the IPs of any proxies or load balancers between the
   * caller and the API endpoint.
   */
  sourceIps?: string[];
  /** The user agent of the caller of the Kubernetes API. */
  userAgent?: string;
  remoteIpDetails?: RemoteIpDetails;
  /** The resulting HTTP response code of the Kubernetes API call action. */
  statusCode?: number;
  /** Parameters related to the Kubernetes API call action. */
  parameters?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kubernetesApiCallActionSchema: Schema<KubernetesApiCallAction> =
  s.object<KubernetesApiCallAction>(
    {
      requestUri: s.optional(s.string()),
      verb: s.optional(s.string()),
      resource: s.optional(s.string()),
      subresource: s.optional(s.string()),
      namespace: s.optional(s.string()),
      resourceName: s.optional(s.string()),
      sourceIps: s.optional(s.array(s.string())),
      userAgent: s.optional(s.string()),
      remoteIpDetails: s.optional(s.lazy(() => remoteIpDetailsSchema)),
      statusCode: s.optional(s.int()),
      parameters: s.optional(s.string()),
      _keysMap: {
        requestUri: "RequestUri",
        verb: "Verb",
        resource: "Resource",
        subresource: "Subresource",
        namespace: "Namespace",
        resourceName: "ResourceName",
        sourceIps: "SourceIps",
        userAgent: "UserAgent",
        remoteIpDetails: "RemoteIpDetails",
        statusCode: "StatusCode",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
