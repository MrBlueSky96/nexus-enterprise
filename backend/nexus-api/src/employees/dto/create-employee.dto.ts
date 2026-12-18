import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  Min,
  MinLength,
} from 'class-validator';

export class CreateEmployeeDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  lastName!: string;

  @IsEmail()
  email!: string;

  @IsIn(['ADMIN', 'MANAGER', 'DEVELOPER', 'DESIGNER'])
  role!: 'ADMIN' | 'MANAGER' | 'DEVELOPER' | 'DESIGNER';

  @IsString()
  @IsNotEmpty()
  department!: string;

  @IsNumber()
  @Min(0)
  @Max(200000)
  salary!: number;

  @IsBoolean()
  active!: boolean;
}
