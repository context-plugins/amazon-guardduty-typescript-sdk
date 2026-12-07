import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createCustomDetectionRuleAssociationResponseSchema,
  type CreateCustomDetectionRuleAssociationResponse,
} from "../models/create-custom-detection-rule-association-response.js";
import {
  customDetectionRuleAssociationRequestSchema,
  type CustomDetectionRuleAssociationRequest,
} from "../models/custom-detection-rule-association-request.js";
import {
  customDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfigurationSchema,
  type CustomDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfiguration,
} from "../models/custom-detection-rule-org-configuration-request-update-custom-detection-rule-org-configuration.js";
import {
  customDetectionRuleOrgConfigurationRequestSchema,
  type CustomDetectionRuleOrgConfigurationRequest,
} from "../models/custom-detection-rule-org-configuration-request.js";
import {
  customDetectionRuleRuleRequestSchema,
  type CustomDetectionRuleRuleRequest,
} from "../models/custom-detection-rule-rule-request.js";
import {
  getCustomDetectionRuleOrgConfigurationResponseSchema,
  type GetCustomDetectionRuleOrgConfigurationResponse,
} from "../models/get-custom-detection-rule-org-configuration-response.js";
import {
  getCustomDetectionRuleResponseSchema,
  type GetCustomDetectionRuleResponse,
} from "../models/get-custom-detection-rule-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listCustomDetectionRuleAssociationsResponseSchema,
  type ListCustomDetectionRuleAssociationsResponse,
} from "../models/list-custom-detection-rule-associations-response.js";
import {
  listCustomDetectionRuleOrgConfigurationsResponseSchema,
  type ListCustomDetectionRuleOrgConfigurationsResponse,
} from "../models/list-custom-detection-rule-org-configurations-response.js";
import {
  listCustomDetectionRulesResponseSchema,
  type ListCustomDetectionRulesResponse,
} from "../models/list-custom-detection-rules-response.js";
import { modeVariantAqzxplSchema, type ModeVariantAqzxpl } from "../models/mode-variant-aqzxpl.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  statusListCustomDetectionRuleOrgConfigurationsSchema,
  type StatusListCustomDetectionRuleOrgConfigurations,
} from "../models/status-list-custom-detection-rule-org-configurations.js";
import type { Servers } from "../servers.js";

