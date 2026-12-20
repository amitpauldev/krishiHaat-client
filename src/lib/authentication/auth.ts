import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db("krishi_haat");

export const auth = betterAuth({
	database: mongodbAdapter(db, {
		client,
	}),
	emailAndPassword: {
		enabled: true,
	},
	user: {
		additionalFields: {
			role: {
				type: "string",
				defaultValue: "user",
				input: false,
			},
			accountType: {
				type: "string",
				required: false,
				input: true,
			},
			phone: {
				type: "string",
				required: false,
				input: true,
			},
			district: {
				type: "string",
				required: false,
				input: true,
			},
			farmName: {
				type: "string",
				required: false,
				input: true,
			},
		},
	},
	databaseHooks: {
		user: {
			create: {
				before: async (user) => {
					// Self-registration can only ever yield "user" (buyer) or
					// "operator" (farmer group). Admin accounts are assigned
					// internally by KrishiHaat, never through sign-up.
					const accountType =
						user.accountType === "operator" ? "operator" : "user";

					return {
						data: {
							...user,
							accountType,
							role: accountType,
						},
					};
				},
			},
		},
	},
});
