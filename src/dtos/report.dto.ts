import { IsString, IsNotEmpty, IsNumber } from 'class-validator';


export class CreateReportDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number;

  @IsString()
  @IsNotEmpty()
  action: string;
}
