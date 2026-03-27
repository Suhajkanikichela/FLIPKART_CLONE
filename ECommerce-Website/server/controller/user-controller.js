import User from '../model/userSchema.js';

export const userLogIn = async (request, response) => {
    try {
        const loginInput = (request.body.username || '').trim();
        const password = request.body.password;

        const user = await User.findOne({
            password,
            $or: [
                { username: loginInput.toLowerCase() },
                { email: loginInput.toLowerCase() },
                { phone: loginInput }
            ]
        });
        if(user) {
            return response.status(200).json(`${request.body.username} login successfull`);
        } else {
            return response.status(401).json('Invalid Login');
        }

    } catch (error) {
        response.status(500).json({ message: error.message });
    }
}

export const userSignUp = async (request, response) => {
    try {
        const exist = await User.findOne({ username: request.body.username });
        if(exist) {
            return response.status(401).json({ message: 'User already exist'});
        }
        const user = request.body;
        const newUser = new User(user);
        await newUser.save();
        response.status(200).json({ mesage: user });
        
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
}



