import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { KeysService } from './keys.service';
import { CreateKeyDto } from './dto/create-key.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('keys')
@UseGuards(JwtAuthGuard, RolesGuard)
export class KeysController {
  constructor(private readonly keysService: KeysService) {}

  // Create a new API key.
  @Post()
  @Roles(Role.OWNER, Role.ADMIN)
  create(@Req() req: any, @Body() dto: CreateKeyDto) {
    return this.keysService.create(req.user.companyId, dto);
  }

  // View tenant keys.
  @Get()
  @Roles(Role.OWNER, Role.ADMIN, Role.VIEWER)
  list(@Req() req: any) {
    return this.keysService.findAll(req.user.companyId);
  }

  // Revoke a key.
  @Patch(':id/revoke')
  @Roles(Role.OWNER, Role.ADMIN)
  revoke(@Req() req: any, @Param('id') id: string) {
    return this.keysService.revoke(req.user.companyId, id);
  }
}
