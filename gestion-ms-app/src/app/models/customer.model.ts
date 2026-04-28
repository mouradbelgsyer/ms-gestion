export interface Customer {
  id?: number;
  name: string;
  email: string;
  phone: string;
  customerRef: string; // Mis à jour ici
}

export interface PagedCustomers {
  _embedded: {
    customers: Customer[];
  };
}
