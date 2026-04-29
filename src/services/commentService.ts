import { db } from '../db/connection';
import { comments } from '../db/schema';
import { eq } from 'drizzle-orm';

export const createComment = async (data: any) => {
  return await db.insert(comments).values(data);
};

export const getComments = async () => {
  return await db.select().from(comments);
};

export const getCommentsByPost = async (postId: number) => {
  return await db.select().from(comments).where(eq(comments.postId, postId));
};