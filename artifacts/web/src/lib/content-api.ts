import { useQuery } from '@tanstack/react-query';

export interface ManagedSchoolInfo {
  name: string;
  nameEn: string;
  shortName: string;
  established: number;
  affiliation: string;
  affiliationEn: string;
  organization: string;
  address: string;
  phone: string[];
  email: string;
  mapUrl: string;
  facebook: string;
  instagram: string;
  logoUrl: string;
}

export interface ManagedNotice {
  id: number;
  text: string;
  enabled: boolean;
  sortOrder: number;
}

export interface ManagedNews {
  id: number;
  titleHi: string;
  titleEn: string;
  date: string;
  description: string;
  published: boolean;
}

export interface ManagedFaculty {
  id: number;
  category: 'teaching' | 'administrative' | 'group-d';
  name: string;
  nameEn: string;
  role: string;
  roleEn: string;
  qualification: string;
  imageUrl: string;
  published: boolean;
  sortOrder: number;
}

export interface ManagedGallery {
  id: number;
  title: string;
  alt: string;
  imageUrl: string;
  published: boolean;
  sortOrder: number;
}

export interface ManagedPage {
  id: number;
  slug: string;
  title: string;
  titleHi: string;
  body: string;
  bodyHi: string;
  published: boolean;
}

export interface ManagedEnquiry {
  id: number;
  kind: 'contact' | 'admission';
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  grade: string;
  status: 'new' | 'in-progress' | 'resolved';
  createdAt: string;
}

export interface ManagedContent {
  schoolInfo: ManagedSchoolInfo;
  notices: ManagedNotice[];
  news: ManagedNews[];
  faculty: ManagedFaculty[];
  gallery: ManagedGallery[];
  pages: ManagedPage[];
}

export const contentQueryKey = ['managed-school-content'];

export async function fetchManagedContent(): Promise<ManagedContent> {
  const response = await fetch('/api/content');
  if (!response.ok) throw new Error('Unable to load school content');
  return response.json();
}

export function useManagedContent() {
  return useQuery({
    queryKey: contentQueryKey,
    queryFn: fetchManagedContent,
    staleTime: 15_000,
    refetchOnMount: true,
  });
}

export async function adminRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ?? 'Something went wrong');
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}