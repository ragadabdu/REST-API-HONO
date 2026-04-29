import { db } from '../db/connection';
import { posts } from '../db/schema';
import { eq } from 'drizzle-orm';

export const createPost = async (data: any) => {
  return await db.insert(posts).values(data);
};

export const getPosts = async () => {
  return await db.select().from(posts);
};

export const getPostsByUser = async (userId: number) => {
  return await db.select().from(posts).where(eq(posts.userId, userId));
};