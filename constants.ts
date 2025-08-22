import { EndClientRole, EndClientUserType, SIPartnerUserType, ModusUserType, ConsultancyUserType, ConsultancyRole } from './types';

export const END_CLIENT_USER_TYPES = Object.values(EndClientUserType);
export const END_CLIENT_ROLES = Object.values(EndClientRole);
export const SI_PARTNER_USER_TYPES = Object.values(SIPartnerUserType);
export const MODUS_USER_TYPES = Object.values(ModusUserType);
export const CONSULTANCY_USER_TYPES = Object.values(ConsultancyUserType);
export const CONSULTANCY_ROLES = Object.values(ConsultancyRole);

export const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'];
export const LEADERSHIP_LEVELS = ['Executive', 'Manager', 'Team Lead', 'Individual Contributor'];
export const TEAMS = ['Project Delivery Team', 'Sales', 'Marketing', 'Engineering', 'Human Resources'];
export const DEPARTMENTS = ['Project Management', 'Technology', 'Operations', 'Finance'];
export const ORGANISATION_TYPES = ['End Client', 'SI Partner', 'Modus', 'Consultancy'];
export const MODUS_APPLICATION_ROLE_HIERARCHY = ['End Client User', 'SI Partner User', 'Modus User'];

export const MODUS_PAGE_APPLICATION_ROLE_HIERARCHY = [
  'Modus Admin',
  'Modus Internal User',
  'Modus External User',
  'Consultancy Admin',
  'Consultancy Internal User',
  'Consultancy External User',
  'SI Partner Admin',
  'SI Partner Internal User',
  'SI Partner External User',
  'End Client Admin',
  'End Client Internal User',
  'End Client External User',
];

export const CONSULTANCY_PAGE_APPLICATION_ROLE_HIERARCHY = [
  'Consultancy Admin',
  'Consultancy Internal User',
  'Consultancy External User',
  'SI Partner Admin',
  'SI Partner Internal User',
  'SI Partner External User',
  'End Client Admin',
  'End Client Internal User',
  'End Client External User',
];

export const SI_PARTNER_PAGE_APPLICATION_ROLE_HIERARCHY = [
  'SI Partner Admin',
  'SI Partner Internal User',
  'SI Partner External User',
  'End Client Admin',
  'End Client Internal User',
  'End Client External User',
];

export const END_CLIENT_PAGE_APPLICATION_ROLE_HIERARCHY = [
  'End Client Admin',
  'End Client Internal User',
  'End Client External User',
];