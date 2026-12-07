import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  detectorFindingsArchiveRequestSchema,
  type DetectorFindingsArchiveRequest,
} from "../models/detector-findings-archive-request.js";
import {
  detectorFindingsCreateRequestSchema,
  type DetectorFindingsCreateRequest,
} from "../models/detector-findings-create-request.js";
import {
  detectorFindingsFeedbackRequestSchema,
  type DetectorFindingsFeedbackRequest,
} from "../models/detector-findings-feedback-request.js";
import {
  detectorFindingsGetRequestSchema,
  type DetectorFindingsGetRequest,
} from "../models/detector-findings-get-request.js";
import {
  detectorFindingsRequestSchema,
  type DetectorFindingsRequest,
} from "../models/detector-findings-request.js";
import {
  detectorFindingsStatisticsRequestSchema,
  type DetectorFindingsStatisticsRequest,
} from "../models/detector-findings-statistics-request.js";
import {
  detectorFindingsUnarchiveRequestSchema,
  type DetectorFindingsUnarchiveRequest,
} from "../models/detector-findings-unarchive-request.js";
import { getFindingsResponseSchema, type GetFindingsResponse } from "../models/get-findings-response.js";
import {
  getFindingsStatisticsResponseSchema,
  type GetFindingsStatisticsResponse,
} from "../models/get-findings-statistics-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listFindingsResponseSchema, type ListFindingsResponse } from "../models/list-findings-response.js";
import type { Servers } from "../servers.js";

export class Findings {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Archive Findings
   *
   * @remarks
   * Archives GuardDuty findings that are specified by the list of finding IDs. Only the
   * administrator account can archive findings. Member accounts don't have permission to archive
   * findings from their accounts.
   *
   * @returns Success
   *
   * @throws {@link Findings.ArchiveFindings2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  archiveFindings2(
    request: Findings.ArchiveFindings2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Findings.ArchiveFindings2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/archive"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsArchiveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Findings.ArchiveFindings2Error,
      },
      options,
    );
  }

  /**
   * Create Sample Findings
   *
   * @remarks
   * Generates sample findings of types specified by the list of finding types. If 'NULL' is
   * specified for findingTypes, the API generates sample findings of all supported finding types.
   *
   * @returns Success
   *
   * @throws {@link Findings.CreateSampleFindings2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSampleFindings2(
    request: Findings.CreateSampleFindings2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Findings.CreateSampleFindings2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/create"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Findings.CreateSampleFindings2Error,
      },
      options,
    );
  }

  /**
   * Get Findings
   *
   * @remarks
   * Describes Amazon GuardDuty findings specified by finding IDs.
   *
   * @returns Success
   *
   * @throws {@link Findings.GetFindings2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindings2(
    request: Findings.GetFindings2Request,
    options?: RequestOptions,
  ): ApiPromise<GetFindingsResponse, Findings.GetFindings2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/get"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getFindingsResponseSchema },
        errorFactory: Findings.GetFindings2Error,
      },
      options,
    );
  }

  /**
   * Get Findings Statistics
   *
   * @remarks
   * Lists GuardDuty findings statistics for the specified detector ID. You must provide either
   * findingStatisticTypes or groupBy parameter, and not both. You can use the maxResults and
   * orderBy parameters only when using groupBy. There might be regional differences because some
   * flags might not be available in all the Regions where GuardDuty is currently supported. For
   * more information, see Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Findings.GetFindingsStatistics2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindingsStatistics2(
    request: Findings.GetFindingsStatistics2Request,
    options?: RequestOptions,
  ): ApiPromise<GetFindingsStatisticsResponse, Findings.GetFindingsStatistics2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsStatisticsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getFindingsStatisticsResponseSchema },
        errorFactory: Findings.GetFindingsStatistics2Error,
      },
      options,
    );
  }

  /**
   * List Findings
   *
   * @remarks
   * Lists GuardDuty findings for the specified detector ID. There might be regional differences
   * because some flags might not be available in all the Regions where GuardDuty is currently
   * supported. For more information, see Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Findings.ListFindings2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFindings2(
    request: Findings.ListFindings2Request,
    options?: RequestOptions,
  ): ApiPromise<ListFindingsResponse, Findings.ListFindings2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listFindingsResponseSchema },
        errorFactory: Findings.ListFindings2Error,
      },
      options,
    );
  }

  /**
   * Unarchive Findings
   *
   * @remarks
   * Unarchives GuardDuty findings specified by the findingIds.
   *
   * @returns Success
   *
   * @throws {@link Findings.UnarchiveFindings2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  unarchiveFindings2(
    request: Findings.UnarchiveFindings2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Findings.UnarchiveFindings2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/unarchive"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsUnarchiveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Findings.UnarchiveFindings2Error,
      },
      options,
    );
  }

  /**
   * Update Findings Feedback
   *
   * @remarks
   * Marks the specified GuardDuty findings as useful or not useful.
   *
   * @returns Success
   *
   * @throws {@link Findings.UpdateFindingsFeedback2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFindingsFeedback2(
    request: Findings.UpdateFindingsFeedback2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Findings.UpdateFindingsFeedback2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/feedback"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsFeedbackRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Findings.UpdateFindingsFeedback2Error,
      },
      options,
    );
  }
}

export namespace Findings {
  export type ArchiveFindings2Request = {
    /**
     * The ID of the detector that specifies the GuardDuty service whose findings you want to
     * archive. To find the detectorId in the current Region, see the Settings page in the GuardDuty
     * console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsArchiveRequest;
  };

  export class ArchiveFindings2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArchiveFindings2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type CreateSampleFindings2Request = {
    /**
     * The ID of the detector for which you need to create sample findings. To find the detectorId
     * in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsCreateRequest;
  };

  export class CreateSampleFindings2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSampleFindings2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetFindings2Request = {
    /**
     * The ID of the detector that specifies the GuardDuty service whose findings you want to
     * retrieve. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsGetRequest;
  };

  export class GetFindings2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindings2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetFindingsStatistics2Request = {
    /**
     * The ID of the detector whose findings statistics you want to retrieve. To find the detectorId
     * in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsStatisticsRequest;
  };

  export class GetFindingsStatistics2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindingsStatistics2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListFindings2Request = {
    /**
     * The ID of the detector that specifies the GuardDuty service whose findings you want to list.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsRequest;
  };

  export class ListFindings2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFindings2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UnarchiveFindings2Request = {
    /**
     * The ID of the detector associated with the findings to unarchive. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    body?: DetectorFindingsUnarchiveRequest;
  };

  export class UnarchiveFindings2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnarchiveFindings2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateFindingsFeedback2Request = {
    /**
     * The ID of the detector that is associated with the findings for which you want to update the
     * feedback. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsFeedbackRequest;
  };

  export class UpdateFindingsFeedback2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFindingsFeedback2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
