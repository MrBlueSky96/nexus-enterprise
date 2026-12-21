import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  Employee as PrismaEmployee,
  Prisma,
} from '../generated/prisma/client.js';

@Injectable()
export class EmployeesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<PrismaEmployee[]> {
    return this.prisma.employee.findMany();
  }

  async findOne(id: number): Promise<PrismaEmployee> {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
    });

    if (!employee) {
      throw new NotFoundException(`Empleado con ID ${id} no encontrado`);
    }

    return employee;
  }

  async findByEmail(email: string): Promise<PrismaEmployee> {
    const employee = await this.prisma.employee.findUnique({
      where: {
        email: email.trim().toLowerCase(),
      },
    });

    if (!employee) {
      throw new NotFoundException(`Empleado con email ${email} no encontrado`);
    }

    return employee;
  }

  async create(dto: CreateEmployeeDto): Promise<PrismaEmployee> {
    try {
      return await this.prisma.employee.create({
        data: {
          ...dto,
          email: dto.email.trim().toLowerCase(),
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Ya existe un empleado con ese email');
      }

      throw error;
    }
  }

  async update(id: number, dto: UpdateEmployeeDto): Promise<PrismaEmployee> {
    try {
      return await this.prisma.employee.update({
        where: { id },
        data: {
          ...dto,
          ...(dto.email
            ? {
                email: dto.email.trim().toLowerCase(),
              }
            : {}),
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Empleado con ID ${id} no encontrado`);
        }

        if (error.code === 'P2002') {
          throw new ConflictException('Ya existe un empleado con ese email');
        }
      }

      throw error;
    }
  }

  async remove(id: number): Promise<PrismaEmployee> {
    try {
      return await this.prisma.employee.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Empleado con ID ${id} no encontrado`);
      }

      throw error;
    }
  }
}
