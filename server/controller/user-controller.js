import bcrypt from 'bcryptjs';
import prisma from '../prisma/client.js';

export const userLogIn = async (request, response) => {
    try {
        const loginInput = (request.body.username || '').trim();
        const password = request.body.password;

        const user = await prisma.user.findFirst({
            where: {
                OR: [
                    { username: loginInput.toLowerCase() },
                    { email: loginInput.toLowerCase() },
                    { phone: loginInput }
                ]
            }
        });

        if (!user) {
            return response.status(401).json('Invalid Login');
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return response.status(401).json('Invalid Login');
        }

        return response.status(200).json(`${loginInput} login successful`);

    } catch (error) {
        response.status(500).json({ message: error.message });
    }
}

export const userSignUp = async (request, response) => {
    try {
        const username = (request.body.username || '').trim().toLowerCase();
        const email = (request.body.email || '').trim().toLowerCase();

        const exist = await prisma.user.findFirst({
            where: {
                OR: [{ username }, { email }]
            }
        });

        if (exist) {
            return response.status(401).json({ message: 'User already exists'});
        }

        const hashedPassword = await bcrypt.hash(request.body.password, 10);

        const user = await prisma.user.create({
            data: {
                firstname: request.body.firstname,
                lastname: request.body.lastname,
                username,
                email,
                password: hashedPassword,
                phone: request.body.phone
            }
        });

        response.status(200).json({ message: user });
        
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
}



