import { PrismaService } from '@/prisma/prisma.service';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: number) {
    return await this.prisma.notification.findMany({
      where: {  recipientId: userId },
      orderBy: { createdAt: 'desc' },
      take: 20,
      select: {
        id: true,
        type: true,
        title: true,
        message: true,
        isRead: true,
        createdAt: true,
        sender: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
        ticket: {
        select: {
          id: true,
          title: true,
        },
      },    
        maintenance: {
          select: {
            id: true,
            type: true,
          }
        }
    }});
  }

  async countUnread(userId: number) {
    const count = await this.prisma.notification.count({
      where: {
        recipientId: userId,
        isRead: false
      }
    });
    return { count };
  }

  async markAsRead(userId: number, notificationId: number) {
    const result = await this.prisma.notification.updateMany({
      where: {
        id: notificationId,
        recipientId: userId,
      },
      data: { isRead: true }
    })

    if (result.count === 0) throw new NotFoundException('Notification not found');

    return this.prisma.notification.findFirst({
      where: {
        id: notificationId,
        recipientId: userId,
      },
      select: {
        id: true,
        type: true,
        title: true,
        message: true,
        isRead: true,
        createdAt: true,
        sender: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
        ticket: {
          select: {
            id: true,
            title: true,
          },
        },
        maintenance: {
          select: {
            id: true,
            type: true,
          }
        }
      }
    });
  }

  async markAllAsRead(userId: number) {
    const result = await this.prisma.notification.updateMany({
      where: {
        recipientId: userId,
        isRead: false
      },
      data: { isRead: true },
    })

    return { count: result.count };
  }
}
