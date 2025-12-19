import User from "../models/User.js";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import UserType from "../models/UserTypes.js";


const resolvers = {

    Query: {
      userTypes: async () => {
        const data = await UserType.find();
        return data.map((type) => ({
          id: type._id.toString(),
          userType: type.userType,
          value: type.value,
        }));
      },
    },


  Mutation: {

    register: async (_, { input }) => {
      const { name, email, password } = input;
      const normalizedEmail = email.toLowerCase();

      const existingUser = await User.findOne({ email: normalizedEmail });
      if (existingUser) throw new Error("User already exists");

      const hashed = await bcrypt.hash(password, 10);
      const newUser = new User({ name, email: normalizedEmail, password });
      await newUser.save();
      
      return {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
      };
    },

    login: async (_, { input }) => {
      const { email, password } = input;
      const normalizedEmail = email.toLowerCase();

      console.log("Login attempt:");
      console.log("Input email:", email);      console.log("Input")

      console.log("Normalized email:", normalizedEmail);
      const user = await User.findOne({ email: normalizedEmail });
      if (!user) throw new Error("User not found");

      const isMatch = await bcrypt.compare(password, user.password);
      
      console.log(isMatch)
      if (!isMatch) throw new Error("Invalid credentials");

      const token = jsonwebtoken.sign(
        { userId: user.id, email: user.email },
        process.env.JWTSECRETKEY,
        { expiresIn: "1d" }
      );

      return {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
      };
    }

  },
};

export default resolvers;
