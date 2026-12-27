export type ApiResponseType<T = unknown> = {
  success: boolean;
  message: string;
  data: T;
};
