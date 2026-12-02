import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { createClerkClient } from '@clerk/backend';

@Injectable()
export class AuthService {
  private clerkClient = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY!,
    publishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!,
  });

  constructor(private prisma: PrismaService) {}

  async getUserProfile(clerkId: string) {
    return this.prisma.user.findUnique({
      where: { clerkId },
      include: {
        academicProfile: true,
        languageTests: true,
        preferences: true,
        subscription: true,
      },
    });
  }

  async updateUserProfile(clerkId: string, data: any) {
    return this.prisma.user.update({
      where: { clerkId },
      data,
    });
  }

  async getSubscriptionTier(clerkId: string) {
    const user = await this.prisma.user.findUnique({
      where: { clerkId },
      select: { subscriptionTier: true, subscriptionStatus: true },
    });
    return user;
  }

  async syncClerkUser(clerkId: string) {
    const clerkUser = await this.clerkClient.users.getUser(clerkId);
    return this.prisma.user.upsert({
      where: { clerkId },
      create: {
        clerkId: clerkUser.id,
        email: clerkUser.primaryEmailAddress?.emailAddress!,
        firstName: clerkUser.firstName || '',
        lastName: clerkUser.lastName || '',
        avatarUrl: clerkUser.imageUrl,
        role: this.mapRole(clerkUser.publicMetadata?.role),
        subscriptionTier: clerkUser.publicMetadata?.subscriptionTier || 'FREE',
        onboardingCompleted: clerkUser.publicMetadata?.onboardingCompleted || false,
      },
      update: {
        email: clerkUser.primaryEmailAddress?.emailAddress!,
        firstName: clerkUser.firstName || '',
        lastName: clerkUser.lastName || '',
        avatarUrl: clerkUser.imageUrl,
        subscriptionTier: clerkUser.publicMetadata?.subscriptionTier || 'FREE',
        onboardingCompleted: clerkUser.publicMetadata?.onboardingCompleted || false,
      },
    });
  }

  private mapRole(role: string): 'STUDENT' | 'CONSULTANT' | 'UNIVERSITY_ADMIN' | 'EMPLOYER' | 'ADMIN' | 'SUPER_ADMIN' {
    const roleMap: Record<string, any> = {
      'student': 'STUDENT',
      'consultant': 'CONSULTANT',
      'university_admin': 'UNIVERSITY_ADMIN',
      'employer': 'EMPLOYER',
      'admin': 'ADMIN',
      'super_admin': 'SUPER_ADMIN',
    };
    return roleMap[role?.toLowerCase()] || 'STUDENT';
  }
}