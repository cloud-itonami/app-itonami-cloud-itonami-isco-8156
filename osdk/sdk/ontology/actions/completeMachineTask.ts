import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeMachineTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completionTimestamp: {
      displayName: 'CompletionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    machineId: {
      displayName: 'MachineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskDescription: {
      displayName: 'TaskDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a MachineTaskRecord as completed, recording the completion timestamp and triggering downstream schedule recalculation.
   */
  export interface Params {
    readonly completionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly machineId: ActionParam.PrimitiveType<'string'>;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a MachineTaskRecord as completed, recording the completion timestamp and triggering downstream schedule recalculation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeMachineTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeMachineTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a MachineTaskRecord as completed, recording the completion timestamp and triggering downstream schedule recalculation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} machineId
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeMachineTask extends ActionDefinition<completeMachineTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeMachineTask';
    description: 'Marks a MachineTaskRecord as completed, recording the completion timestamp and triggering downstream schedule recalculation.';
    displayName: 'Complete Machine Task';
    modifiedEntities: {
      MachineTaskRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeMachineTask.ParamsDefinition;
    rid: 'ri.action.complete-machine-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-machine-task';

    signatures: completeMachineTask.Signatures;
  };
  apiName: 'completeMachineTask';
  type: 'action';
  unsanitizedApiName: 'complete-machine-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeMachineTask: completeMachineTask = {
  apiName: 'completeMachineTask',
  type: 'action',
  unsanitizedApiName: 'complete-machine-task',
  osdkMetadata: $osdkMetadata,
};
