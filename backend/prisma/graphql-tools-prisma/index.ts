import { makeExecutableSchema } from "@graphql-tools/schema";
import typeDefs from "./types/typeDefs";
import resolvers from "./types/resolvers";
import { generateGraphQlSDLFile } from "@paljs/plugins";
import * as path from "path";

const schema = makeExecutableSchema({ typeDefs, resolvers });

generateGraphQlSDLFile(schema, path.join(process.cwd(), "src", "prisma", "prisma.graphql"));
