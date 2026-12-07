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
  customDetectionRuleRuleAssociationRequestSchema,
  type CustomDetectionRuleRuleAssociationRequest,
} from "../models/custom-detection-rule-rule-association-request.js";
import {
  getCustomDetectionRuleAssociationResponseSchema,
  type GetCustomDetectionRuleAssociationResponse,
} from "../models/get-custom-detection-rule-association-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class Association {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Custom Detection Rule Association
   *
   * @remarks
   * Disables a custom detection rule by deleting its association. This operation is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Association.DeleteCustomDetectionRuleAssociationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCustomDetectionRuleAssociation(
    request: Association.DeleteCustomDetectionRuleAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Association.DeleteCustomDetectionRuleAssociationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/custom-detection-rule/rule/{RuleId}/association/{AssociationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "RuleId", value: request.ruleId, schema: s.string() },
          { name: "AssociationId", value: request.associationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Association.DeleteCustomDetectionRuleAssociationError,
      },
      options,
    );
  }

  /**
   * Get Custom Detection Rule Association
   *
   * @remarks
   * Returns details for a custom detection rule association.
   *
   * @returns Success
   *
   * @throws {@link Association.GetCustomDetectionRuleAssociationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCustomDetectionRuleAssociation(
    request: Association.GetCustomDetectionRuleAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetCustomDetectionRuleAssociationResponse,
    Association.GetCustomDetectionRuleAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/custom-detection-rule/rule/{RuleId}/association/{AssociationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "RuleId", value: request.ruleId, schema: s.string() },
          { name: "AssociationId", value: request.associationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCustomDetectionRuleAssociationResponseSchema },
        errorFactory: Association.GetCustomDetectionRuleAssociationError,
      },
      options,
    );
  }

  /**
   * Update Custom Detection Rule Association
   *
   * @remarks
   * Updates the mode of an existing custom detection rule association.
   *
   * @returns Success
   *
   * @throws {@link Association.UpdateCustomDetectionRuleAssociationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCustomDetectionRuleAssociation(
    request: Association.UpdateCustomDetectionRuleAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Association.UpdateCustomDetectionRuleAssociationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/custom-detection-rule/rule/{RuleId}/association/{AssociationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "RuleId", value: request.ruleId, schema: s.string() },
          { name: "AssociationId", value: request.associationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => customDetectionRuleRuleAssociationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Association.UpdateCustomDetectionRuleAssociationError,
      },
      options,
    );
  }
}

export namespace Association {
  export type DeleteCustomDetectionRuleAssociationRequest = {
    /** The unique identifier for the custom detection rule. */
    ruleId: string;
    /** The unique identifier for the association to delete. */
    associationId: string;
  };

  export class DeleteCustomDetectionRuleAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomDetectionRuleAssociationError> = [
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

  export type GetCustomDetectionRuleAssociationRequest = {
    /** The unique identifier for the custom detection rule. */
    ruleId: string;
    /** The unique identifier for the association. */
    associationId: string;
  };

  export class GetCustomDetectionRuleAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomDetectionRuleAssociationError> = [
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

  export type UpdateCustomDetectionRuleAssociationRequest = {
    /** The unique identifier for the custom detection rule. */
    ruleId: string;
    /** The unique identifier for the association to update. */
    associationId: string;
    body?: CustomDetectionRuleRuleAssociationRequest;
  };

  export class UpdateCustomDetectionRuleAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCustomDetectionRuleAssociationError> = [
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
