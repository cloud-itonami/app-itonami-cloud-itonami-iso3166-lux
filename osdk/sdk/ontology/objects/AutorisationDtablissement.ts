import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EstablishmentEntity } from './EstablishmentEntity.js';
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

export namespace AutorisationDtablissement {
  export type PropertyKeys =
    | 'authorizationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'financialCapacityMet'
    | 'governanceStatus'
    | 'insuranceCoverageMet'
    | 'issuedDate'
    | 'permanentManagementMet'
    | 'qualificationMet'
    | 'realLinkMet'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly establishment: $SingleLinkAccessor<EstablishmentEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorizationId'
     */
    readonly authorizationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FinancialCapacityMet'
     */
    readonly financialCapacityMet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InsuranceCoverageMet'
     */
    readonly insuranceCoverageMet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedDate'
     */
    readonly issuedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermanentManagementMet'
     */
    readonly permanentManagementMet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualificationMet'
     */
    readonly qualificationMet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RealLinkMet'
     */
    readonly realLinkMet: $PropType['boolean'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AutorisationDtablissement, AutorisationDtablissement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AutorisationDtablissement.Props = keyof AutorisationDtablissement.Props,
  > = $Osdk.Instance<AutorisationDtablissement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AutorisationDtablissement.Props = keyof AutorisationDtablissement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AutorisationDtablissement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AutorisationDtablissement';
  primaryKeyApiName: 'authorizationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AutorisationDtablissement.ObjectSet;
    props: AutorisationDtablissement.Props;
    linksType: AutorisationDtablissement.Links;
    strictProps: AutorisationDtablissement.StrictProps;
    requiredProps: 'authorizationId';
    apiName: 'AutorisationDtablissement';
    description: 'A business license authorization record tracking the five cumulative conditions under Loi modifiée du 2 septembre 2011 Arts. 3-5.';
    displayName: "Autorisation d'Établissement";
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
      establishment: $ObjectMetadata.Link<EstablishmentEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'authorizationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorizationId'
       */
      authorizationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FinancialCapacityMet'
       */
      financialCapacityMet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InsuranceCoverageMet'
       */
      insuranceCoverageMet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedDate'
       */
      issuedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermanentManagementMet'
       */
      permanentManagementMet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualificationMet'
       */
      qualificationMet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RealLinkMet'
       */
      realLinkMet: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    };
    rid: 'ri.AutorisationDtablissement';
    status: 'ACTIVE';
    titleProperty: 'authorizationId';
    type: 'object';
    visibility: undefined;
  };
}

export const AutorisationDtablissement = {
  type: 'object',
  apiName: 'AutorisationDtablissement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'authorizationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AutorisationDtablissement',
  },
} satisfies AutorisationDtablissement & { internalDoNotUseMetadata: { rid: string } } as AutorisationDtablissement;
