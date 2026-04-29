import { db } from '../db/connection';
import { users } from '../db/schema';

export const createUser = async (data: any) => {
  const result = await db.insert(users).values(data);
  return result;
};

export const getUsers = async () => {
  return await db.select().from(users);
};