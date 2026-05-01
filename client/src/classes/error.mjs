export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'Error';
    this.status = status;
  }
}