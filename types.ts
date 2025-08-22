
export enum UserCategory {
  END_CLIENT = 'End Client',
  SI_PARTNER = 'SI Partner',
  MODUS = 'Modus',
  CONSULTANCY = 'Consultancy',
}

export enum AdminRole {
  MODUS_ADMIN = 'Modus Admin',
  CONSULTANCY_ADMIN = 'Consultancy Admin',
  SI_PARTNER_ADMIN = 'SI Partner Admin',
  END_CLIENT_ADMIN = 'End Client Admin',
}

export interface AuthUser {
  role: AdminRole;
}

export enum EndClientUserType {
  ADMIN = 'End Client Admin',
  USER = 'End Client User',
}

export enum EndClientRole {
  TRANSFORMATION_DIRECTOR = 'Transformation Director',
  TRANSFORMATION_STAKEHOLDER = 'Transformation Stakeholder',
  PROGRAMME_MANAGER = 'Programme Manager',
  CHANGE_MANAGEMENT = 'Change Management',
  TRAINING_MANAGER = 'Training Manager',
  END_USER = 'End User',
  PROJECT_MANAGER = 'Project Manager',
}

export enum SIPartnerUserType {
  ADMIN = 'SI Admin',
  USER = 'SI User',
}

export enum ModusUserType {
  ADMIN = 'Modus Admin',
  INTERNAL = 'Modus Internal',
  EXTERNAL = 'Modus External User',
}

export enum ConsultancyUserType {
    ADMIN = 'Consultancy Admin',
    USER = 'Consultancy User',
    EXTERNAL = 'Consultancy External User'
}

export enum ConsultancyRole {
    CONSULTANCY_ADMIN = 'Consultancy Admin',
    MODUS_ROLES = 'Modus Roles'
}

export interface BaseUser {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    middleName?: string;
    gender?: string;
    dateOfBirth?: string;
    yearOfBirth?: string;
    age?: string;
    contactNumber?: string;
    emergencyContact?: string;
    address?: string;
    company?: string;
    leadershipLevel?: string;
    team?: string;
    department?: string;
    clientHierarchicalRole?: string;
    organisationType?: string;
    modusApplicationRoleHierarchy?: string;
    tenure?: string;
    ctc?: string;
}

export interface EndClient extends BaseUser {
    userType: EndClientUserType | '';
    applicationRole: EndClientRole | '';
}

export interface SIPartner extends BaseUser {
    companyName: string;
    userType: SIPartnerUserType | '';
}

export interface Modus extends BaseUser {
    userType: ModusUserType | '';
}

export interface Consultancy extends BaseUser {
    consultancyName: string;
    userType: ConsultancyUserType | '';
    role: ConsultancyRole | '';
    associatedSIPartner?: string;
    associatedEndClient?: string;
}
