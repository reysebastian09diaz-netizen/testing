import {defineconfig} "vitest/config";

export default defineconfig({
    test:{
        enviroment:"node",
        include:["test/**/*.test.js"],
        env:{
            NODE_ENV: "test",
            JWT_SECRET: "secreto para pruebas",
            JWT_EXPIRA: "1h"
        },

        setupfiles:["test/helpers/setup-db.js"],
        hookTimeout: 60_000,
        coverage:{
            provider:"v8",
            reporter:["text","html"],
            include:["controllers/**","helpers/**","middleware/**"]
        }

    }
})