import { Connection } from "mongoose";

// Extend the global namespace in TypeScript
declare global {
    // Create a global variable named "mongoose"
    // This helps us cache the DB connection during development
    var mongoose: {
        conn: Connection | null;          // Stores the actual MongoDB connection
        promise: Promise<Connection> | null; // Stores the connection Promise
    };
}

// Makes sure this file is treated as a module
export {};
