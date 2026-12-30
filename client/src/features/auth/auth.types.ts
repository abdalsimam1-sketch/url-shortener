export type SignupFormType = {
  email: string;
  password: string;
  confirmPassword: string;
};

export type UserType = {
  id: string;
  email: string;
  provider: string;
};

export type LoginFormType = {
  email: string;
  password: string;
};
