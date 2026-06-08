import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";

export const resolvers = {
  Query: {
    hello: () => "GraphQL Working",
  },

  Mutation: {
    signup: async (_: any, args: any) => {
      const hashedPassword =
        await bcrypt.hash(args.password, 10);

      const user = await prisma.user.create({
        data: {
          email: args.email,
          password: hashedPassword,
        },
      });

      const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET!
      );

      return {
        token,
        user,
      };
    },

    login: async (_: any, args: any) => {
      const user = await prisma.user.findUnique({
        where: {
          email: args.email,
        },
      });

      if (!user) {
        throw new Error("User not found");
      }

      const validPassword =
        await bcrypt.compare(
          args.password,
          user.password
        );

      if (!validPassword) {
        throw new Error("Invalid password");
      }

      const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET!
      );

      return {
        token,
        user,
      };
    },
  },
};