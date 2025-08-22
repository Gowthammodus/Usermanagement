
import React from 'react';
import Card from '../components/Card';
import { UserCategory, AdminRole } from '../types';
import { useAuth } from '../context/AuthContext';

const UserIcon: React.FC = () => (
    <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);
const PartnerIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.197-5.977M9 1C5.686 1 3 3.686 3 7s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6z" /></svg>
);
const BuildingIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1m-1-4h1" /></svg>
);
const BriefcaseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
);

const getVisibleCategories = (role: AdminRole) => {
    const allCategories = {
      [UserCategory.MODUS]: {
        title: UserCategory.MODUS,
        description: 'View and manage internal and external users for Modus.',
        linkTo: '/modus',
        icon: <BuildingIcon />,
      },
      [UserCategory.CONSULTANCY]: {
        title: UserCategory.CONSULTANCY,
        description: 'View and manage users from consultancy firms.',
        linkTo: '/consultancy',
        icon: <BriefcaseIcon />,
      },
      [UserCategory.SI_PARTNER]: {
        title: UserCategory.SI_PARTNER,
        description: 'View and manage users from system integration partner companies.',
        linkTo: '/si-partner',
        icon: <PartnerIcon />,
      },
      [UserCategory.END_CLIENT]: {
        title: UserCategory.END_CLIENT,
        description: 'View and manage users who are part of the client organization.',
        linkTo: '/end-client',
        icon: <UserIcon />,
      },
    };

    switch(role) {
        case AdminRole.MODUS_ADMIN:
            return [allCategories[UserCategory.MODUS], allCategories[UserCategory.CONSULTANCY], allCategories[UserCategory.SI_PARTNER], allCategories[UserCategory.END_CLIENT]];
        case AdminRole.CONSULTANCY_ADMIN:
            return [allCategories[UserCategory.CONSULTANCY], allCategories[UserCategory.SI_PARTNER], allCategories[UserCategory.END_CLIENT]];
        case AdminRole.SI_PARTNER_ADMIN:
            return [allCategories[UserCategory.SI_PARTNER], allCategories[UserCategory.END_CLIENT]];
        case AdminRole.END_CLIENT_ADMIN:
            return [allCategories[UserCategory.END_CLIENT]];
        default:
            return [];
    }
};


const HomePage: React.FC = () => {
  const { user } = useAuth();
  const visibleCategories = user ? getVisibleCategories(user.role) : [];

  return (
    <div>
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-brand-text-primary tracking-tight sm:text-5xl">User Management Portal</h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-brand-text-secondary">
          Welcome, {user?.role}. Select a category to manage users.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {visibleCategories.map((category) => (
          <Card
            key={category.title}
            title={category.title}
            description={category.description}
            linkTo={category.linkTo}
            icon={category.icon}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
