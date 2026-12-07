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
  createMembersResponseSchema,
  type CreateMembersResponse,
} from "../models/create-members-response.js";
import {
  deleteMembersResponseSchema,
  type DeleteMembersResponse,
} from "../models/delete-members-response.js";
import {
  detectorMemberDeleteRequestSchema,
  type DetectorMemberDeleteRequest,
} from "../models/detector-member-delete-request.js";
import {
  detectorMemberDetectorGetRequestSchema,
  type DetectorMemberDetectorGetRequest,
} from "../models/detector-member-detector-get-request.js";
import {
  detectorMemberDetectorUpdateRequestSchema,
  type DetectorMemberDetectorUpdateRequest,
} from "../models/detector-member-detector-update-request.js";
import {
  detectorMemberDisassociateRequestSchema,
  type DetectorMemberDisassociateRequest,
} from "../models/detector-member-disassociate-request.js";
import {
  detectorMemberGetRequestSchema,
  type DetectorMemberGetRequest,
} from "../models/detector-member-get-request.js";
import {
  detectorMemberInviteRequestSchema,
  type DetectorMemberInviteRequest,
} from "../models/detector-member-invite-request.js";
import {
  detectorMemberRequestSchema,
  type DetectorMemberRequest,
} from "../models/detector-member-request.js";
import {
  detectorMemberStartRequestSchema,
  type DetectorMemberStartRequest,
} from "../models/detector-member-start-request.js";
import {
  detectorMemberStopRequestSchema,
  type DetectorMemberStopRequest,
} from "../models/detector-member-stop-request.js";
import {
  disassociateMembersResponseSchema,
  type DisassociateMembersResponse,
} from "../models/disassociate-members-response.js";
import {
  getMemberDetectorsResponseSchema,
  type GetMemberDetectorsResponse,
} from "../models/get-member-detectors-response.js";
import { getMembersResponseSchema, type GetMembersResponse } from "../models/get-members-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  inviteMembersResponseSchema,
  type InviteMembersResponse,
} from "../models/invite-members-response.js";
import { listMembersResponseSchema, type ListMembersResponse } from "../models/list-members-response.js";
import {
  startMonitoringMembersResponseSchema,
  type StartMonitoringMembersResponse,
} from "../models/start-monitoring-members-response.js";
import {
  stopMonitoringMembersResponseSchema,
  type StopMonitoringMembersResponse,
} from "../models/stop-monitoring-members-response.js";
import {
  updateMemberDetectorsResponseSchema,
  type UpdateMemberDetectorsResponse,
} from "../models/update-member-detectors-response.js";
import type { Servers } from "../servers.js";

