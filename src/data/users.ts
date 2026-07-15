export interface MockUser {
  name: string;
  email: string;
  password: string;
}

// Usuarios de demostración en texto plano: solo válido porque este proyecto
// es frontend-only sin backend. No usar este patrón con datos reales.
export const users: MockUser[] = [
  { name: "María Pérez", email: "maria@ejemplo.com", password: "maria123" },
  { name: "Juan Soto", email: "juan@ejemplo.com", password: "juan123" },
  { name: "Camila Rojas", email: "camila@ejemplo.com", password: "camila123" },
];
