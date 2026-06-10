import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiService } from './api.service';
import { CreateApiDto } from './dto/create-api.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('apis')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ApiController {
    constructor(private readonly apiService: ApiService) {}

    @Post()
    @Roles(Role.OWNER, Role.ADMIN)
    create(@Req() req: any, @Body() dto: CreateApiDto) {
        return this.apiService.create(req.user.companyId, dto);
    }

    @Get()
    @Roles(Role.OWNER, Role.ADMIN, Role.VIEWER)
    findAll(@Req() req: any) {
        return this.apiService.findAll(req.user.companyId);
    }
}

