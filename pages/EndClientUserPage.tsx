
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../components/form/Input';
import Select from '../components/form/Select';
import Button from '../components/form/Button';
import { END_CLIENT_ROLES, END_CLIENT_USER_TYPES, END_CLIENT_PAGE_APPLICATION_ROLE_HIERARCHY } from '../constants';
import { UserCategory, EndClient } from '../types';
import AdditionalUserDetails from '../components/form/AdditionalUserDetails';
import { UserContext } from '../context/UserContext';

type FormData = Omit<EndClient, 'id'> & { password: string, confirmPassword: string };

const EndClientUserPage: React.FC = () => {
    const navigate = useNavigate();
    const { addEndClientUser } = useContext(UserContext);

    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        userType: '',
        applicationRole: '',
        middleName: '',
        gender: '',
        dateOfBirth: '',
        yearOfBirth: '',
        age: '',
        contactNumber: '',
        emergencyContact: '',
        address: '',
        company: '',
        leadershipLevel: '',
        team: '',
        department: '',
        clientHierarchicalRole: '',
        organisationType: '',
        modusApplicationRoleHierarchy: '',
        tenure: '',
        ctc: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prevState => ({ ...prevState, [id]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        const { password, confirmPassword, ...userData } = formData;
        addEndClientUser(userData);
        alert('End Client user created successfully!');
        navigate('/end-client');
    };

  return (
    <div className="max-w-4xl mx-auto bg-brand-surface p-8 rounded-lg shadow-lg">
      <Link to="/end-client" className="inline-flex items-center text-sm font-medium text-brand-secondary hover:text-brand-primary mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Back to User List
      </Link>
      <h2 className="text-2xl font-bold text-brand-text-primary mb-2">Create {UserCategory.END_CLIENT} User</h2>
      <p className="text-brand-text-secondary mb-6">Fill in the details below to create a new end client user.</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input id="firstName" label="First Name" type="text" required value={formData.firstName} onChange={handleChange} />
            <Input id="lastName" label="Last Name" type="text" required value={formData.lastName} onChange={handleChange} />
        </div>
        <Input id="email" label="Email Address" type="email" required value={formData.email} onChange={handleChange} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input id="password" label="Password" type="password" required value={formData.password} onChange={handleChange} />
            <Input id="confirmPassword" label="Confirm Password" type="password" required value={formData.confirmPassword} onChange={handleChange} />
        </div>
        <hr />
        <Select id="userType" label="User Type" options={END_CLIENT_USER_TYPES} required value={formData.userType} onChange={handleChange} />
        <Select id="applicationRole" label="Application Role" options={END_CLIENT_ROLES} required value={formData.applicationRole} onChange={handleChange} />
        
        <AdditionalUserDetails 
            formData={formData} 
            handleChange={handleChange} 
            showClientHierarchicalRole={false}
            modusRolesOptions={END_CLIENT_PAGE_APPLICATION_ROLE_HIERARCHY} 
        />

        <Button type="submit">Create User</Button>
      </form>
    </div>
  );
};

export default EndClientUserPage;