export interface TeamMember {
  id: string;
  name?: string;
  role: string;
  image?: string;
  biography?: string;
  draft: boolean;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'rf-01',
    role: 'Research Fellow',
    draft: true,
  },
  {
    id: 'ra-01',
    role: 'Research Assistant',
    draft: true,
  },
  {
    id: 're-01',
    role: 'Research Engineer',
    draft: true,
  },
  {
    id: 'student-01',
    role: 'Student Researcher',
    draft: true,
  },
];