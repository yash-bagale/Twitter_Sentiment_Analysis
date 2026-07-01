export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface Comment {
  _id: string;
  text: string;
  sentiment: string;
  user: User;
  seenByAdmin: boolean;
}
