import { IsBoolean, IsInt, IsOptional, IsPositive, IsString, Min, MinLength } from "class-validator";

export class CreatePoliceDbDto {
        @IsString({ message: "A Rendszám szöveg kell, hogy legyen" })
        @MinLength(7, { message: "A Rendszám minimum 7 karakterből áll pl :  XXX-123    PETRI-7" })
        licencePlate: string;
    
        @IsInt({ message : "Ez alatti érték nem lehet"})
        @Min(30)
        speed: number;
    
        @IsInt()
        @IsPositive()
        fine : number;

        @IsOptional()
        @IsBoolean()
        active?: boolean
}
