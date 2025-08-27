import { IsEmail, IsString, MinLength } from "class-validator";

export class RegisterUserDto {
    @IsString()
    name: string;

    @IsString()
    lastName: string;

    @IsEmail()
    @IsString()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsString()
    @MinLength(6)
    passwordConfirmation: string;
    
}