export class CustomDetectionRule {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Custom Detection Rule Association
   *
   * @remarks
   * Enables a custom detection rule for your account by creating an association. You specify the
   * rule and the mode in which it operates.
   *
   * @returns Success
   *
   * @throws {@link CustomDetectionRule.CreateCustomDetectionRuleAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCustomDetectionRuleAssociation(
    request: CustomDetectionRule.CreateCustomDetectionRuleAssociationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateCustomDetectionRuleAssociationResponse,
    CustomDetectionRule.CreateCustomDetectionRuleAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/custom-detection-rule/association"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customDetectionRuleAssociationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCustomDetectionRuleAssociationResponseSchema },
        errorFactory: CustomDetectionRule.CreateCustomDetectionRuleAssociationError,
      },
      options,
    );
  }

  /**
   * Create Custom Detection Rule Org Configuration
   *
   * @remarks
   * Creates an organization-level configuration that enables a custom detection rule across your
   * organization. This operation is available only to the delegated administrator account.
   *
   * @returns Success
   *
   * @throws {@link CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCustomDetectionRuleOrgConfiguration(
    request: CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/custom-detection-rule/org-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customDetectionRuleOrgConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Custom Detection Rule Org Configuration
   *
   * @remarks
   * Deletes the organization-level configuration for a custom detection rule. This operation is
   * available only to the delegated administrator account.
   *
   * @returns Success
   *
   * @throws {@link CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCustomDetectionRuleOrgConfiguration(
    request: CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/custom-detection-rule/org-configuration/{RuleId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "RuleId", value: request.ruleId, schema: s.string() }],
        query: [{ name: "mode", value: request.mode, schema: modeVariantAqzxplSchema }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Custom Detection Rule
   *
   * @remarks
   * Returns details for a custom detection rule in GuardDuty, including its detection logic.
   *
   * @returns Success
   *
   * @throws {@link CustomDetectionRule.GetCustomDetectionRuleError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCustomDetectionRule(
    request: CustomDetectionRule.GetCustomDetectionRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCustomDetectionRuleResponse, CustomDetectionRule.GetCustomDetectionRuleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/custom-detection-rule/rule/{RuleId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "RuleId", value: request.ruleId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCustomDetectionRuleResponseSchema },
        errorFactory: CustomDetectionRule.GetCustomDetectionRuleError,
      },
      options,
    );
  }

  /**
   * Get Custom Detection Rule Org Configuration
   *
   * @remarks
   * Returns the organization-level configuration for a custom detection rule.
   *
   * @returns Success
   *
   * @throws {@link CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCustomDetectionRuleOrgConfiguration(
    request: CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetCustomDetectionRuleOrgConfigurationResponse,
    CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/custom-detection-rule/org-configuration/{RuleId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "RuleId", value: request.ruleId, schema: s.string() }],
        query: [{ name: "mode", value: request.mode, schema: modeVariantAqzxplSchema }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCustomDetectionRuleOrgConfigurationResponseSchema },
        errorFactory: CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationError,
      },
      options,
    );
  }

  /**
   * List Custom Detection Rule Associations
   *
   * @remarks
   * Returns all custom detection rule associations for your account. You can filter by rule ID and
   * mode.
   *
   * @returns Success
   *
   * @throws {@link CustomDetectionRule.ListCustomDetectionRuleAssociationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCustomDetectionRuleAssociations(
    request: CustomDetectionRule.ListCustomDetectionRuleAssociationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListCustomDetectionRuleAssociationsResponse,
    CustomDetectionRule.ListCustomDetectionRuleAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/custom-detection-rule/association"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "ruleId", value: request.ruleId, schema: s.optional(s.string()) },
          { name: "mode", value: request.mode, schema: s.optional(s.lazy(() => modeVariantAqzxplSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCustomDetectionRuleAssociationsResponseSchema },
        errorFactory: CustomDetectionRule.ListCustomDetectionRuleAssociationsError,
      },
      options,
    );
  }

  /**
   * List Custom Detection Rule Org Configurations
   *
   * @remarks
   * Returns all organization-level configurations for custom detection rules. You can filter the
   * results by status.
   *
   * @returns Success
   *
   * @throws {@link CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCustomDetectionRuleOrgConfigurations(
    request: CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListCustomDetectionRuleOrgConfigurationsResponse,
    CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/custom-detection-rule/org-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListCustomDetectionRuleOrgConfigurationsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCustomDetectionRuleOrgConfigurationsResponseSchema },
        errorFactory: CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Custom Detection Rules
   *
   * @remarks
   * Returns all available custom detection rules in GuardDuty. You can filter the results by data
   * source, severity, tactic, technique, and service.
   *
   * @returns Success
   *
   * @throws {@link CustomDetectionRule.ListCustomDetectionRulesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCustomDetectionRules(
    request: CustomDetectionRule.ListCustomDetectionRulesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCustomDetectionRulesResponse, CustomDetectionRule.ListCustomDetectionRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/custom-detection-rule/rule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customDetectionRuleRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCustomDetectionRulesResponseSchema },
        errorFactory: CustomDetectionRule.ListCustomDetectionRulesError,
      },
      options,
    );
  }

  /**
   * Update Custom Detection Rule Org Configuration
   *
   * @remarks
   * Updates the organization-level configuration for a custom detection rule, including the mode
   * and include/exclude account lists.
   *
   * @returns Success
   *
   * @throws {@link CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCustomDetectionRuleOrgConfiguration(
    request: CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/custom-detection-rule/org-configuration/{RuleId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "RuleId", value: request.ruleId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() =>
              customDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfigurationSchema,
            ),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationError,
      },
      options,
    );
  }
}

export namespace CustomDetectionRule {
  export type CreateCustomDetectionRuleAssociationRequest = {
    body?: CustomDetectionRuleAssociationRequest;
  };

  export class CreateCustomDetectionRuleAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomDetectionRuleAssociationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type CreateCustomDetectionRuleOrgConfigurationRequest = {
    body?: CustomDetectionRuleOrgConfigurationRequest;
  };

  export class CreateCustomDetectionRuleOrgConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomDetectionRuleOrgConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DeleteCustomDetectionRuleOrgConfigurationRequest = {
    /** The unique identifier for the custom detection rule. */
    ruleId: string;
    /**
     * The execution mode of the organization configuration to delete. Valid values: LIVE | DRY_RUN.
     */
    mode: ModeVariantAqzxpl;
  };

  export class DeleteCustomDetectionRuleOrgConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomDetectionRuleOrgConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetCustomDetectionRuleRequest = {
    /** The unique identifier for the custom detection rule. */
    ruleId: string;
  };

  export class GetCustomDetectionRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomDetectionRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetCustomDetectionRuleOrgConfigurationRequest = {
    /** The unique identifier for the custom detection rule. */
    ruleId: string;
    /**
     * The execution mode of the organization configuration to retrieve. Valid values: LIVE |
     * DRY_RUN.
     */
    mode: ModeVariantAqzxpl;
  };

  export class GetCustomDetectionRuleOrgConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomDetectionRuleOrgConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListCustomDetectionRuleAssociationsRequest = {
    /**
     * The maximum number of results to return in a single page. Minimum value of 1, maximum value
     * of 100.
     */
    maxResults?: number;
    /**
     * A pagination token from a previous response. Use this token to retrieve the next page of
     * results.
     */
    nextToken?: string;
    /** The unique identifier for the custom detection rule to filter associations by. */
    ruleId?: string;
    /** The rule execution mode to filter associations by. */
    mode?: ModeVariantAqzxpl;
  };

  export class ListCustomDetectionRuleAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomDetectionRuleAssociationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListCustomDetectionRuleOrgConfigurationsRequest = {
    /**
     * The maximum number of results to return in a single page. Minimum value of 1, maximum value
     * of 100.
     */
    maxResults?: number;
    /**
     * A pagination token from a previous response. Use this token to retrieve the next page of
     * results.
     */
    nextToken?: string;
    /** The configuration status to filter by. */
    status?: StatusListCustomDetectionRuleOrgConfigurations;
  };

  export class ListCustomDetectionRuleOrgConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomDetectionRuleOrgConfigurationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListCustomDetectionRulesRequest = {
    body?: CustomDetectionRuleRuleRequest;
  };

  export class ListCustomDetectionRulesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomDetectionRulesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateCustomDetectionRuleOrgConfigurationRequest = {
    /** The unique identifier for the custom detection rule. */
    ruleId: string;
    body?: CustomDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfiguration;
  };

  export class UpdateCustomDetectionRuleOrgConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCustomDetectionRuleOrgConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }
}
