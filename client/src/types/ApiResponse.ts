export type ApiResponseType<T = unknown> = {
  success: Boolean;
  message: string;
  data: T;
};
