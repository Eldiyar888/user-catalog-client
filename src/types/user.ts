export interface Filters {
  name?: string;
  email?: string;
  country?: string[];
  registeredFrom?: string;
  registeredTo?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  country: string;
  registeredAt: string;
}
