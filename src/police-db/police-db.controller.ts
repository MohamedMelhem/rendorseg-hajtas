import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PoliceDbService } from './police-db.service.js';
import { CreatePoliceDbDto } from './dto/create-police-db.dto.js';
import { UpdatePoliceDbDto } from './dto/update-police-db.dto.js';

@Controller('police-db')
export class PoliceDbController {
  constructor(private readonly policeDbService: PoliceDbService) {}

  @Get('active')
  findActive(){
    return this.policeDbService.findActive();
  }

  @Post()
  create(@Body() createPoliceDbDto: CreatePoliceDbDto) {
    return this.policeDbService.create(createPoliceDbDto);
  }

  @Get()
  findAll() {
    return this.policeDbService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.policeDbService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePoliceDbDto: UpdatePoliceDbDto) {
    return this.policeDbService.update(+id, updatePoliceDbDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.policeDbService.remove(+id);
  }

}
