import prisma from "../config/prisma.ts";
import { CategoryCreateInput } from "../generated/prisma/models.ts";

const createCategory = async (data: CategoryCreateInput) => {
    return await prisma.category.create({
        data,
    });
};

export default {
    createCategory,
};
