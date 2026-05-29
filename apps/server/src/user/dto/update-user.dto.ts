import { IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from 'src/common/interfaces/common.interface';

export class UpdateUserDto {
  @IsOptional()
  @ApiProperty({ name: 'account', description: '账号', required: false })
  account?: string;

  @IsOptional()
  @IsEnum(Role)
  @ApiProperty({ name: 'role', description: '角色', enum: Role, required: false })
  role?: Role;
}
