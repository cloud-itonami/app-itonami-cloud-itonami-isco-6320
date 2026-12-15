import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FarmHousehold } from './FarmHousehold.js';
import type { FeedingSchedule } from './FeedingSchedule.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LivestockHerd {
  export type PropertyKeys =
    | 'animalCount'
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'herdId'
    | 'herdNotes'
    | 'herdType'
    | 'householdId'
    | 'lastConditionCheck'
    | 'updatedAt'
    | 'validationDigest'
    | 'welfareFlag';

  export interface Links {
    readonly governorDecisionRecord: $SingleLinkAccessor<GovernorDecision>;
    readonly householdRecord: $SingleLinkAccessor<FarmHousehold>;
    readonly scheduleRecords: FeedingSchedule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnimalCount'
     */
    readonly animalCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HerdId'
     */
    readonly herdId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HerdNotes'
     */
    readonly herdNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HerdType'
     */
    readonly herdType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HouseholdId'
     */
    readonly householdId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastConditionCheck'
     */
    readonly lastConditionCheck: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WelfareFlag'
     */
    readonly welfareFlag: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LivestockHerd, LivestockHerd.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LivestockHerd.Props = keyof LivestockHerd.Props,
  > = $Osdk.Instance<LivestockHerd, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LivestockHerd.Props = keyof LivestockHerd.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LivestockHerd extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LivestockHerd';
  primaryKeyApiName: 'herdId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LivestockHerd.ObjectSet;
    props: LivestockHerd.Props;
    linksType: LivestockHerd.Links;
    strictProps: LivestockHerd.StrictProps;
    requiredProps: 'herdId';
    apiName: 'LivestockHerd';
    description: 'A group of livestock animals managed by a household for subsistence purposes.';
    displayName: 'Livestock Herd';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governorDecisionRecord: $ObjectMetadata.Link<GovernorDecision, false>;
      householdRecord: $ObjectMetadata.Link<FarmHousehold, false>;
      scheduleRecords: $ObjectMetadata.Link<FeedingSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'herdId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnimalCount'
       */
      animalCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HerdId'
       */
      herdId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HerdNotes'
       */
      herdNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HerdType'
       */
      herdType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HouseholdId'
       */
      householdId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastConditionCheck'
       */
      lastConditionCheck: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WelfareFlag'
       */
      welfareFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.LivestockHerd';
    status: 'ACTIVE';
    titleProperty: 'herdId';
    type: 'object';
    visibility: undefined;
  };
}

export const LivestockHerd = {
  type: 'object',
  apiName: 'LivestockHerd',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'herdId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LivestockHerd',
  },
} satisfies LivestockHerd & { internalDoNotUseMetadata: { rid: string } } as LivestockHerd;
