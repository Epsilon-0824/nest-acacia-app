import { ConflictException, HttpException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { hash, genSalt, compare } from 'bcrypt'
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from 'src/shared/db/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly prismaService: PrismaService,
        private jwtService: JwtService
    ){}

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

        const payload = {
            user_id: user.id,
            user_permission: user.permission
        }
        const token = await this.jwtService.signAsync(
            payload,
            { secret: process.env.JWT_SECRET }
        );

        const tokenDecode = this.jwtService.decode(token);

        return {
            access_token: token,
            expired_in: tokenDecode['exp']
        };
    }

    async getProfile(id: number){
        const user = this.prismaService.user.findUnique({
            select: {
                id: true,
                name: true,
                email: true,
                permission: true,
                Profile: {
                    select: {
                        bio: true
                    }
                }
            },
            where: { id: id }
        });

        return user;
    }
}
