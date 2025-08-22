import React from 'react';
import Input from './Input';
import Select from './Select';
import TextArea from './TextArea';
import CollapsibleSection from './CollapsibleSection';
import { GENDERS, LEADERSHIP_LEVELS, TEAMS, DEPARTMENTS, ORGANISATION_TYPES, MODUS_APPLICATION_ROLE_HIERARCHY, END_CLIENT_ROLES } from '../../constants';

interface AdditionalUserDetailsProps {
    formData: any;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
    showCompany?: boolean;
    showClientHierarchicalRole?: boolean;
    modusRolesOptions?: string[];
}

const AdditionalUserDetails: React.FC<AdditionalUserDetailsProps> = ({ 
    formData, 
    handleChange, 
    showCompany = true, 
    showClientHierarchicalRole = true,
    modusRolesOptions = MODUS_APPLICATION_ROLE_HIERARCHY 
}) => {
    return (
        <div className="space-y-6">
            <CollapsibleSection title="Personal Information">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Input id="middleName" label="Middle Name" type="text" value={formData.middleName} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    <Select id="gender" label="Gender" options={GENDERS} value={formData.gender} onChange={handleChange} />
                    <Input id="dateOfBirth" label="Date of Birth" type="date" value={formData.dateOfBirth} onChange={handleChange} />
                    <Input id="yearOfBirth" label="Year of Birth" type="number" placeholder="YYYY" value={formData.yearOfBirth} onChange={handleChange} />
                    <Input id="age" label="Age" type="number" value={formData.age} onChange={handleChange} />
                </div>
            </CollapsibleSection>

            <CollapsibleSection title="Contact Details">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input id="contactNumber" label="Contact Number" type="tel" value={formData.contactNumber} onChange={handleChange} />
                    <Input id="emergencyContact" label="Emergency Contact" type="tel" value={formData.emergencyContact} onChange={handleChange} />
                </div>
                <div className="mt-6">
                    <TextArea id="address" label="Address" value={formData.address} onChange={handleChange} />
                </div>
            </CollapsibleSection>

            <CollapsibleSection title="Professional Information">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {showCompany && <Input id="company" label="Company" type="text" value={formData.company} onChange={handleChange} />}
                    <Select id="leadershipLevel" label="Leadership Level" options={LEADERSHIP_LEVELS} value={formData.leadershipLevel} onChange={handleChange} />
                    <Select id="team" label="Team" options={TEAMS} value={formData.team} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                    <Select id="department" label="Department" options={DEPARTMENTS} value={formData.department} onChange={handleChange} />
                    {showClientHierarchicalRole && <Select id="clientHierarchicalRole" label="Client Hierarchical Role" options={END_CLIENT_ROLES} value={formData.clientHierarchicalRole} onChange={handleChange} />}
                    <Select id="organisationType" label="Organisation Type" options={ORGANISATION_TYPES} value={formData.organisationType} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                    <Select id="modusApplicationRoleHierarchy" label="Modus Application Role Hierarchy" options={modusRolesOptions} value={formData.modusApplicationRoleHierarchy} onChange={handleChange} />
                    <Input id="tenure" label="Tenure" type="text" value={formData.tenure} onChange={handleChange} />
                    <Input id="ctc" label="Cost to Company (CTC)" type="number" value={formData.ctc} onChange={handleChange} />
                </div>
            </CollapsibleSection>
        </div>
    );
};

export default AdditionalUserDetails;