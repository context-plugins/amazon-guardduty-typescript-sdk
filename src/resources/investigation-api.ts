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
import {
  createInvestigationResponseSchema,
  type CreateInvestigationResponse,
} from "../models/create-investigation-response.js";
import {
  detectorInvestigationListRequestSchema,
  type DetectorInvestigationListRequest,
} from "../models/detector-investigation-list-request.js";
import {
  detectorInvestigationRequestSchema,
  type DetectorInvestigationRequest,
} from "../models/detector-investigation-request.js";
import {
  getInvestigationResponseSchema,
  type GetInvestigationResponse,
} from "../models/get-investigation-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listInvestigationsResponseSchema,
  type ListInvestigationsResponse,
} from "../models/list-investigations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import type { Servers } from "../servers.js";

export class InvestigationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Investigation
   *
   * @remarks
   * This API is currently available as a preview. During the preview, you can initiate up to 10
   * investigations per account per day, with a total limit of 100 investigations per account. This
   * feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US
   * East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe
   * (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). Initiates a GuardDuty
   * investigation that automatically analyzes security findings, correlates related activity,
   * performs account-level analysis, and produces a structured investigation summary with
   * recommended next steps. Only the administrator account can create an investigation. Member
   * accounts don't have permission to create investigations from their accounts. To use this
   * operation, the AI_ANALYST feature must be enabled on your detector. This feature uses Amazon
   * Bedrock models that leverage Cross-Region Inference (CRIS), which automatically selects the
   * optimal Amazon Web Services Region within your geography to process the investigation analysis
   * and generate the investigation report. This maximizes available compute resources, model
   * availab
   *
   * @returns Success
   *
   * @throws {@link InvestigationApi.CreateInvestigationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInvestigation(
    request: InvestigationApi.CreateInvestigationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateInvestigationResponse, InvestigationApi.CreateInvestigationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/investigation"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorInvestigationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createInvestigationResponseSchema },
        errorFactory: InvestigationApi.CreateInvestigationError,
      },
      options,
    );
  }

  /**
   * Get Investigation
   *
   * @remarks
   * This API is currently available as a preview. This feature is available in the following Amazon
   * Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada
   * (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe
   * (Stockholm), and Asia Pacific (Tokyo). Retrieves the results and status of a specific GuardDuty
   * investigation. An administrator account can retrieve any investigation within the organization.
   * Member accounts can only retrieve investigations that belong to them.
   *
   * @returns Success
   *
   * @throws {@link InvestigationApi.GetInvestigationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInvestigation(
    request: InvestigationApi.GetInvestigationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetInvestigationResponse, InvestigationApi.GetInvestigationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/investigation/{InvestigationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "InvestigationId", value: request.investigationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInvestigationResponseSchema },
        errorFactory: InvestigationApi.GetInvestigationError,
      },
      options,
    );
  }

  /**
   * List Investigations
   *
   * @remarks
   * This API is currently available as a preview. This feature is available in the following Amazon
   * Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada
   * (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe
   * (Stockholm), and Asia Pacific (Tokyo). Returns a list of investigations associated with the
   * specified GuardDuty detector. An administrator account sees all investigations across the
   * organization. Member accounts see only the investigations that belong to them.
   *
   * @returns Success
   *
   * @throws {@link InvestigationApi.ListInvestigationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInvestigations(
    request: InvestigationApi.ListInvestigationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInvestigationsResponse, InvestigationApi.ListInvestigationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/investigation/list"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorInvestigationListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listInvestigationsResponseSchema },
        errorFactory: InvestigationApi.ListInvestigationsError,
      },
      options,
    );
  }
}

export namespace InvestigationApi {
  export type CreateInvestigationRequest = {
    /**
     * The unique ID of the GuardDuty detector for the account in which the investigation is
     * created. To find the detectorId in the current Region, see the Settings page in the GuardDuty
     * console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorInvestigationRequest;
  };

  export class CreateInvestigationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInvestigationError> = [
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

  export type GetInvestigationRequest = {
    /**
     * The unique ID of the GuardDuty detector associated with the investigation. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The unique identifier of the investigation to retrieve. */
    investigationId: string;
  };

  export class GetInvestigationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInvestigationError> = [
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

  export type ListInvestigationsRequest = {
    /**
     * The unique ID of the GuardDuty detector whose investigations you want to list. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    body?: DetectorInvestigationListRequest;
  };

  export class ListInvestigationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInvestigationsError> = [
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
}