export class MemberApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Members
   *
   * @remarks
   * Creates member accounts of the current Amazon Web Services account by specifying a list of
   * Amazon Web Services account IDs. This step is a prerequisite for managing the associated member
   * accounts either by invitation or through an organization. As a delegated administrator, using
   * CreateMembers will enable GuardDuty in the added member accounts, with the exception of the
   * organization delegated administrator account. A delegated administrator must enable GuardDuty
   * prior to being added as a member. When you use CreateMembers as an Organizations delegated
   * administrator, GuardDuty applies your organization's auto-enable settings to the member
   * accounts in this request, irrespective of the accounts being new or existing members. For more
   * information about the existing auto-enable settings for your organization, see
   * DescribeOrganizationConfiguration. If you disassociate a member account that was added by
   * invitation, the member account details obtained from this API, including the associated email
   * addresses, will be retained. This is done so that the delegated administrator can invoke the
   * InviteMembers API without the need to invoke the CreateMembers API again. To remove the details
   * associa
   *
   * @returns Success
   *
   * @throws {@link MemberApi.CreateMembers2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMembers2(
    request: MemberApi.CreateMembers2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateMembersResponse, MemberApi.CreateMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMembersResponseSchema },
        errorFactory: MemberApi.CreateMembers2Error,
      },
      options,
    );
  }

  /**
   * Delete Members
   *
   * @remarks
   * Deletes GuardDuty member accounts (to the current GuardDuty administrator account) specified by
   * the account IDs. With autoEnableOrganizationMembers configuration for your organization set to
   * ALL, you'll receive an error if you attempt to disable GuardDuty for a member account in your
   * organization.
   *
   * @returns Success
   *
   * @throws {@link MemberApi.DeleteMembers2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMembers2(
    request: MemberApi.DeleteMembers2Request,
    options?: RequestOptions,
  ): ApiPromise<DeleteMembersResponse, MemberApi.DeleteMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteMembersResponseSchema },
        errorFactory: MemberApi.DeleteMembers2Error,
      },
      options,
    );
  }

  /**
   * Disassociate Members
   *
   * @remarks
   * Disassociates GuardDuty member accounts (from the current administrator account) specified by
   * the account IDs. When you disassociate an invited member from a GuardDuty delegated
   * administrator, the member account details obtained from the CreateMembers API, including the
   * associated email addresses, are retained. This is done so that the delegated administrator can
   * invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove
   * the details associated with a member account, the delegated administrator must invoke the
   * DeleteMembers API. With autoEnableOrganizationMembers configuration for your organization set
   * to ALL, you'll receive an error if you attempt to disassociate a member account before removing
   * them from your organization. If you disassociate a member account that was added by invitation,
   * the member account details obtained from this API, including the associated email addresses,
   * will be retained. This is done so that the delegated administrator can invoke the InviteMembers
   * API without the need to invoke the CreateMembers API again. To remove the details associated
   * with a member account, the delegated administrator must invoke the DeleteMembers
   *
   * @returns Success
   *
   * @throws {@link MemberApi.DisassociateMembers2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateMembers2(
    request: MemberApi.DisassociateMembers2Request,
    options?: RequestOptions,
  ): ApiPromise<DisassociateMembersResponse, MemberApi.DisassociateMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disassociateMembersResponseSchema },
        errorFactory: MemberApi.DisassociateMembers2Error,
      },
      options,
    );
  }

  /**
   * Get Member Detectors
   *
   * @remarks
   * Describes which data sources are enabled for the member account's detector. There might be
   * regional differences because some data sources might not be available in all the Amazon Web
   * Services Regions where GuardDuty is presently supported. For more information, see Regions and
   * endpoints.
   *
   * @returns Success
   *
   * @throws {@link MemberApi.GetMemberDetectors2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMemberDetectors2(
    request: MemberApi.GetMemberDetectors2Request,
    options?: RequestOptions,
  ): ApiPromise<GetMemberDetectorsResponse, MemberApi.GetMemberDetectors2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/detector/get"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberDetectorGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMemberDetectorsResponseSchema },
        errorFactory: MemberApi.GetMemberDetectors2Error,
      },
      options,
    );
  }

  /**
   * Get Members
   *
   * @remarks
   * Retrieves GuardDuty member accounts (of the current GuardDuty administrator account) specified
   * by the account IDs.
   *
   * @returns Success
   *
   * @throws {@link MemberApi.GetMembers2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMembers2(
    request: MemberApi.GetMembers2Request,
    options?: RequestOptions,
  ): ApiPromise<GetMembersResponse, MemberApi.GetMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/get"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMembersResponseSchema },
        errorFactory: MemberApi.GetMembers2Error,
      },
      options,
    );
  }

  /**
   * Invite Members
   *
   * @remarks
   * Invites Amazon Web Services accounts to become members of an organization administered by the
   * Amazon Web Services account that invokes this API. If you are using Amazon Web Services
   * Organizations to manage your GuardDuty environment, this step is not needed. For more
   * information, see Managing accounts with organizations. To invite Amazon Web Services accounts,
   * the first step is to ensure that GuardDuty has been enabled in the potential member accounts.
   * You can now invoke this API to add accounts by invitation. The invited accounts can either
   * accept or decline the invitation from their GuardDuty accounts. Each invited Amazon Web
   * Services account can choose to accept the invitation from only one Amazon Web Services account.
   * For more information, see Managing GuardDuty accounts by invitation. After the invite has been
   * accepted and you choose to disassociate a member account (by using DisassociateMembers) from
   * your account, the details of the member account obtained by invoking CreateMembers, including
   * the associated email addresses, will be retained. This is done so that you can invoke
   * InviteMembers without the need to invoke CreateMembers again. To remove the details associated
   * with
   *
   * @returns Success
   *
   * @throws {@link MemberApi.InviteMembers2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  inviteMembers2(
    request: MemberApi.InviteMembers2Request,
    options?: RequestOptions,
  ): ApiPromise<InviteMembersResponse, MemberApi.InviteMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/invite"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberInviteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: inviteMembersResponseSchema },
        errorFactory: MemberApi.InviteMembers2Error,
      },
      options,
    );
  }

  /**
   * List Members
   *
   * @remarks
   * Lists details about all member accounts for the current GuardDuty administrator account.
   *
   * @returns Success
   *
   * @throws {@link MemberApi.ListMembers2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMembers2(
    request: MemberApi.ListMembers2Request,
    options?: RequestOptions,
  ): ApiPromise<ListMembersResponse, MemberApi.ListMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "onlyAssociated", value: request.onlyAssociated, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMembersResponseSchema },
        errorFactory: MemberApi.ListMembers2Error,
      },
      options,
    );
  }

  /**
   * Start Monitoring Members
   *
   * @remarks
   * Turns on GuardDuty monitoring of the specified member accounts. Use this operation to restart
   * monitoring of accounts that you stopped monitoring with the StopMonitoringMembers operation.
   *
   * @returns Success
   *
   * @throws {@link MemberApi.StartMonitoringMembers2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMonitoringMembers2(
    request: MemberApi.StartMonitoringMembers2Request,
    options?: RequestOptions,
  ): ApiPromise<StartMonitoringMembersResponse, MemberApi.StartMonitoringMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startMonitoringMembersResponseSchema },
        errorFactory: MemberApi.StartMonitoringMembers2Error,
      },
      options,
    );
  }

  /**
   * Stop Monitoring Members
   *
   * @remarks
   * Stops GuardDuty monitoring for the specified member accounts. Use the StartMonitoringMembers
   * operation to restart monitoring for those accounts. With autoEnableOrganizationMembers
   * configuration for your organization set to ALL, you'll receive an error if you attempt to stop
   * monitoring the member accounts in your organization.
   *
   * @returns Success
   *
   * @throws {@link MemberApi.StopMonitoringMembers2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopMonitoringMembers2(
    request: MemberApi.StopMonitoringMembers2Request,
    options?: RequestOptions,
  ): ApiPromise<StopMonitoringMembersResponse, MemberApi.StopMonitoringMembers2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberStopRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: stopMonitoringMembersResponseSchema },
        errorFactory: MemberApi.StopMonitoringMembers2Error,
      },
      options,
    );
  }

  /**
   * Update Member Detectors
   *
   * @remarks
   * Contains information on member accounts to be updated. Specifying both EKS Runtime Monitoring
   * (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an error. You
   * can add only one of these two features because Runtime Monitoring already includes the threat
   * detection for Amazon EKS resources. For more information, see Runtime Monitoring. There might
   * be regional differences because some data sources might not be available in all the Amazon Web
   * Services Regions where GuardDuty is presently supported. For more information, see Regions and
   * endpoints.
   *
   * @returns Success
   *
   * @throws {@link MemberApi.UpdateMemberDetectors2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMemberDetectors2(
    request: MemberApi.UpdateMemberDetectors2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateMemberDetectorsResponse, MemberApi.UpdateMemberDetectors2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/detector/update"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberDetectorUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateMemberDetectorsResponseSchema },
        errorFactory: MemberApi.UpdateMemberDetectors2Error,
      },
      options,
    );
  }
}

export namespace MemberApi {
  export type CreateMembers2Request = {
    /**
     * The unique ID of the detector of the GuardDuty account for which you want to associate member
     * accounts. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberRequest;
  };

  export class CreateMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMembers2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteMembers2Request = {
    /**
     * The unique ID of the detector of the GuardDuty account whose members you want to delete. To
     * find the detectorId in the current Region, see the Settings page in the GuardDuty console, or
     * run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberDeleteRequest;
  };

  export class DeleteMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMembers2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DisassociateMembers2Request = {
    /**
     * The unique ID of the detector of the GuardDuty account whose members you want to disassociate
     * from the administrator account.
     */
    detectorId: string;
    body?: DetectorMemberDisassociateRequest;
  };

  export class DisassociateMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMembers2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetMemberDetectors2Request = {
    /**
     * The detector ID for the administrator account. To find the detectorId in the current Region,
     * see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberDetectorGetRequest;
  };

  export class GetMemberDetectors2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMemberDetectors2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetMembers2Request = {
    /**
     * The unique ID of the detector of the GuardDuty account whose members you want to retrieve. To
     * find the detectorId in the current Region, see the Settings page in the GuardDuty console, or
     * run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberGetRequest;
  };

  export class GetMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMembers2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type InviteMembers2Request = {
    /**
     * The unique ID of the detector of the GuardDuty account with which you want to invite members.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberInviteRequest;
  };

  export class InviteMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InviteMembers2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListMembers2Request = {
    /**
     * The unique ID of the detector that is associated with the member. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items you want in the response.
     * The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
    /**
     * Specifies whether to only return associated members or to return all members (including
     * members who haven't been invited yet or have been disassociated). Member accounts must have
     * been previously associated with the GuardDuty administrator account using Create Members .
     */
    onlyAssociated?: string;
  };

  export class ListMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMembers2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type StartMonitoringMembers2Request = {
    /**
     * The unique ID of the detector of the GuardDuty administrator account associated with the
     * member accounts to monitor. To find the detectorId in the current Region, see the Settings
     * page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberStartRequest;
  };

  export class StartMonitoringMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMonitoringMembers2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type StopMonitoringMembers2Request = {
    /**
     * The unique ID of the detector associated with the GuardDuty administrator account that is
     * monitoring member accounts. To find the detectorId in the current Region, see the Settings
     * page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberStopRequest;
  };

  export class StopMonitoringMembers2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopMonitoringMembers2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateMemberDetectors2Request = {
    /**
     * The detector ID of the administrator account. To find the detectorId in the current Region,
     * see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberDetectorUpdateRequest;
  };

  export class UpdateMemberDetectors2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMemberDetectors2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
