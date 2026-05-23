import { communityPosts } from "@/lib/content";
import { CommunityPost } from "@/lib/types";

type ContactMessage = {
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
};

const communityFeed: CommunityPost[] = [...communityPosts];
const newsletterSubscriptions: string[] = [];
const contactMessages: ContactMessage[] = [];

export function getCommunityFeed() {
  return communityFeed;
}

export function addCommunityPost(post: CommunityPost) {
  communityFeed.unshift(post);
  return post;
}

export function addNewsletterSubscription(email: string) {
  if (!newsletterSubscriptions.includes(email.toLowerCase())) {
    newsletterSubscriptions.push(email.toLowerCase());
  }

  return {
    email,
    total: newsletterSubscriptions.length
  };
}

export function addContactMessage(message: ContactMessage) {
  contactMessages.unshift(message);
  return {
    success: true,
    receivedAt: message.createdAt
  };
}
