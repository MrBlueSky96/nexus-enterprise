import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  // Obtener todos los proyectos
  async findAll() {
    return this.prisma.project.findMany({
      include: {
        manager: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Obtener un proyecto por ID
  async findOne(id: number) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        manager: true,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  // Crear un proyecto
  async create(dto: CreateProjectDto) {
    try {
      return await this.prisma.project.create({
        data: {
          name: dto.name,
          description: dto.description,
          status: dto.status,
          startDate: new Date(dto.startDate),
          endDate: dto.endDate ? new Date(dto.endDate) : null,
          managerId: dto.managerId ?? null,
        },
        include: {
          manager: true,
        },
      });
    } catch (error) {
      this.handleDatabaseError(error);
    }
  }

  // Actualizar un proyecto
  async update(id: number, dto: UpdateProjectDto) {
    try {
      return await this.prisma.project.update({
        where: { id },
        data: {
          ...(dto.name !== undefined && { name: dto.name }),
          ...(dto.description !== undefined && {
            description: dto.description,
          }),
          ...(dto.status !== undefined && { status: dto.status }),
          ...(dto.startDate !== undefined && {
            startDate: new Date(dto.startDate),
          }),
          ...(dto.endDate !== undefined && {
            endDate: dto.endDate ? new Date(dto.endDate) : null,
          }),
          ...(dto.managerId !== undefined && {
            managerId: dto.managerId,
          }),
        },
        include: {
          manager: true,
        },
      });
    } catch (error) {
      this.handleDatabaseError(error);
    }
  }

  // Eliminar un proyecto
  async remove(id: number) {
    try {
      await this.prisma.project.delete({
        where: { id },
      });

      return { message: 'Project deleted successfully' };
    } catch (error) {
      this.handleDatabaseError(error);
    }
  }

  // Gestionar errores de Prisma
  private handleDatabaseError(error: unknown): never {
    if (typeof error === 'object' && error !== null && 'code' in error) {
      const code = error.code;

      if (code === 'P2025') {
        throw new NotFoundException('Project not found');
      }

      if (code === 'P2003') {
        throw new ConflictException('The selected manager does not exist');
      }
    }

    throw error;
  }
}
