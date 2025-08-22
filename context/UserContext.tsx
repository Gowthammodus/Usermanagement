import React, { createContext, useState, ReactNode } from 'react';
import { EndClient, SIPartner, Modus, Consultancy, EndClientUserType, EndClientRole, SIPartnerUserType, ModusUserType, ConsultancyUserType, ConsultancyRole } from '../types';

// Sample Data
const sampleEndClientUsers: EndClient[] = [
  {
    id: 'ec-1',
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe@client.com',
    userType: EndClientUserType.ADMIN,
    applicationRole: EndClientRole.TRANSFORMATION_DIRECTOR,
    company: 'Global Corp',
    team: 'Executive Leadership',
  },
  {
    id: 'ec-2',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@client.com',
    userType: EndClientUserType.USER,
    applicationRole: EndClientRole.PROGRAMME_MANAGER,
    company: 'Global Corp',
    team: 'Project Delivery Team',
  },
  {
    id: 'ec-3',
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice.j@client.com',
    userType: EndClientUserType.USER,
    applicationRole: EndClientRole.END_USER,
    company: 'Global Corp',
    department: 'Operations',
  },
];

const sampleSIPartnerUsers: SIPartner[] = [
    {
        id: 'sip-1',
        firstName: 'Bob',
        lastName: 'Williams',
        email: 'bob.w@innovate.com',
        companyName: 'Innovate Solutions',
        userType: SIPartnerUserType.ADMIN,
        company: 'Innovate Solutions',
    },
    {
        id: 'sip-2',
        firstName: 'Charlie',
        lastName: 'Brown',
        email: 'charlie.b@techsystems.com',
        companyName: 'Tech Systems Inc.',
        userType: SIPartnerUserType.USER,
        company: 'Tech Systems Inc.',
    }
];

const sampleModusUsers: Modus[] = [
    {
        id: 'mod-1',
        firstName: 'Emily',
        lastName: 'Davis',
        email: 'emily.davis@modus.com',
        userType: ModusUserType.ADMIN,
        company: 'Modus',
    },
    {
        id: 'mod-2',
        firstName: 'Frank',
        lastName: 'Miller',
        email: 'frank.miller@modus.com',
        userType: ModusUserType.INTERNAL,
        company: 'Modus',
    }
];

const sampleConsultancyUsers: Consultancy[] = [
    {
        id: 'con-1',
        firstName: 'Grace',
        lastName: 'Wilson',
        email: 'grace.w@strategy.com',
        consultancyName: 'Strategic Consulting',
        userType: ConsultancyUserType.ADMIN,
        role: ConsultancyRole.CONSULTANCY_ADMIN,
    },
    {
        id: 'con-2',
        firstName: 'Henry',
        lastName: 'Taylor',
        email: 'henry.t@experts.com',
        consultancyName: 'Expert Advisors',
        userType: ConsultancyUserType.USER,
        role: ConsultancyRole.MODUS_ROLES,
    }
];


type UserData<T> = Omit<T, 'id'>;

interface UserContextType {
  endClientUsers: EndClient[];
  siPartnerUsers: SIPartner[];
  modusUsers: Modus[];
  consultancyUsers: Consultancy[];
  addEndClientUser: (user: UserData<EndClient>) => void;
  addSIPartnerUser: (user: UserData<SIPartner>) => void;
  addModusUser: (user: UserData<Modus>) => void;
  addConsultancyUser: (user: UserData<Consultancy>) => void;
}

export const UserContext = createContext<UserContextType>({
  endClientUsers: [],
  siPartnerUsers: [],
  modusUsers: [],
  consultancyUsers: [],
  addEndClientUser: () => {},
  addSIPartnerUser: () => {},
  addModusUser: () => {},
  addConsultancyUser: () => {},
});

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [endClientUsers, setEndClientUsers] = useState<EndClient[]>(sampleEndClientUsers);
  const [siPartnerUsers, setSIPartnerUsers] = useState<SIPartner[]>(sampleSIPartnerUsers);
  const [modusUsers, setModusUsers] = useState<Modus[]>(sampleModusUsers);
  const [consultancyUsers, setConsultancyUsers] = useState<Consultancy[]>(sampleConsultancyUsers);

  const addEndClientUser = (user: UserData<EndClient>) => {
    const newUser = { ...user, id: new Date().toISOString() };
    setEndClientUsers(prev => [...prev, newUser]);
  };

  const addSIPartnerUser = (user: UserData<SIPartner>) => {
    const newUser = { ...user, id: new Date().toISOString() };
    setSIPartnerUsers(prev => [...prev, newUser]);
  };

  const addModusUser = (user: UserData<Modus>) => {
    const newUser = { ...user, id: new Date().toISOString() };
    setModusUsers(prev => [...prev, newUser]);
  };

  const addConsultancyUser = (user: UserData<Consultancy>) => {
    const newUser = { ...user, id: new Date().toISOString() };
    setConsultancyUsers(prev => [...prev, newUser]);
  };

  return (
    <UserContext.Provider
      value={{
        endClientUsers,
        siPartnerUsers,
        modusUsers,
        consultancyUsers,
        addEndClientUser,
        addSIPartnerUser,
        addModusUser,
        addConsultancyUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
