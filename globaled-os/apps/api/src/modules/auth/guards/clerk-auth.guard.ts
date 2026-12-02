import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { createClerkClient } from '@clerk/backend';
import { PrismaService } from '../../../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  private clerkClient = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY!,
    publishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!,
  });

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.replace('Bearer ', '');

    if (!token) throw new UnauthorizedException('No token provided');

    try {
      // Verify token with Clerk (in production, use JWKS verification)
      const payload = await this.verifyToken(token);
      const clerkUser = await this.clerkClient.users.getUser(payload.sub);
      const user = await this.syncUser(clerkUser);

      request.user = user;
      request.clerkUser = clerkUser;
      return true;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  private async verifyToken(token: string): Promise<{ sub: string }> {
    // In production, verify via Clerk JWKS
    // For now, decode JWT payload
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
    return { sub: payload.sub };
  }

  private async syncUser(clerkUser: any) {
    return this.prisma.user.upsert({
      where: { clerkId: clerkUser.id },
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