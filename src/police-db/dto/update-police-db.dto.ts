import { PartialType } from '@nestjs/mapped-types';
import { CreatePoliceDbDto } from './create-police-db.dto.js';

export class UpdatePoliceDbDto extends PartialType(CreatePoliceDbDto) {}
