import { IsBoolean, IsInt, IsOptional, IsPositive, IsString, Matches, Min, MinLength } from "class-validator";

export class CreatePoliceDbDto {
        @IsString({ message: "A Rendszám szöveg kell, hogy legyen" })
        @Matches(/^[A-Z]{2}-[A-Z]{2}-\d{3}$/, {    message: 'Érvénytelen rendszám! Elvárt formátum: AA-AA-123.',  })
        licencePlate: string;
    
        @IsInt({ message : "Ez alatti érték nem lehet"})
        @IsPositive()
        speed: number;
    
        @IsInt()
        @IsPositive()
        @Min(1 ,{message : "Az érték 0, Figyelem!"})
        fine : number;

        @IsOptional()
        @IsBoolean()
        active?: boolean
}
