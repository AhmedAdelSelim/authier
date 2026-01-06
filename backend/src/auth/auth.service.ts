import {
    Injectable,
    ConflictException,
    UnauthorizedException,
    Logger,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { SignUpDto, SignInDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
    private readonly logger = new Logger(AuthService.name);

    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async signUp(signUpDto: SignUpDto) {
        const { email, name, password } = signUpDto;

        // Check if user already exists
        const existingUser = await this.usersService.findByEmail(email);
        if (existingUser) {
            this.logger.warn(`Sign up attempt with existing email: ${email}`);
            throw new ConflictException('User with this email already exists');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await this.usersService.create(email, name, hashedPassword);
        this.logger.log(`New user created: ${email}`);

        return {
            message: 'User created successfully',
            user: {
                id: user._id.toString(),
                email: user.email,
                name: user.name,
            },
        };
    }

    async signIn(signInDto: SignInDto) {
        const { email, password } = signInDto;

        // Find user
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            this.logger.warn(`Sign in attempt with non-existent email: ${email}`);
            throw new UnauthorizedException('Invalid credentials');
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            this.logger.warn(`Sign in attempt with incorrect password for: ${email}`);
            throw new UnauthorizedException('Invalid credentials');
        }

        // Generate JWT token
        const payload = { email: user.email, sub: user._id.toString() };
        const accessToken = this.jwtService.sign(payload);

        this.logger.log(`User signed in: ${email}`);

        return {
            accessToken,
            user: {
                id: user._id.toString(),
                email: user.email,
                name: user.name,
            },
        };
    }

    async getProfile(userId: string) {
        const user = await this.usersService.findById(userId);
        if (!user) {
            throw new UnauthorizedException('User not found');
        }
        return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            createdAt: user.createdAt,
        };
    }
}
