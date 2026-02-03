import { ConflictException, HttpException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { hash, genSalt, compare } from 'bcrypt'
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from 'src/shared/db/prisma/prisma.service';

@Injectable()
export class AuthService {
    constructor(private readonly prismaService: PrismaService){}

    async register(registerDto: RegisterDto){
        try {
            const salt = await genSalt(10);
            const hashPassword = await hash(registerDto.password, salt);

            const newUser = await this.prismaService.user.create({
                data: {
                    name: registerDto.name,
                    email: registerDto.email,
                    password: hashPassword
                }
            });
            return newUser;
        } catch (error) {
            if(error.code === 'P2002'){
                throw new ConflictException('มีผู้ใช้งานอีเมลนี้ในระบบแล้ว');
            }
            throw new HttpException(error, 500);
        }
    }

    async login(loginDto: LoginDto){
        const user = await this.prismaService.user.findUnique({
            where: { email: loginDto.email}
        });
        if(!user){
            throw new NotFoundException('ไม่พบผู้ใช้นี้ในระบบ')
        }
        const isValid = await compare(loginDto.password, user.password)
        if(!isValid){
            throw new UnauthorizedException('รหัสผ่านไม่ถูกต้อง')
        }
        return { message: 'login success and gen token' };
    }
}
