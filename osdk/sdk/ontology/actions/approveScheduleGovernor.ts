import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveScheduleGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApprovalStatus: {
      displayName: 'GovernorApprovalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduleWindowEnd: {
      displayName: 'ScheduleWindowEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleWindowStart: {
      displayName: 'ScheduleWindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetOutputUnits: {
      displayName: 'TargetOutputUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits a ProductionSchedule for governor approval; transitions governorApprovalStatus from pending to approved or rejected.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduleWindowEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleWindowStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetOutputUnits: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a ProductionSchedule for governor approval; transitions governorApprovalStatus from pending to approved or rejected.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveScheduleGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveScheduleGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a ProductionSchedule for governor approval; transitions governorApprovalStatus from pending to approved or rejected.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduleWindowEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduleWindowStart
 * @param {ActionParam.PrimitiveType<"integer">} targetOutputUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveScheduleGovernor extends ActionDefinition<approveScheduleGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveScheduleGovernor';
    description: 'Submits a ProductionSchedule for governor approval; transitions governorApprovalStatus from pending to approved or rejected.';
    displayName: 'Approve Schedule (Governor Gate)';
    modifiedEntities: {
      ProductionSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: approveScheduleGovernor.ParamsDefinition;
    rid: 'ri.action.approve-schedule-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-schedule-governor';

    signatures: approveScheduleGovernor.Signatures;
  };
  apiName: 'approveScheduleGovernor';
  type: 'action';
  unsanitizedApiName: 'approve-schedule-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveScheduleGovernor: approveScheduleGovernor = {
  apiName: 'approveScheduleGovernor',
  type: 'action',
  unsanitizedApiName: 'approve-schedule-governor',
  osdkMetadata: $osdkMetadata,
};
