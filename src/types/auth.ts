export type User = {
  id: number;
  display_name: string;
  email: string;
  username: string;
};
export type LoginCredentials = {
  username: string;
  password: string;
};

export type LoginResponse = {
  data: {
    user: User;
    token: string;
  };
};
