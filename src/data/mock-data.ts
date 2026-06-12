import type { MemberProfile } from '../types';

/** Pre-fill source for Step 2. In a real app this comes from the member's
 *  authenticated session; here it is mock data the user can edit. */
export const MOCK_MEMBER: MemberProfile = {
  memberName: 'Nguyen Van An',
  policyNumber: 'POL-48217',
  memberId: 'MBR-100245',
  dateOfBirth: '1989-03-14',
  dependents: [
    { id: 'DEP-01', name: 'Tran Thi Mai', dateOfBirth: '1991-07-22', relationship: 'Spouse' },
    { id: 'DEP-02', name: 'Nguyen Minh Khoi', dateOfBirth: '2015-11-03', relationship: 'Child' },
    { id: 'DEP-03', name: 'Nguyen Thi Hoa', dateOfBirth: '1960-01-28', relationship: 'Parent' },
  ],
};

/** Provider/hospital suggestions for the Step 3 free-text-with-suggestions input. */
export const MOCK_PROVIDERS: string[] = [
  'Vinmec International Hospital',
  'FV Hospital',
  'Bumrungrad International Hospital',
  'Bangkok Hospital',
  'Hong Kong Sanatorium & Hospital',
  'Gleneagles Hospital',
  'City International Hospital',
  'Tam Anh General Hospital',
  'Columbia Asia Saigon',
  'Raffles Medical Clinic',
  'Family Medical Practice',
  'Hanoi French Hospital',
  'Cho Ray Hospital',
  'Bach Mai Hospital',
  'Smile Dental Clinic',
  'Westcoast International Dental Clinic',
];
