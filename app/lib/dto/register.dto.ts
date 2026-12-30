import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  MinLength,
} from "class-validator";
import { Match } from "./match.decorator";


export class RegisterDto {
  @IsString()
  @IsNotEmpty({ message: "Full name is required" })
  name!: string;

  @IsString()
  @Length(3, 20, {
    message: "Username must be 3 to 20 characters",
  })
  username!: string;

  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;

  @MinLength(8, {
    message: "Password must be at least 8 characters",
  })
  password!: string;

  @Match("password", {
    message: "Passwords do not match",
  })
  confirmPassword!: string;
}