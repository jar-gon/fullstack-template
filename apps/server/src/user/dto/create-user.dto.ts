import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from 'src/common/interfaces/common.interface';

export class CreateUserDto {
  @IsNotEmpty()
  @ApiProperty({ name: 'account', description: '账号', required: true })
  account: string;

  @IsNotEmpty()
  @ApiProperty({ name: 'password', description: '密码', required: true })
  password: string;

  @IsOptional()
  @IsEnum(Role)
  @ApiProperty({ name: 'role', description: '角色', enum: Role, required: false })
  role?: Role;
}
