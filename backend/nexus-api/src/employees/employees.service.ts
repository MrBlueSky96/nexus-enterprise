import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Employee } from './interfaces/employee.interface.js';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';

@Injectable()
export class EmployeesService {
  private employees: Employee[] = [
    {
      id: 1,
      firstName: 'Laura',
      lastName: 'García',
      email: 'laura@nexus.com',
      role: 'MANAGER',
      department: 'Engineering',
      salary: 45000,
      active: true,
    },
    {
      id: 2,
      firstName: 'Carlos',
      lastName: 'Martínez',
      email: 'carlos@nexus.com',
      role: 'DEVELOPER',
      department: 'Engineering',
      salary: 35000,
      active: true,
    },
    {
      id: 3,
      firstName: 'Ana',
      lastName: 'López',
      email: 'ana@nexus.com',
      role: 'DESIGNER',
      department: 'Design',
      salary: 32000,
      active: true,
    },
  ];

  findAll(): Employee[] {
    return this.employees;
  }

  findOne(id: number): Employee {
    const employee = this.employees.find((employee) => employee.id === id);

    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }

    return employee;
  }

  findByEmail(email: string): Employee {
    const normalizedEmail = email.trim().toLowerCase();

    const employee = this.employees.find(
      (employee) => employee.email.toLowerCase() === normalizedEmail,
    );

    if (!employee) {
      throw new NotFoundException(
        `Employee with email "${normalizedEmail}" not found`,
      );
    }

    return employee;
  }

  create(createEmployeeDto: CreateEmployeeDto): Employee {
    const emailExists = this.employees.some(
      (employee) =>
        employee.email.toLowerCase() ===
        createEmployeeDto.email.trim().toLowerCase(),
    );

    if (emailExists) {
      throw new ConflictException('An employee with this email already exists');
    }

    const newEmployee: Employee = {
      id: Math.max(0, ...this.employees.map((e) => e.id)) + 1,
      ...createEmployeeDto,
      email: createEmployeeDto.email.trim().toLowerCase(),
    };

    this.employees.push(newEmployee);

    return newEmployee;
  }

  update(id: number, updateEmployeeDto: UpdateEmployeeDto): Employee {
    const employee = this.findOne(id);

    if (updateEmployeeDto.email) {
      const normalizedEmail = updateEmployeeDto.email.trim().toLowerCase();

      const emailExists = this.employees.some(
        (existingEmployee) =>
          existingEmployee.id !== id &&
          existingEmployee.email.toLowerCase() === normalizedEmail,
      );

      if (emailExists) {
        throw new ConflictException('Ya existe un empleado con ese email');
      }
    }

    Object.assign(employee, updateEmployeeDto);

    if (updateEmployeeDto.email) {
      employee.email = updateEmployeeDto.email.trim().toLowerCase();
    }

    return employee;
  }

  remove(id: number): void {
    const employeeIndex = this.employees.findIndex(
      (employee) => employee.id === id,
    );

    if (employeeIndex === -1) {
      throw new NotFoundException(`Empleado con ID ${id} no encontrado`);
    }

    this.employees.splice(employeeIndex, 1);
  }
}
